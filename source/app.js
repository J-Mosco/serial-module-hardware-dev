import * as THREE from 'three'; import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'; import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import SHEETS from './work/sheets.json'; import {unpack,makeBoard,layer,netAt,holes,flatMat,face,uW} from './gfx.js';
const $=q=>document.querySelector(q), tip=$('#tip'), bar=$('#layers'), wait=$('#wait'), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const LN={'F.Cu':['Copper','Top','#e25c48'],'In1.Cu':['Copper','Inner 1','#e2b23c'],'In2.Cu':['Copper','Inner 2','#6ec478'],'B.Cu':['Copper','Bottom','#5496f0'],'F.Silkscreen':['Silkscreen','Top','#f5f5f0'],'B.Silkscreen':['Silkscreen','Bottom','#f5f5f0'],'F.Mask':['Solder mask','Top','#1e6e42'],'B.Mask':['Solder mask','Bottom','#1e6e42'],'F.Paste':['Paste','Top','#bec4cc'],'B.Paste':['Paste','Bottom','#bec4cc']};

// ---- scene ----
const R=new THREE.WebGLRenderer({antialias:true,stencil:true,powerPreference:'high-performance'}), cv=R.domElement; $('#view').prepend(cv); R.setPixelRatio(Math.min(devicePixelRatio,2)); R.toneMapping=THREE.ACESFilmicToneMapping;
const BG=new THREE.Color(0xeef1f4), PAPER=new THREE.Color(0xfdfdfb), HI=new THREE.Color(0xffe27a), S=new THREE.Scene(); S.background=BG; S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture; S.environmentIntensity=.6;
for(const [x,y,z,i] of [[-150,300,300,1.7],[120,-250,-150,.6]]){ const l=new THREE.DirectionalLight(0xffffff,i); l.position.set(x,y,z); S.add(l) }
const cam=new THREE.PerspectiveCamera(30,1,1,5000), ctl=new OrbitControls(cam,cv); ctl.minDistance=6; ctl.maxDistance=1500; ctl.zoomToCursor=true;
const D=await unpack('board.bin').catch(e=>{ $('#load').textContent='Couldn’t load'; throw e }), G=makeBoard(D), BB=new THREE.Box3().setFromObject(G), ball=BB.getBoundingSphere(new THREE.Sphere()); S.add(G);

// ---- layers ----
let at='3D', page=0, sheetDoc=null; const flat={}, sheets={}, is2=()=>at!='3D', cu=()=>at.endsWith('.Cu'), sch=()=>at=='Schematic', mir=()=>at.startsWith('B.'), doc=()=>sch()?sheetDoc:D;
{ let h='<button data-l="3D">3D</button><button data-l="Schematic">Schematic</button>',last=''; if(SHEETS.length>1) h+=`<select id="sheet" aria-label="Sheet" hidden>${SHEETS.map(([t,k],i)=>`<option value="${i}">${'\u2003'.repeat(k)}${esc(t)}</option>`).join('')}</select>`; for(const l in LN) if(D.layers[l]){ const [g,n,c]=LN[l]; if(g!=last) h+=`<span>${last=g}</span>`; h+=`<button data-l="${l}" aria-label="${g} ${n}"><i style="background:${c}"></i>${n}</button>` } bar.innerHTML=h; }
const picker=$('#sheet'); if(picker) picker.onchange=()=>sheet(+picker.value);
const lin=c=>new THREE.Color().setStyle(c,THREE.LinearSRGBColorSpace);
function flatView(){ if(sch()) return sheetDoc.g??=(()=>{ const g=new THREE.Group(); g.art=layer(sheetDoc,'sch','#000',{lit:false,pal:sheetDoc.pal.map(lin)}); g.add(g.art); g.art.children.forEach((c,i)=>c.renderOrder=i+1); return g })();
  return flat[at]??=(()=>{ const g=new THREE.Group(),k=at.includes('Mask'),o={lit:false,hole:holes(D)}, f=new THREE.Mesh(face(D),flatMat(k?'#1f7046':'#20262c',o)); f.renderOrder=0; g.art=layer(D,at,k?'#20262c':LN[at][2],{...o,order:2,hot:g.hot={value:0}}); g.add(f,g.art); return g })(); }
function show(l){ point(null); const was=sch(); at=l; for(const b of bar.querySelectorAll('button')) b.setAttribute('aria-pressed',b.dataset.l==l); bar.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'}); ctl.enabled=!is2(); if(picker){ picker.hidden=!sch(); picker.value=page }
  SF.background=sch()?PAPER:BG; history.replaceState(null,'',l=='3D'?location.pathname+location.search:'#'+l+(sch()&&page?'/'+page:'')); if(is2()){ SF.clear(); SF.add(flatView()); if(sch()||was||!Z) fit2() } draw(); }
