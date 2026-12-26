# The magnetic field around the board, in 3D, from the changing currents in the circuit sim.   magnetic.py repo geometry.json net.xml circuit_dir out.npz
# Traces, vias and part leads carry the simulated currents along their real routes. The current that flows back in the copper planes is solved for:
# it settles where the magnetic energy is lowest, which is what copper does above about 1 MHz. Fields then follow from Biot-Savart. The board is far
# smaller than a wavelength (13 m at the fastest edges), so no radiation is needed.
import sys,os,re,json,time,collections,numpy as np,scipy.sparse as sp,scipy.sparse.linalg as sl,scipy.fft as fft,scipy.spatial as spatial,numba as nb,concurrent.futures as cf
from copper import Board
from groups import Groups
repo,geo,netfile,runs,out=sys.argv[1:6]; S=json.load(open(repo+'/source/sims/setup.json')); H=float(os.environ.get('CELL',.5))
B=Board(geo); k=round(H/B.res); nx,ny=B.nx//k,B.ny//k; nl=len(B.layers); Z=[B.z[l] for l in B.layers]; RHO=1.72e-5                       # ohm mm
VOX=Groups.vox(None,B)
vx=VOX['x0']+(np.arange(VOX['nx'])+.5)*VOX['d']; vy=VOX['y0']+(np.arange(VOX['ny'])+.5)*VOX['d']; vz=VOX['z0']+(np.arange(VOX['nz'])+.5)*VOX['d']

# ---- plane copper as square cells, each owned by one net ----
lab=np.zeros((nl,ny,nx),int)
for l,name in enumerate(B.layers):
    a=B.label(name)[:ny*k,:nx*k].reshape(ny,k,nx,k).transpose(0,2,1,3).reshape(ny,nx,k*k); s=np.sort(a,2); m=s[:,:,k*k//2]; cov=(a==m[:,:,None]).mean(2); lab[l]=np.where((cov>.5)&(m!=65535),m,0)
cid=np.where(lab>0,np.cumsum((lab>0).ravel()).reshape(lab.shape)-1,-1); nc=int(cid.max())+1
ex=(lab[:,:,1:]==lab[:,:,:-1])&(lab[:,:,1:]>0); ey=(lab[:,1:]==lab[:,:-1])&(lab[:,1:]>0)                          # links between neighbours of the same net
def cell(l,x,y,net):
    i,j=int((x-B.x0)/H),int((y-B.y0)/H)
    for di,dj in ((0,0),(1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)):
        a,b=i+di,j+dj
        if 0<=a<nx and 0<=b<ny and lab[l,b,a]==net: return int(cid[l,b,a])
    return -1

# ---- every track, via and pad as a network, net by net ----
node={}; pos=[]; netof=[]
def nd(key,p,net):
    if key not in node: node[key]=len(pos); pos.append(p); netof.append(net)
    return node[key]
br=[]                                                       # a, b, resistance, kind: 1 conductor, 0 joint
bynet=collections.defaultdict(list); LI={n:i for i,n in enumerate(B.layers)}
for t in B.g['tracks']: bynet[t[0],t[1]].append(t)
r3=lambda v:round(v,3)
def inside(p,x,y):
    c=False; n=len(p); j=n-1
    for i in range(n):
        if (p[i][1]>y)!=(p[j][1]>y) and x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0]: c=not c
        j=i
    return c
