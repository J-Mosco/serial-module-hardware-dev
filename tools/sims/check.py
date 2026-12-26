# Checks the field solvers against answers that can be worked out by hand.   check.py
# The test board is one straight track, 60 mm long, over a solid ground plane.
import sys,os,json,tempfile,runpy,numpy as np
T=tempfile.mkdtemp(); os.makedirs(T+'/source/sims'); os.makedirs(T+'/run'); W_,L_=100.,60.; bad=0
def say(n,got,want,tol): global bad; e=got/want-1; bad+=abs(e)>tol; print(f"{'ok  ' if abs(e)<=tol else 'FAIL'} {n}: {got:.4g}, by hand {want:.4g} ({e*100:+.1f}%)")
sq=lambda x,y,r=.5:[[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r]]
geo=dict(box=[0,0,W_,L_],outline=[[[0,0],[W_,0],[W_,L_],[0,L_]]],layers=['F.Cu','B.Cu'],thickness=1.6,stack=[['F.Cu','copper',.035,None],['d','core',1.53,4.5],['B.Cu','copper',.035,None]],tracks=[['SIG','F.Cu',20,30,80,30,1.]],vias=[['GND',18,30,.4,'F.Cu','B.Cu'],['GND',82,30,.4,'F.Cu','B.Cu']],fills=[['GND','B.Cu',[[0,0],[W_,0],[W_,L_],[0,L_]]]],
    pads=[['U1','1','SIG',20,30,0,['F.Cu'],sq(20,30)],['U1','2','GND',18,30,0,['F.Cu'],sq(18,30)],['U2','1','SIG',80,30,0,['F.Cu'],sq(80,30)],['U2','2','GND',82,30,0,['F.Cu'],sq(82,30)]],parts={'U1':dict(side=0,at=[19,30]),'U2':dict(side=0,at=[81,30])})
json.dump(geo,open(T+'/geo.json','w')); json.dump(dict(count=dict(label='n',max=1,start=1),type=dict(start='a',options=dict(a=dict(name='a')))|{},field=dict(always=['U1'],each=[])),open(T+'/source/sims/setup.json','w'))
node=lambda r,p:f'<node ref="{r}" pin="{p}"/>'; open(T+'/net.xml','w').write('<export><components>'+''.join(f'<comp ref="{r}"><value>x</value><sheetpath names="/"/></comp>' for r in('U1','U2'))+f'</components><nets><net name="SIG">{node("U1",1)}{node("U2",1)}</net><net name="GND">{node("U1",2)}{node("U2",2)}</net></nets></export>')
t=np.arange(800)/800*2*np.pi; I=np.sqrt(2)*np.sin(t); V=np.stack([I,0*I]); np.savez(T+'/run/a-0.npz',t=t,nets=['SIG','GND'],V=V,pins=['U1.1','U1.2','U2.1','U2.2'],I=np.stack([-I,I,I,-I]),parts=['U1','U2'],P=np.zeros(2),supply='{}')
here=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,here); args=[T,T+'/geo.json',T+'/net.xml',T+'/run']

# ---- magnetic: 1 A in the track. The plane should answer with a mirror image of the track ----
sys.argv=['magnetic.py',*args,T+'/m.npz']; M=runpy.run_path(here+'/magnetic.py'); f=M['solve'].__globals__; f['prepare'](); names,pat=f['patterns']('a-0',{'U1','U2'}); B=np.sqrt(sum((f['solve'](names,c,{'U1','U2'})[0]**2).sum(0) for c in pat)); vx,vy,vz,Z=f['vx'],f['vy'],f['vz'],f['Z']
def wire(a,b,p):                                             # uT at p from 1 A along the straight line a to b
    a,b,p=map(np.array,(a,b,p)); u=(b-a)/np.linalg.norm(b-a); r=p-a-u*((p-a)@u); d=np.linalg.norm(r); return .1e3/d*(((b-p)@u)/np.linalg.norm(b-p)+((p-a)@u)/np.linalg.norm(p-a))*np.cross(u,r/d)
def loop(p): z0,z1=Z[0],2*Z[1]-Z[0]; c=[(20,30,z0),(80,30,z0),(81,30,z0),(81,30,z1),(19,30,z1),(19,30,z0),(20,30,z0)]; return np.linalg.norm(sum(wire(c[i],c[i+1],p) for i in range(6)))      # the track, its mirror image, and the ends that join them
i=int(np.argmin(abs(vx-50))); j=int(np.argmin(abs(vy-30)))
for up in (3,5,10): k=int(np.argmin(abs(vz-1.6-up))); say(f'magnetic field {vz[k]-1.6:.1f} mm above the track, uT',B[k,j,i],loop((vx[i],vy[j],vz[k])),.06)
k=int(np.argmin(abs(vz+5))); print(f'     below the plane it drops to {B[k,j,i]/B[int(np.argmin(abs(vz-1.6-5))),j,i]*100:.0f}% of the field above')

# ---- electric: 1 V on the track. Capacitance from the textbook formula for a track over a plane, then the field above it ----
import electric as E
from copper import Board
for er in (4.5,1.):
    E.ERT=er; b=Board(T+'/geo.json'); F=E.Field(b,f['VOX']); s=b.id['SIG']; q,n=F.solve(np.where(F.lab==s,1.,0.)); m=slice(F.nx*2//5,F.nx*3//5); lam=q[0][:,m].sum()*F.H/(m.stop-m.start)                  # charge per mm / eps0
    u=1./(b.z['F.Cu']-b.z['B.Cu']); e=(er+1)/2+(er-1)/2*(1+12/u)**-.5+(.04*(1-u)**2*(er-1)/2 if u<1 else 0); z=60/np.sqrt(e)*np.log(8/u+u/4) if u<1 else 120*np.pi/np.sqrt(e)/(u+1.393+.667*np.log(u+1.444)); say(f'capacitance, glass fibre {er}, pF per m',lam*8.854,np.sqrt(e)/(z*2.998e8)*1e12,.06)
A=np.sqrt((F.field(q)**2).sum(0)); h=b.z['F.Cu']-b.z['B.Cu']
for up in (3,5,10):
    k=int(np.argmin(abs(vz-1.6-up))); d=vz[k]-b.z['B.Cu']; y=vy[j]-30; g=lambda a:np.array([d-a,y])/np.hypot(d-a,y)/np.hypot(d-a,y)*30/np.hypot(30,d-a); say(f'electric field {vz[k]-1.6:.1f} mm above it in air, V/m',A[k,j,i],np.hypot(*(g(h)-g(-h)))*lam*1000/(2*np.pi),.06)
print('all good' if not bad else f'{bad} FAILED'); sys.exit(int(bad>0))