let turn=0; async function sheet(i){ const t=++turn, slow=setTimeout(()=>wait.hidden=false,200); let s; try{ s=await (sheets[i]??=unpack(`sch/${i}.bin`)) }catch(e){ delete sheets[i]; console.warn(e) } clearTimeout(slow); if(t!=turn) return; wait.hidden=true; if(!s){ if(picker) picker.value=page; wait.textContent='Couldn’t load'; wait.hidden=false; setTimeout(()=>{ wait.hidden=true; wait.textContent='Loading' },2500); return } s.parts=s.syms; point(null); sheetDoc=s; page=i; show('Schematic'); }
const go=l=>{ if(l=='Schematic') return sheet(page); turn++; wait.hidden=true; show(l) }; bar.onclick=e=>{ const b=e.target.closest('[data-l]'); if(b) go(b.dataset.l) };

// ---- flat view: Z is where the drawing sits on screen ----
const SF=new THREE.Scene(), oc=new THREE.OrthographicCamera(0,1,0,1,-10,10); oc.position.set(0,5,0); oc.rotation.set(-Math.PI/2,0,0); let Z=null;
function fit2(){ const {w,h}=doc(),W=cv.clientWidth,H=cv.clientHeight,r=cv.getBoundingClientRect(),q=bar.getBoundingClientRect(),side=q.width<r.width*.6?q.right-r.left:0,bot=side?0:r.bottom-q.top,s=Math.min((W-side-40)/w,(H-bot-30)/h); Z={s,min:s*.6,x:side+(W-side-w*s)/2,y:(H-bot-h*s)/2}; }
function zoom(x,y,k){ const s=Math.min(Math.max(Z.s*k,Z.min),900); Z.x=x-(x-Z.x)*s/Z.s; Z.y=y-(y-Z.y)*s/Z.s; Z.s=s; calm(); draw(); }
const toMM=(x,y)=>{ const u=(x-Z.x)/Z.s,d=doc(); return [(mir()?d.w-u:u)+d.e[0],(y-Z.y)/Z.s+d.e[1]] };

// ---- what is under the pointer ----
const ray=new THREE.Raycaster(), bx=new THREE.Box3(), hit=new THREE.Vector3(), box=(a,b,c,d,e,f)=>{ bx.min.set(a,b,c); bx.max.set(d,e,f); return ray.ray.intersectBox(bx,hit)?hit.distanceTo(ray.ray.origin):1e9 };
function find3(x,y){ ray.setFromCamera(new THREE.Vector2(x/cv.clientWidth*2-1,1-y/cv.clientHeight*2),cam); const e=D.e; let b=null,m=box(e[0],.05,e[1],e[2],1.5,e[3]); for(const p of D.parts){ const q=box(p[4],Math.min(p[8],p[9]-.15),p[5],p[6],p[9],p[7]); if(q<m){ m=q; b=p } } return b; }
function find2(x,y){ const [u,v]=toMM(x,y),g=3/Z.s,area=p=>(p[6]-p[4])*(p[7]-p[5]); return doc().parts.filter(p=>p[3]==+mir()&&u>=p[4]-g&&u<=p[6]+g&&v>=p[5]-g&&v<=p[7]+g).sort((a,b)=>area(a)-area(b))[0]??null; }
const NAME=z=>z.startsWith('unconnected-')?'Unconnected':(z[0]=='/'?z.split('/').pop():z).replace(/~\{(.*?)\}/g,'$1').replace(/\{slash\}/g,'/');
let hot=0, cur=null; const calm=()=>cu()?tip.hidden=true:point(null);
function label(a,b,[x,y]){ tip.innerHTML=`<b>${esc(a)}</b>${esc(b)}`; tip.hidden=false; tip.style.left=Math.max(6,Math.min(x+14,cv.clientWidth-tip.offsetWidth-6))+'px'; tip.style.top=(y>tip.offsetHeight+20?y-tip.offsetHeight-12:y+18)+'px' }
function net(xy){ let n=0; if(xy){ const [u,v]=toMM(...xy); n=netAt(D,at,u-D.e[0],v-D.e[1],3/Z.s) } if(n){ const [z,c,r]=D.nets[n]; label(NAME(z),c>3?c+' pins':r.join(' · '),xy) } else tip.hidden=true; if(n!==hot){ hot=n; flatView().hot.value=n; draw() } return n }
function point(p,xy){ if(!p&&hot&&cu()) net(null); if(p) label(p[1]||p[0],[p[2],p[0]].filter(Boolean).join(' · '),xy); else tip.hidden=true; if(p===cur) return; cur=p; G.userData.mark(p&&!sch()?D.parts.indexOf(p):null); draw(); }
const look=n=>cu()?net(n):(q=>(point(q,n),q))(is2()?find2(...n):find3(...n));