for (n,l),T in bynet.items():
    li=LI[l]; pts={(r3(t[2]),r3(t[3])) for t in T}|{(r3(t[4]),r3(t[5])) for t in T}|{(r3(v[1]),r3(v[2])) for v in B.g['vias'] if v[0]==n}; P=np.array(list(pts))
    for t in T:
        a=np.array(t[2:4]);b=np.array(t[4:6]); L=np.hypot(*(b-a))
        if L<1e-6: continue
        u=(b-a)/L; q=P-a; s=q@u; d=abs(q@np.array([-u[1],u[0]])); on=np.sort(np.unique(np.r_[0,L,s[(d<.02)&(s>.01)&(s<L-.01)]])); ks=[nd((n,li,r3(a[0]+u[0]*w),r3(a[1]+u[1]*w)),(a[0]+u[0]*w,a[1]+u[1]*w,Z[li]),n) for w in on]
        for i in range(len(ks)-1):
            if ks[i]!=ks[i+1]: br.append((ks[i],ks[i+1],RHO*(on[i+1]-on[i])/(t[6]*B.cu[l]),1))
for n,x,y,d,a,b in B.g['vias']:
    ks=[nd((n,l,r3(x),r3(y)),(x,y,Z[l]),n) for l in range(LI[a],LI[b]+1)]; br+=[(ks[i],ks[i+1],1e-3,1) for i in range(len(ks)-1)]
ends=collections.defaultdict(list)
for key,i in node.items(): ends[key[0],key[1]].append((key[2],key[3],i))
pads=collections.defaultdict(list)
for p in B.g['pads']:
    if not p[6] or not p[2]: continue
    ls=[LI[l] for l in p[6]]; ks=[nd(('pad',p[0],p[1],r3(p[3]),r3(p[4]),l),(p[3],p[4],Z[l]),p[2]) for l in ls]; pads[p[0]+'.'+p[1]].append(ks[0]); br+=[(ks[i],ks[i+1],1e-3,1) for i in range(len(ks)-1)]
    for l,kn in zip(ls,ks):
        for x,y,i in ends[p[2],l]:
            if inside(p[7],x,y): br.append((kn,i,1e-5,1))
fl=[]                                                       # joints between the network and plane cells
for key,i in list(node.items()):
    l=key[-1] if key[0]=='pad' else key[1]; x,y,_=pos[i]; c=cell(l,x,y,B.id.get(netof[i],-9))
    if c>=0: fl.append((i,c))
# Narrow copper falls between the plane cells and leaves some nets in pieces. Join the pieces again, each time across the smallest gap.
def pieces():
    I=[x[0] for x in br]+[x[0] for x in fl]; J=[x[1] for x in br]+[len(pos)+x[1] for x in fl]; q=[cid[:,:,:-1][ex],cid[:,:,1:][ex],cid[:,:-1][ey],cid[:,1:][ey]]; n=len(pos)+nc; I=np.r_[I,len(pos)+q[0],len(pos)+q[2]]; J=np.r_[J,len(pos)+q[1],len(pos)+q[3]]; return sp.csgraph.connected_components(sp.coo_matrix((np.ones(len(I)),(I,J)),(n,n)),directed=False)[1]
gaps=[]; part_=pieces(); n0=len(pos); mine=collections.defaultdict(list); padded=collections.defaultdict(set); cl,cy,cx=np.where(lab>0); cname=lab[cl,cy,cx]
for key,i in node.items():
    mine[netof[i]].append(i)
    if key[0]=='pad': padded[netof[i]].add(part_[i])
for n,need in padded.items():
    if len(need)<2: continue
    k_=np.where(cname==B.id.get(n,-9))[0]; e=np.r_[mine[n],n0+k_].astype(int); P_=np.r_[np.array([pos[i] for i in mine[n]]).reshape(-1,3),np.c_[B.x0+(cx[k_]+.5)*H,B.y0+(cy[k_]+.5)*H,np.array(Z)[cl[k_]]]]*[1,1,30]; c=part_[e]; got=next(iter(need)); need=need-{got}; best=np.full(len(e),1e9); via=np.zeros(len(e),int); out_=c!=got; new=np.where(~out_)[0]
    while need:
        o=np.where(out_)[0]; d,j=spatial.cKDTree(P_[new]).query(P_[o]); m=d<best[o]; best[o[m]]=d[m]; via[o[m]]=new[j[m]]; t=o[best[o].argmin()]; u=via[t]; x,y=e[u],e[t]
        if x<n0 and y<n0: br.append((x,y,1e-3,1))
        elif x>=n0 and y>=n0: fl+=[(len(pos),x-n0),(len(pos),y-n0)]; pos.append(tuple((P_[u]+P_[t])/2/[1,1,30])); netof.append(n)
        else: fl.append((min(x,y),max(x,y)-n0))
        gaps.append((float(best[t]),n)); g_=c[t]; new=np.where(c==g_)[0]; out_[new]=False; need=need-{g_}
