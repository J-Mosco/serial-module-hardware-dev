# Solved sims -> outputs/sims: small files for the viewer, a results table, and the circuit itself.   pack.py repo circuit_dir heat.npz magnetic.npz electric.npz
import sys,os,json,csv,gzip,shutil,numpy as np,multiprocessing as mp,concurrent.futures as cf
repo,runs,hf,mf,ef=sys.argv[1:6]; S=json.load(open(repo+'/source/sims/setup.json')); out=repo+'/outputs/sims'; T=S['type']['options']; N=S['count']['max']; os.makedirs(out+'/viewer',exist_ok=True)
def load(f): return dict(np.load(f)) if f and os.path.exists(f) else None
class Pack:
    def __init__(s): s.b=[]; s.n=0
    def add(s,a,delta=()):                                  # delta: store differences along these axes, they squeeze far better
        a=np.asarray(a)
        for x in delta: a=np.diff(a,axis=x,prepend=0).astype(a.dtype) if a.dtype!=np.uint8 else np.diff(a.astype(np.int16),axis=x,prepend=0).astype(np.uint8)
        b=a.tobytes(); b+=b'\0'*(-len(b)%4); r=[s.n,a.size]; s.b.append(b); s.n+=len(b); return r
    def save(s,name,head): j=json.dumps(head,separators=(',',':'),ensure_ascii=False).encode(); j+=b' '*(-len(j)%4); b=gzip.compress(len(j).to_bytes(4,'little')+j+b''.join(s.b),9,mtime=0); open(f'{out}/viewer/{name}.bin','wb').write(b); return len(b)
def full(D,k):
    x=[n for n in D if n==k or n.endswith('/'+k)]
    if len(x)!=1: sys.exit(f'watch: "{k}" matches {x or "no simulated net. Does any part on it have a model in parts.lib?"}')
    return x[0]