// ---- pointer ----
const P=new Map(); let down=null, want=null, raf=0;
cv.addEventListener('pointerdown',e=>{ down=[e.offsetX,e.offsetY,e.isPrimary]; if(is2()){ cv.setPointerCapture(e.pointerId); P.set(e.pointerId,[e.offsetX,e.offsetY]) } });
cv.addEventListener('pointermove',e=>{ const n=[e.offsetX,e.offsetY],p=P.get(e.pointerId); if(p&&is2()){ const o=[...P].find(([k])=>k!=e.pointerId)?.[1]; if(o){ const a=Math.hypot(p[0]-o[0],p[1]-o[1]),b=Math.hypot(n[0]-o[0],n[1]-o[1]); Z.x+=(n[0]-p[0])/2; Z.y+=(n[1]-p[1])/2; down=null; if(a>1) zoom((n[0]+o[0])/2,(n[1]+o[1])/2,b/a) } else { Z.x+=n[0]-p[0]; Z.y+=n[1]-p[1]; if(!down||Math.hypot(n[0]-down[0],n[1]-down[1])>5) calm(); draw() } P.set(e.pointerId,n); return }
  if(e.pointerType!='mouse'||e.buttons) return; want=n; raf||=requestAnimationFrame(()=>{ raf=0; if(want) cv.style.cursor=look(want)?'pointer':'grab' }); });
cv.addEventListener('pointerleave',e=>{ want=null; if(e.pointerType=='mouse') point(null) }); cv.addEventListener('pointercancel',e=>P.delete(e.pointerId));
cv.addEventListener('pointerup',e=>{ P.delete(e.pointerId); if(!down?.[2]||Math.hypot(e.offsetX-down[0],e.offsetY-down[1])>6) return; const q=look([e.offsetX,e.offsetY]); if(sch()&&q?.[8]!=null) sheet(q[8]) });
cv.addEventListener('wheel',e=>{ if(is2()){ e.preventDefault(); zoom(e.offsetX,e.offsetY,Math.exp(-e.deltaY*.0015)) } },{passive:false});

// ---- drawing: only when something changes ----
let due=0; function draw(){ due||=requestAnimationFrame(()=>{ due=0; paint() }) }
function clip(x,y,w,h,f){ R.setScissorTest(true); R.setScissor(x,cv.clientHeight-y-h,w,h); f(); R.render(SF,oc); R.setScissorTest(false) }
function paint(){ if(!is2()){ const d=cam.position.distanceTo(ball.center); cam.near=Math.max((d-ball.radius)*.98,d*.02,.8); cam.far=d+ball.radius*1.05; cam.updateProjectionMatrix(); R.render(S,cam); return }
  uW.value=.42/Z.s/Math.min(R.getPixelRatio(),1.6); const g=flatView(),m=mir(); oc.left=0; oc.right=cv.clientWidth; oc.top=0; oc.bottom=-cv.clientHeight; oc.updateProjectionMatrix(); g.scale.set(m?-Z.s:Z.s,1,Z.s); g.position.set(m?Z.x+D.w*Z.s:Z.x,0,Z.y); R.render(SF,oc); if(!cur) return;
  const e=doc().e; let a=cur[4]-e[0],b=cur[6]-e[0]; if(m) [a,b]=[D.w-b,D.w-a]; const r=[Z.x+a*Z.s,Z.y+(cur[5]-e[1])*Z.s,(b-a)*Z.s,(cur[7]-cur[5])*Z.s];
  if(sch()){ clip(...r,()=>SF.background=HI); SF.background=PAPER } else { const u=g.art.children.map(c=>c.material.uniforms.color.value),k=u.map(c=>c.clone()); clip(r[0]-2,r[1]-2,r[2]+4,r[3]+4,()=>u.forEach(c=>c.copy(lin('#ffd84a')))); u.forEach((c,i)=>c.copy(k[i])) } }
let fw=0, fh=0; function frame(){ const c=BB.getCenter(new THREE.Vector3()),s=BB.getSize(new THREE.Vector3()),t=Math.tan(Math.PI/12),d=Math.max((s.z*.95+s.y+s.x*.12)/2/t,(s.x+s.z*.15)/2/t/cam.aspect)*1.25; ctl.target.copy(c); cam.position.set(c.x-d*.1,c.y+d*.88,c.z+d*.46); ctl.update() }
function size(){ const W=$('#view').clientWidth,H=$('#view').clientHeight; if(!W||!H) return; R.setSize(W,H); cam.aspect=W/H; if(!fw||Math.abs(W/fw-1)>.1||Math.abs(H/fh-1)>.3){ fw=W; fh=H; frame(); Z=null; if(is2()) fit2() } paint() }
ctl.addEventListener('change',draw); ctl.addEventListener('start',()=>point(null)); new ResizeObserver(size).observe($('#view')); size();

const route=()=>{ const [l,n]=decodeURIComponent(location.hash.slice(1)).split('/'); if(l=='Schematic'){ page=SHEETS[n]?+n:0; return sheet(page) } go(D.layers[l]?l:'3D') };
addEventListener('hashchange',route); at='3D'; await route(); if(at=='3D') show('3D'); $('#load').remove();
window.T={D,S,R,cam,ctl,doc,sheet,go,paint,zoom,Z:()=>Z,at:()=>at,hot:()=>hot}; window.ready=true;
