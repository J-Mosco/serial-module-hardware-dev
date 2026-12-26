// page.html + app.js + board.json + parts.csv -> index.html
import fs from 'fs'; import {buildSync} from 'esbuild'; const repo=process.argv[2]+'/', b=JSON.parse(fs.readFileSync(repo+'board.json')), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const csv=fs.readFileSync(repo+'parts.csv','utf8').trim().split(/\r?\n/).map(l=>[...l.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(m=>(m[1]??m[2]).replace(/""/g,'"'))), H=csv[0].map(h=>h.replace(/ \(.*/,'')), rows=csv.slice(1).map(r=>Object.fromEntries(H.map((h,i)=>[h,r[i]])));
const usd=n=>'$'+n.toFixed(n<.01?4:2), qty=rows.reduce((a,r)=>a+ +r.Qty,0), cost=rows.reduce((a,r)=>a+r.Qty*(r['Unit price USD']||0),0), more=rows.some(r=>!r['Unit price USD']);
const link=(t,u,c='')=>`<a${c&&` class="${c}"`} href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`, raw=f=>`${b.repo}/raw/main/${f}`;
const body=`<h1>${esc(b.name)}</h1><p class="s">${esc(b.what)}</p><p class="price" title="Parts only. Checked ${b.prices_checked}.">${usd(cost)}${more?'+':''}</p>
<div class="dl">${link('Source',b.repo+'/archive/refs/heads/main.zip','btn')}${link('Gerbers',raw('gerbers.zip'),'btn')}${link('BOM',b.repo+'/blob/main/parts.csv','btn')}</div>
<dl>${Object.entries(b.specs).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
<details><summary>${qty} parts</summary><table>${rows.map(r=>`<tr><td>${r.LCSC?link(r['Part number']||r.Value,`https://www.lcsc.com/product-detail/${r.LCSC}.html`):esc(r.Value)} ×${r.Qty}</td><td>${r['Unit price USD']?usd(r['Unit price USD']*r.Qty):'–'}</td></tr>`).join('')}</table></details>
<p class="links">${link('GitHub',b.repo)}${link('Discord','https://discord.gg/anHQrWH934')}${link('License',b.repo+'/blob/main/license.md')}</p>`;
const og=Object.entries({type:'website',title:b.name+' in 3D',description:b.what,url:b.view,image:b.view+'preview.png','image:width':1280,'image:height':640}).map(([k,v])=>`<meta property="og:${k}" content="${esc(v)}">`).join('')+'<meta name="twitter:card" content="summary_large_image">';
const js=buildSync({entryPoints:['app.js'],bundle:true,format:'esm',minify:true,write:false}).outputFiles[0].text.replace(/<\/script/g,'<\\/script');
const html=fs.readFileSync('page.html','utf8').replace(/\{\{(\w+)\}\}/g,(_,k)=>({title:esc(b.name)+' in 3D',what:esc(b.what),og,body,js})[k]); fs.writeFileSync('../index.html',html); console.log('index.html',(html.length/1e6).toFixed(2),'MB,',qty,'parts',usd(cost));
