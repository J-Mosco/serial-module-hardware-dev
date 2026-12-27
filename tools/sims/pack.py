# Solved sims -> outputs/sims: small files for the viewer and a results table.   pack.py repo geometry.json parts.json circuit_dir heat.npz emi.npz
import sys,os,re,json,csv,gzip,numpy as np,multiprocessing as mp,concurrent.futures as cf
repo,geo,partf,runs,hf,ef=sys.argv[1:7]; S=json.load(open(repo+'/source/sims/setup.json')); out=repo+'/outputs/sims'; T=S['type']['options']; N=S['count']['max']; os.makedirs(out+'/viewer',exist_ok=True); Q=S.get('emi',{}); LINES=150; RANGE=40.; CLIP=120.
class Pack:
    def __init__(s): s.b=[]; s.n=0
    def add(s,a,delta=()):                                  # delta: store differences along these axes, they squeeze far better
        a=np.asarray(a)
        for x in delta: a=np.diff(a.astype(np.int16),axis=x,prepend=0).astype(np.uint8)
        b=a.tobytes(); b+=b'\0'*(-len(b)%4); r=[s.n,a.size]; s.b.append(b); s.n+=len(b); return r
    def save(s,name,head): j=json.dumps(head,separators=(',',':'),ensure_ascii=False).encode(); j+=b' '*(-len(j)%4); b=gzip.compress(len(j).to_bytes(4,'little')+j+b''.join(s.b),9,mtime=0); open(f'{out}/viewer/{name}.bin','wb').write(b); return len(b)
P0=json.load(open(partf)); box=json.load(open(geo))['box']; size={p[0]:p for p in P0['parts']}; LIM=S.get('heat',{}).get('max_temp',{})
def limit(r):                                               # what a part can take: by its value, then its kind, then the cautious default
    return next((LIM[k] for k in (size[r][2],re.sub(r'\d.*','',r)) if k in LIM),LIM.get('*',85))