gaps.sort(reverse=True)
nn=len(pos); pos=np.array(pos); a=np.array([(p,q) for p,q,_,_ in br]); r=np.array([x[2] for x in br])
exi=np.argwhere(ex); eyi=np.argwhere(ey); xa=cid[exi[:,0],exi[:,1],exi[:,2]]; xb=cid[exi[:,0],exi[:,1],exi[:,2]+1]; ya=cid[eyi[:,0],eyi[:,1],eyi[:,2]]; yb=cid[eyi[:,0],eyi[:,1]+1,eyi[:,2]]
fl=np.array(fl); I=np.r_[a[:,0],fl[:,0],nn+xa,nn+ya]; J=np.r_[a[:,1],nn+fl[:,1],nn+xb,nn+yb]; g=1/np.r_[r,np.full(len(fl),1e-6),np.full(len(xa)+len(ya),RHO/.035)]; ntot=nn+nc; nb_,nf,nX,nY=len(a),len(fl),len(xa),len(ya)
D=sp.coo_matrix((np.r_[np.ones(len(I)),-np.ones(len(I))],(np.r_[I,J],np.tile(np.arange(len(I)),2))),(ntot,len(I))).tocsr(); lap=(D@sp.diags(g)@D.T).tocsc()
ncomp,comp=sp.csgraph.connected_components(lap,directed=False)
Ds=sp.coo_matrix((np.r_[np.ones(nX+nY),-np.ones(nX+nY)],(np.r_[xa,ya,xb,yb],np.tile(np.arange(nX+nY),2))),(nc,nX+nY)).tocsr()

# ---- current in squares of copper acting on each other: 1/r averaged over both squares, by FFT ----
def avg(dx,dy,dz,m=6):
    u=(np.arange(m)+.5)/m-.5; w=np.convolve(np.ones(m),np.ones(m)); t=(np.arange(2*m-1)-(m-1))/m; X,Y=np.meshgrid(t,t); W=np.outer(w,w)/m**4; r=np.sqrt((dx+X*H)**2+(dy+Y*H)**2+dz**2+(H/m*.45)**2 if dz==0 else (dx+X*H)**2+(dy+Y*H)**2+dz**2); return (W/r).sum()
MX,MY=fft.next_fast_len(2*nx),fft.next_fast_len(2*ny); dxg=np.minimum(np.arange(MX),MX-np.arange(MX))*H; dyg=np.minimum(np.arange(MY),MY-np.arange(MY))*H; GK={}
for i in range(nl):
    for j in range(i,nl):
        dz=abs(Z[i]-Z[j])
        with np.errstate(divide='ignore'): G=1/np.sqrt(dxg[None]**2+dyg[:,None]**2+dz*dz)
        for q in range(5):
            for p in range(5):
                v=avg(p*H,q*H,dz)
                for yy in {q,(-q)%MY}:
                    for xx in {p,(-p)%MX}: G[yy,xx]=v
        GK[i,j]=GK[j,i]=fft.rfft2(G.astype(np.float64)).real
def pot(cx,cy):                                             # vector potential on every plane link, from current in every plane link
    res=[]
    for I_,E,sh in ((cx,exi,ex.shape),(cy,eyi,ey.shape)):
        a=np.zeros((nl,ny,nx)); a[E[:,0],E[:,1],E[:,2]]=I_; f=[fft.rfft2(a[l],(MY,MX)) for l in range(nl)]; b=np.stack([fft.irfft2(sum(GK[i,j]*f[j] for j in range(nl)),(MY,MX))[:ny,:nx] for i in range(nl)])*H; res.append(b[E[:,0],E[:,1],E[:,2]])
    return res