def one(t):
    table=[]; size={}
    # ---- circuit: every net's voltage. Quiet nets are one number, busy ones share waveforms ----
    p=Pack(); waves=[]; cases=[]; first=np.load(f'{runs}/{t}-0.npz'); nets=[str(x) for x in first['nets']]; parts=[str(x) for x in first['parts']]
    for n in range(N+1):
        d=np.load(f'{runs}/{t}-{n}.npz'); V=d['V'][:,::2]; assert [str(x) for x in d['nets']]==nets; swing=np.ptp(V,1); busy=[]
        for i in np.where(swing>.06)[0]:
            v=V[i]; k=next((k for k,w in enumerate(waves) if abs(w-v).max()<max(.05,.02*np.ptp(w))),None)
            if k is None: k=len(waves); waves.append(v)
            busy+=[int(i),k]
        P=dict(zip(map(str,d['parts']),d['P'])); sup=json.loads(str(d['supply'])); heat=float(sum(max(x,0) for x in P.values())); w=dict(zip(nets,V.mean(1)))
        cases.append(dict(mean=p.add(np.round(V.mean(1)*100).astype(np.int16)),busy=busy,watts=p.add(np.round(np.clip([P.get(q,0) for q in parts],0,6)*1e4).astype(np.uint16)),input=round(sum(sup.values()),3),heat=round(heat,3)))
        row={'Connection':T[t]['name'],S['count']['label']:n,'Power in (W)':round(sum(sup.values()),2),'Lost on the board (W)':round(heat,2)}
        for k,x in S['circuit'].get('watch',{}).items():
            if isinstance(x,str): row[k+' (V)']=round(float(w[full(nets,x)]),2)
        table.append(row)
    a=np.array(waves); lo=a.min(1); sc=np.ptp(a,1); q=np.round((a-lo[:,None])/np.maximum(sc[:,None],1e-9)*255).astype(np.uint8); m=len(waves)
    size['circuit-'+t]=p.save('circuit-'+t,dict(nets=nets,parts=parts,us=float(d['t'][-1]+d['t'][1]),steps=a.shape[1],waves=p.add(q,(1,)),scale=[[round(float(x),3),round(float(y),3)] for x,y in zip(lo,sc)],cases=cases))
    # ---- heat: the board's two faces and every part ----
    if H is not None:
        p=Pack(); cell,air=float(H['cell']),float(H['air']); refs=[str(x) for x in H['refs']]; hi=float(np.ceil(max(np.nanmax(H[k]) for k in H if ':' in k)/5)*5); cases=[]; on=H['on']
        for n in range(N+1):
            c={}; row=table[n]
            for k in ('top','bottom'):
                g=H[f'{t}-{n}:{k}'].copy(); m=~np.isfinite(g); g[m]=np.nanmean(g); c[k]=p.add(np.round(np.clip(g/hi,0,1)*255).astype(np.uint8),(1,0))
            P=H[f'{t}-{n}:parts']; P=np.where(np.isfinite(P),P,0); c['parts']=p.add(np.round(P/hi*65535).astype(np.uint16)); j=int(P.argmax()); b=H[f'{t}-{n}:top']; c['board']=[round(float(np.nanmean(b[on])),1),round(float(np.nanmax(b)),1)]; cases.append(c); row.update({'Hottest part':refs[j],'Hottest part (°C)':round(float(P[j])+air,1),'Board average (°C)':round(c['board'][0]+air,1)})
        size['heat-'+t]=p.save('heat-'+t,dict(cell=cell,air=air,hi=hi,nx=int(on.shape[1]),ny=int(on.shape[0]),parts=refs,cases=cases))
    # ---- field: one volume for the converters, one for each port. The viewer adds up the ones in use ----
    if FM is not None and FE is not None:
        vox=json.loads(str(FM['vox'])); K=['always:0',f'always:{t}:1',f'always:{t}:{N}']+[f'each:{t}:{i}' for i in range(1,N+1)]; at=[round((1.55+h-vox['z0'])/vox['d']-.5) for h in (10,5)]; D=3.5
        for q,F,u in (('magnetic',FM,'µT'),('electric',FE,'V/m')):
            if any(k not in F for k in K): print('not solved yet:',q,t); continue
            p=Pack(); hi=max(float(np.percentile(F[k],99.97)) for k in F if k!='vox'); hi=10**(np.ceil(np.log10(max(hi,1e-3))*2)/2)
            peak=[]                                                # the exact strongest value 10 and 5 mm above the board: the volumes are rounded to about 2 %
            for n in range(N+1):
                e=[F[k][at].astype(float)**2 for k in K]; w=(n*n-1)/(N*N-1); f=e[0] if not n else e[1]*(1-w)+e[2]*w; f=np.sqrt((f+sum(e[3:3+n])).max((1,2))); peak.append([float(f'{x:.3g}') for x in f]); table[n][f'Strongest {q} field 1 cm above ({u})']=peak[n][0]
            size[q+'-'+t]=p.save(q+'-'+t,dict(vox=vox,unit=u,hi=round(hi,4),decades=D,peak=peak,vol=[p.add(np.round(np.clip((np.log10(np.maximum(F[k],1e-12)/hi)+D)/D,0,1)*255).astype(np.uint8),(2,1)) for k in K]))
    return table,size
if __name__=='__main__':
    with cf.ThreadPoolExecutor(3) as e: H,FM,FE=e.map(load,(hf,mf,ef))
    with mp.get_context('fork').Pool(min(len(T),8)) as e: R=e.map(one,T)
    table=[r for a,_ in R for r in a]; size={k:v for _,b in R for k,v in b.items()}
    with open(out+'/results.csv','w',newline='') as f: w=csv.DictWriter(f,list(table[-1])); w.writeheader(); w.writerows(table)
    s=f"{S['type']['start']}-{S['count']['start']}"; shutil.copy(f'{runs}/{s}.cir',out+'/circuit.cir')
    print(', '.join(f'{k} {v/1024:.0f} KB' for k,v in size.items()),'| total',sum(size.values())//1024,'KB')