def one(t):
    table=[]; sizes={}
    for n in range(N+1):
        d=np.load(f'{runs}/{t}-{n}.npz'); table.append({'Connection':T[t]['name'],S['count']['label']:n,'Power in (W)':round(sum(json.loads(str(d['supply'])).values()),2),'Lost on the board (W)':round(float(sum(max(x,0) for x in d['P'])),2)})
    # ---- heat: the board's two faces and every part ----
    p=Pack(); cell,air=float(H['cell']),float(H['air']); refs=[str(x) for x in H['refs']]; hi=float(np.ceil(max(np.nanmax(H[k]) for k in H if ':' in k)/5)*5); cases=[]; on=H['on']; lim=[limit(r) for r in refs]
    for n in range(N+1):
        c={}
        for k in ('top','bottom'): g=H[f'{t}-{n}:{k}'].copy(); m=~np.isfinite(g); g[m]=np.nanmean(g); c[k]=p.add(np.round(np.clip(g/hi,0,1)*255).astype(np.uint8),(1,0))
        P=H[f'{t}-{n}:parts']; ok=np.isfinite(P); P=np.where(ok,P,0); c['parts']=p.add(np.round(P/hi*65535).astype(np.uint16)); j=int(P.argmax()); room=np.where(ok,np.array(lim)-P,1e9); i=int(room.argmin()); c.update(safe=int(np.floor(room[i])),first=refs[i]); cases.append(c)      # parts get hotter with the air, degree for degree
        table[n].update({'Hottest part':refs[j],'Hottest part (°C)':round(float(P[j])+air,1),'Hottest safe air (°C)':c['safe'],'First part to reach its limit':refs[i]})
    sizes['heat-'+t]=p.save('heat-'+t,dict(cell=cell,air=air,hi=hi,nx=int(on.shape[1]),ny=int(on.shape[0]),parts=refs,limit=lim,cases=cases))
    # ---- noise: a chart, and a map of the board for each band. Each step of the chart is at least 1.2 MHz wide, so it follows the peaks and not the gaps between them ----
    p=Pack(); F=E['f']; L=E['limit']; ed=E['bands']; bn=np.clip(np.searchsorted(ed,F,'right')-1,0,len(ed)-2); g=ed[0]*(ed[-1]/ed[0])**(np.arange(LINES+1)/LINES); mid=(g[1:]+g[:-1])/2; half=np.maximum((g[1:]-g[:-1])/2,.6e6); sl=[(F>=a-b)&(F<=a+b) for a,b in zip(mid,half)]; src=Q.get('sources',{}); step=F[1]-F[0]; who=np.zeros(len(F),int)
    for i,mhz in enumerate(src.values()): who[np.abs(F/(mhz*1e6)-np.round(F/(mhz*1e6)))*mhz*1e6<step*.4]=i+1
    names=[Q.get('others','Everything else'),*src]; ny,nx=E[f'{t}-0:near'].shape[2:]; cases=[]; levels=np.zeros((N+1,LINES),np.uint8)
    for n in range(N+1):
        v=20*np.log10(E[f'{t}-{n}:level']+1e-9); near=E[f'{t}-{n}:near']; m=np.array([v[q].max() if q.any() else -99. for q in sl]); levels[n]=np.round(np.clip((m-YR[0])/(YR[1]-YR[0]),0,1)*255); bands=[]; maps=[]; at=np.zeros((len(ed)-1,len(refs)),np.uint8)
        for b in range(len(ed)-1):
            i=np.where(bn==b)[0]; k=i[(v[i]-L[i]).argmax()]; pw=np.array([(10**(v[i[who[i]==w]]/10)).sum() for w in range(len(names))]); bands.append([round(float(F[k])/1e6,1),round(float(v[k]),1),float(L[k]),*np.round(pw/pw.sum()*100,1).tolist()])
            q=np.round(np.clip(1-(TOPS[b]-near[b])/RANGE,0,1)*255).astype(np.uint8); maps.append([p.add(q[0],(1,0)),p.add(q[1],(1,0))])
            for a,r in enumerate(refs): z=size[r]; x0,y0,x1,y1=[int(round(w)) for w in (z[4]-box[0],z[5]-box[1],z[6]-box[0],z[7]-box[1])]; g=q[1 if z[8]<-.05 else 0][max(0,y0):max(y0+1,y1),max(0,x0):max(x0+1,x1)]; at[b,a]=int(np.percentile(g,90 if g.size<300 else 10)) if g.size else 0           # a chip shows the loudest thing under it. A big connector's housing makes no noise itself
        w=int(np.argmin([x[2]-x[1] for x in bands])); x=bands[w]; cases.append(dict(worst=w,bands=bands,maps=maps,parts=p.add(at))); table[n].update({'Noise closest to the limit (MHz)':x[0],'Noise there (dBµV/m at 3 m)':x[1],'Under the limit (dB)':round(x[2]-x[1],1)})
    sizes['emi-'+t]=p.save('emi-'+t,dict(nx=nx,ny=ny,cell=1,near=float(E['near_mm']),range=RANGE,top=TOPS,edges=[round(float(x)/1e6,2) for x in ed],limit=Q['limit']['steps'],sources=names,parts=refs,lines=LINES,y=YR,level=p.add(levels),cases=cases))
    return table,sizes
if __name__=='__main__':
    H,E=[dict(np.load(f)) for f in (hf,ef)]; lev=[k for k in E if k.endswith(':level')]; ner=[k for k in E if k.endswith(':near')]
    TOPS=[round(float(max(np.percentile(E[k][b],99.8) for k in ner)),1) for b in range(len(E['bands'])-1)]; pk=20*np.log10(max(E[k].max() for k in lev)); YR=[0,int(max(60,np.ceil((pk+3)/10)*10))]      # one scale for every setting, so they can be compared
    with mp.get_context('fork').Pool(min(len(T),8)) as e: R=e.map(one,T)
    table=[r for a,_ in R for r in a]; sizes={k:v for _,b in R for k,v in b.items()}
    with open(out+'/results.csv','w',newline='') as f: w=csv.DictWriter(f,list(table[-1])); w.writeheader(); w.writerows(table)
    print(', '.join(f'{k} {v/1024:.0f} KB' for k,v in sizes.items()),'| total',sum(sizes.values())//1024,'KB')
