# Which parts belong to which source of field, and which settings to solve.
import re,json,os,collections,numpy as np,xml.etree.ElementTree as ET
class Groups:
    def __init__(s,S,netfile,runs):
        s.S,s.F,s.N,s.gnd=S,S['field'],S['count']['max'],S.get('ground','GND'); root=ET.parse(netfile).getroot(); s.sheet={c.get('ref'):(c.find('sheetpath').get('names') if c.find('sheetpath') is not None else '/') for c in root.find('components')}; s.pins=collections.defaultdict(dict); s.onnet=collections.defaultdict(list)
        for n in root.find('nets'):
            for p in n: s.pins[p.get('ref')][p.get('pin')]=n.get('name'); s.onnet[n.get('name')].append((p.get('ref'),p.get('pin')))
        s.sim={str(p) for p in np.load(f"{runs}/{list(S['type']['options'])[0]}-0.npz")['parts']}
    def vox(s,B): return dict(x0=B.x0-10,y0=B.y0-10,z0=-9.8,d=1.,nx=int(np.ceil(B.w+20)),ny=int(np.ceil(B.h+20)),nz=26)
    def around(s,ref):                                      # a converter: the chip, its coil, and every part between their nets
        N=set(s.pins[ref].values())
        for n in list(N):
            if n!=s.gnd: [N.update(s.pins[c].values()) for c,_ in s.onnet[n] if c[0]=='L']
        return {r for n in N for r,_ in s.onnet[n] if set(s.pins[r].values())<=N and r[0] in 'RCLDU' and (r[0]!='U' or r==ref)}
    def block(s,i):                                         # a repeated block: the schematic sheet its lines live on
        c=collections.Counter(s.sheet[r] for q in s.F['each'] for n in s.onnet if re.search(re.escape(q.replace('{n}',str(i)))+r'\D?$',n) for r,_ in s.onnet[n]); return next(({r for r in s.pins if s.sheet[r]==x} for x,_ in c.most_common() if sum(v==x for v in s.sheet.values())<150),set())
    def own(s,net,parts): p={r for r,_ in s.onnet[net]}&s.sim; return net!=s.gnd and bool(p) and p<=parts
    def jobs(s):
        T=list(s.S['type']['options']); J=[]; A=set().union(*[s.around(r) for r in s.F.get('always',[])]) if s.F.get('always') else set()
        J.append(('always:0',f'{T[0]}-0',A))
        for t in T:
            J+=[(f'always:{t}:1',f'{t}-1',A),(f'always:{t}:{s.N}',f'{t}-{s.N}',A)]
            J+=[(f'each:{t}:{i}',f'{t}-{s.N}',s.block(i)) for i in range(1,s.N+1)]
        return [j for j in J if re.search(os.environ.get('ONLY','.'),j[0])]