@nb.njit(fastmath=True,nogil=True)
def seg_pot(P,Q,C,E,ax,rad):                                # the same, from straight wires P-Q carrying C, at points E along axis ax
    o=np.zeros(len(E))
    for s in range(len(P)):
        dx,dy,dz=Q[s,0]-P[s,0],Q[s,1]-P[s,1],Q[s,2]-P[s,2]; L=np.sqrt(dx*dx+dy*dy+dz*dz); w=C[s]*(dx if ax==0 else dy)/L
        if w==0.: continue
        for e in range(len(E)):
            r1=np.sqrt((E[e,0]-P[s,0])**2+(E[e,1]-P[s,1])**2+(E[e,2]-P[s,2])**2+rad); r2=np.sqrt((E[e,0]-Q[s,0])**2+(E[e,1]-Q[s,1])**2+(E[e,2]-Q[s,2])**2+rad); o[e]+=w*np.log((r1+r2+L)/(r1+r2-L))
    return o
@nb.njit(fastmath=True,nogil=True)
def seg_b(P,Q,C,vx,vy,vz):                                  # field of straight wires at every voxel, uT
    o=np.zeros((3,len(vz),len(vy),len(vx)))
    for s in range(len(P)):
        ax,ay,az=P[s]; dx,dy,dz=Q[s,0]-ax,Q[s,1]-ay,Q[s,2]-az; L=np.sqrt(dx*dx+dy*dy+dz*dz); ux,uy,uz=dx/L,dy/L,dz/L; c=C[s]*100.
        for k in range(len(vz)):
            for j in range(len(vy)):
                for i in range(len(vx)):
                    x,y,z=vx[i]-ax,vy[j]-ay,vz[k]-az; t=x*ux+y*uy+z*uz; px,py,pz=x-t*ux,y-t*uy,z-t*uz; d2=px*px+py*py+pz*pz+.04; f=c*(t/np.sqrt(t*t+d2)-(t-L)/np.sqrt((t-L)**2+d2))/d2
                    o[0,k,j,i]+=f*(uy*pz-uz*py); o[1,k,j,i]+=f*(uz*px-ux*pz); o[2,k,j,i]+=f*(ux*py-uy*px)
    return o
px=B.x0+(exi[:,2]+1)*H; EX=np.c_[px,B.y0+(exi[:,1]+.5)*H,np.array(Z)[exi[:,0]]]; EY=np.c_[B.x0+(eyi[:,2]+.5)*H,B.y0+(eyi[:,1]+1)*H,np.array(Z)[eyi[:,0]]]
ox=np.round((vx-B.x0)/H).astype(int); oy=np.round((vy-B.y0)/H).astype(int); PX=fft.next_fast_len(nx+int(max(ox.max(),nx)-ox.min())+2); PY=fft.next_fast_len(ny+int(max(oy.max(),ny)-oy.min())+2)     # voxel centres fall on corners of the plane cells
@nb.njit(fastmath=True,parallel=True)
def kern(X,Y,dz,h):                                         # x/r3, y/r3, z/r3 of a square of current h wide, averaged over the square when it is near
    o=np.zeros((3,len(Y),len(X)),np.float32)
    for j in nb.prange(len(Y)):
        for i in range(len(X)):
            x,y=X[i],Y[j]; m=6 if x*x+y*y+dz*dz<(6*h)**2 else 1; a=b=c=0.
            for p in range(m):
                for q in range(m):
                    u=x-((p+.5)/m-.5)*h; v=y-((q+.5)/m-.5)*h; r2=u*u+v*v+dz*dz+1e-4; f=1/(r2*np.sqrt(r2)); a+=f*u; b+=f*v; c+=f*dz
            o[0,j,i]=a/m/m; o[1,j,i]=b/m/m; o[2,j,i]=c/m/m
    return o
