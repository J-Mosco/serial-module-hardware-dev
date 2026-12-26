# The electric field around the board, in 3D, from the changing voltages in the circuit sim.   electric.py repo geometry.json net.xml circuit_dir out.npz
# Every piece of copper is a conductor at its net's voltage (quiet nets at zero). The charge that puts it there is solved for on all layers at once,
# with the glass fibre and the air around it, and the field follows from the charge.
import sys,os,re,json,time,collections,numpy as np,scipy.fft as fft,concurrent.futures as cf,xml.etree.ElementTree as ET
from copper import Board
from groups import Groups
ERT=4.5
class Field:
    def __init__(s,B,vox,H=.25,cover=.3):
        s.B,s.H=B,H; k=round(H/B.res); s.nx,s.ny=B.nx//k,B.ny//k; s.nl=len(B.layers); s.Z=np.array([B.z[l] for l in B.layers]); T=B.top; lab=np.zeros((s.nl,s.ny,s.nx),int)
        for l,name in enumerate(B.layers):
            a=B.label(name)[:s.ny*k,:s.nx*k].reshape(s.ny,k,s.nx,k).transpose(0,2,1,3).reshape(s.ny,s.nx,k*k); b=np.sort(a,2); best=np.zeros((s.ny,s.nx)); own=np.zeros((s.ny,s.nx),int)
            for q in (0,k*k//4,k*k//2,3*k*k//4,k*k-1): m=b[:,:,q]; c=(a==m[:,:,None]).mean(2)*(m>0); w=c>best; best[w]=c[w]; own[w]=m[w]
            lab[l]=np.where(best>cover,own,0)
        s.lab=lab; s.mask=lab>0; s.setup(vox)
    def setup(s,vox):
        H=s.H; s.PX,s.PY=fft.next_fast_len(2*s.nx,real=True),fft.next_fast_len(2*s.ny); kx=2*np.pi*fft.rfftfreq(s.PX,H)[None]; ky=2*np.pi*fft.fftfreq(s.PY,H)[:,None]; k=np.sqrt(kx**2+ky**2); k[0,0]=.5*2*np.pi/(max(s.PX,s.PY)*H); s.kx,s.ky,s.k=kx,ky,k; T=s.B.top; r=(ERT-1)/(ERT+1); D=1-r*r*np.exp(-2*k*T)
        def g(a,b): return (np.exp(-k*abs(a-b))+(r*np.exp(-k*(a+b))+r*np.exp(-k*(2*T-a-b))+2*r*r*np.exp(-2*k*T)*np.cosh(k*(a-b)))/D)/(2*ERT*k)     # charge at height b, potential at height a, both in the board
        s.G=[[g(a,b) for b in s.Z] for a in s.Z]; M=np.stack([np.stack(np.broadcast_arrays(*r),-1) for r in s.G],-2); s.Gi=np.moveaxis(np.linalg.inv(M+np.eye(s.nl)*1e-9*M.max((-1,-2),keepdims=True)),(-2,-1),(0,1)); s.up=[g(T,b) for b in s.Z]; s.dn=[g(0.,b) for b in s.Z]
        s.d=vox['d']; s.vz=vox['z0']+(np.arange(vox['nz'])+.5)*vox['d']; s.ox=(np.round((vox['x0']+(np.arange(vox['nx'])+.5)*vox['d']-s.B.x0)/H).astype(int))%s.PX; s.oy=(np.round((vox['y0']+(np.arange(vox['ny'])+.5)*vox['d']-s.B.y0)/H).astype(int))%s.PY
    def F(s,a): return [fft.rfft2(a[l],(s.PY,s.PX)) for l in range(s.nl)]
    def I(s,f): return np.stack([fft.irfft2(x,(s.PY,s.PX))[:s.ny,:s.nx] for x in f])
    def solve(s,v,tol=1e-3):                               # v: volts on every copper cell -> charge
        A=lambda q:s.I([sum(s.G[i][j]*f for j,f in enumerate(Q)) for i in range(s.nl)])*s.mask if (Q:=s.F(q)) else 0
        P=lambda r:s.I([sum(s.Gi[i,j]*f for j,f in enumerate(Q)) for i in range(s.nl)])*s.mask if (Q:=s.F(r)) else 0
        q=np.zeros_like(v); r=v*s.mask; z=P(r); p=z.copy(); rz=(r*z).sum(); r0=np.sqrt((r*r).sum()); n=0
        while n<80 and np.sqrt((r*r).sum())>tol*r0: Ap=A(p); a=rz/(p*Ap).sum(); q+=a*p; r-=a*Ap; z=P(r); m=(r*z).sum(); p=z+m/rz*p; rz=m; n+=1
        return q,n
    def field(s,q):                                        # V/m, averaged over the width of every voxel (a point value next to a sharp copper edge would ring)
        Q=s.F(q); T=s.B.top; up=sum(s.up[j]*Q[j] for j in range(s.nl)); dn=sum(s.dn[j]*Q[j] for j in range(s.nl)); sh=np.exp(1j*(s.kx+s.ky)*-.5*s.H)*np.sinc(s.kx*s.H/2/np.pi)*np.sinc(s.ky*s.H/2/np.pi)*np.sinc(s.kx*s.d/2/np.pi)*np.sinc(s.ky*s.d/2/np.pi); o=np.zeros((3,len(s.vz),len(s.oy),len(s.ox)))
        for i,z in enumerate(s.vz):
            a,d,g=(up,max(z-T,.02),1) if z>T/2 else (dn,max(-z,.02),-1); f=a*np.exp(-s.k*d)*sh*1000
            for c,m in enumerate((-1j*s.kx,-1j*s.ky,g*s.k)): o[c,i]=fft.irfft2(f*m,(s.PY,s.PX))[s.oy[:,None],s.ox[None]]
        return o
if __name__=='__main__':
    repo,geo,netfile,runs,out=sys.argv[1:6]; t=time.time(); S=json.load(open(repo+'/source/sims/setup.json')); B=Board(geo); GR=Groups(S,netfile,runs); W=Field(B,GR.vox(B)); print(f'{int(W.mask.sum())} copper cells, ready in {time.time()-t:.1f} s',flush=True)
    def job(j):
        name,tag,parts=j; d=np.load(f'{runs}/{tag}.npz'); idx=[i for i,n in enumerate(d['nets']) if GR.own(str(n),parts)]; m0=GR.vox(B); zero=np.zeros((m0['nz'],m0['ny'],m0['nx']),np.float32)
        if not idx: return name,zero,[],0.,0
        A=d['V'][idx].astype(float); A-=A.mean(1,keepdims=True); U,sv,_=np.linalg.svd(A,full_matrices=False); sv/=np.sqrt(A.shape[1]); e=np.cumsum(sv**2)/max((sv**2).sum(),1e-30); m=min(6,int(np.searchsorted(e,.997))+1) if sv.max()>1e-6 else 0; s=zero; its=[]
        for c in range(m):
            lut=np.zeros(65536); [lut.__setitem__(B.id[str(d['nets'][i])],U[n,c]*sv[c]) for n,i in enumerate(idx) if str(d['nets'][i]) in B.id]; q,n=W.solve(lut[W.lab]); s=s+(W.field(q)**2).sum(0); its.append(n)
        return name,np.sqrt(s).astype(np.float32),its,float(np.sqrt((sv**2).sum())),len(idx)
    R={}
    with cf.ThreadPoolExecutor(int(os.environ.get('JOBS',16))) as x:
        for n,b,its,a,m in x.map(job,GR.jobs()): R[n]=b; print(f'{n:16} peak {b.max():9.1f} V/m, 10 mm above {b[np.argmin(abs(W.vz-B.top-10))].max():8.2f} V/m, steps {its}, {m} nets {a:.2f} V, {time.time()-t:.0f} s',flush=True)
    np.savez_compressed(out,vox=json.dumps(GR.vox(B)),**R)