def kernels():
    lx=np.arange(PX);lx=np.where(lx>=int(ox.max())+1,lx-PX,lx)*H; ly=np.arange(PY); ly=np.where(ly>=int(oy.max())+1,ly-PY,ly)*H; K={}
    for ax,(dx,dy) in enumerate(((1.,.5),(.5,1.))):
        for l in range(nl):
            for k,z in enumerate(vz):
                q=kern(lx-dx*H,ly-dy*H,z-Z[l],H); K[ax,l,k]=(fft.rfft2(q[1 if ax==0 else 0]).astype(np.complex64),fft.rfft2(q[2]).astype(np.complex64))
    return K
def sheet_b(cx,cy):                                         # field of the plane currents at every voxel, by FFT
    o=np.zeros((3,len(vz),len(vy),len(vx))); f=[]
    for c,E in ((cx,exi),(cy,eyi)): a=np.zeros((nl,ny,nx)); a[E[:,0],E[:,1],E[:,2]]=c*H*100; f.append([fft.rfft2(a[l],(PY,PX)) for l in range(nl)])
    for k in range(len(vz)):
        W=sum(KB[0,l,k][0]*f[0][l]-KB[1,l,k][0]*f[1][l] for l in range(nl)); Y=-sum(KB[0,l,k][1]*f[0][l] for l in range(nl)); X=sum(KB[1,l,k][1]*f[1][l] for l in range(nl))
        for i,A in enumerate((X,Y,W)): o[i,k]=fft.irfft2(A,(PY,PX))[(oy%PY)[:,None],(ox%PX)[None]]
    return o

# ---- one source at a time ----
GR=Groups(S,netfile,runs); pins,onnet=GR.pins,GR.onnet
def patterns(tag,parts):                                    # the group's changing pin currents, as a few independent patterns
    d=np.load(f'{runs}/{tag}.npz'); idx=[i for i,p in enumerate(d['pins']) if p.split('.')[0] in parts]; names=[str(d['pins'][i]) for i in idx]
    if not idx: return names,[]                                 # nothing here changes: no field
    A=d['I'][idx].astype(float); A-=A.mean(1,keepdims=True); U,s,_=np.linalg.svd(A,full_matrices=False); s/=np.sqrt(A.shape[1]); e=np.cumsum(s**2)/max((s**2).sum(),1e-30); m=int(np.searchsorted(e,.997))+1; return names,[U[:,i]*s[i] for i in range(min(m,6))]
LU=None
def solve(names,cur,parts):
    q=np.zeros(ntot); lead=[]; byp=collections.defaultdict(list); tot=collections.defaultdict(float); lost=0
    for n,c in zip(names,cur):
        if n not in pads: continue
        ref,p=n.split('.',1); byp[ref].append((n,c)); tot[pins[ref][p]]+=c
        for i in pads[n]: q[i]+=c*-1/len(pads[n])                                                              # current into the part leaves the copper
    for n,c in tot.items():                                 # what the rest of the net must supply: the connector or outside chip, else its other capacitors
        o=[(r_,p) for r_,p in onnet[n] if r_ not in parts and f'{r_}.{p}' in pads]; e=[x for x in o if x[0][0]=='J' and n!=GR.gnd] or [x for x in o if x[0][0]=='U' and len(o)<=2] or [x for x in o if x[0][0]=='C'] or o
        if not e: continue
        for r_,p in e:
            K=pads[f'{r_}.{p}']; byp[r_].append((f'{r_}.{p}',-c/len(e)))
            for i in K: q[i]+=c/len(e)/len(K)
    s=np.bincount(comp,q,ncomp); cnt=np.bincount(comp,minlength=ncomp); lost=abs(s).sum(); q-=(s/cnt)[comp]                                            # anything unbalanced (should be nothing)
    v=LU.solve(q); i_=g*(v[I]-v[J])
    ib=i_[:nb_]; ka=np.r_[i_[nb_+nf:nb_+nf+nX],i_[nb_+nf+nX:]]
    P=[];Q=[];C=[]
    for (p,q_),c in zip(a,ib):
        if abs(c)>1e-4*np.abs(cur).max() and np.abs(pos[p]-pos[q_]).max()>1e-4: P.append(pos[p]);Q.append(pos[q_]);C.append(c)
    for ref,L in byp.items():                               # through each part: lead up, across, and down
        ps=[(pos[pads[n]].mean(0),c) for n,c in L]; m=sum(abs(c) for _,c in ps)
        if m<1e-7: continue
        up=-1 if B.g['parts'][ref]['side'] else 1; mid=np.mean([p for p,_ in ps],0); mid[2]+=up*.8
        for p,c in ps:
            if abs(c)>1e-7 and np.hypot(*(p-mid)[:2])>.05: t=p.copy(); t[2]+=up*.8; P+=[p,t];Q+=[t,mid];C+=[c,c]
    P,Q,C=np.array(P).reshape(-1,3),np.array(Q).reshape(-1,3),np.array(C)
    af=np.r_[seg_pot(P,Q,C,EX,0,.02),seg_pot(P,Q,C,EY,1,.02)]
    proj=lambda x:x-Ds.T@LUs.solve(Ds@x); L_=lambda x:np.concatenate(pot(x[:nX],x[nX:]))
    rhs=-proj(L_(ka)+af); x=np.zeros_like(rhs); r_=rhs; p=r_.copy(); rr=r_@r_; r0=rr; it=0
    while it<200 and rr>1e-6*r0 and r0>0:
        Ap=proj(L_(p)); al=rr/(p@Ap); x+=al*p; r_=r_-al*Ap; n2=r_@r_; p=r_+n2/rr*p; rr=n2; it+=1
    kk=ka+x; Bf=seg_b(P,Q,C,vx,vy,vz)+sheet_b(kk[:nX],kk[nX:]); return Bf,it,lost,(P,Q,C,kk)
def job(j):
    name,tag,parts=j; names,pat=patterns(tag,parts); s=np.zeros((len(vz),len(vy),len(vx))); its=[]; lost=0
    for c in pat: b,it,l,_=solve(names,c,parts); s=s+(b**2).sum(0); its.append(it); lost+=l
    return name,np.sqrt(s).astype(np.float32),its,lost,float(np.sqrt(sum((c**2).sum() for c in pat)))
def prepare():
    global LU,LUs,KB
    KB=kernels()
    LU=sl.splu((lap+sp.identity(ntot)*1e-9).tocsc(),permc_spec='MMD_AT_PLUS_A',options=dict(SymmetricMode=True)); LUs=sl.splu((Ds@Ds.T+sp.identity(nc)*1e-9).tocsc(),permc_spec='MMD_AT_PLUS_A',options=dict(SymmetricMode=True))
if __name__=='__main__':
    t=time.time(); prepare(); print(f'{nb_} track and via pieces, {nc} plane cells, {ncomp} separate conductors, {len(gaps)} gaps bridged (widest {gaps[0][0] if gaps else 0:.1f} mm), ready in {time.time()-t:.1f} s',flush=True); 
    R={}
    with cf.ThreadPoolExecutor(int(os.environ.get('JOBS',16))) as e:
        for n,b,its,lost,amp in e.map(job,GR.jobs()): R[n]=b; print(f'{n:16} peak {b.max():8.3f} uT, 10 mm above {b[np.argmin(abs(vz-B.top-10))].max():.4f} uT, steps {its}, unbalanced {lost:.2e} of {amp:.3f} A, {time.time()-t:.0f} s',flush=True)
    np.savez_compressed(out,vox=json.dumps(VOX),**R)
