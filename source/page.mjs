// src/ + board.json + parts.csv -> index.html and app.js
import fs from 'fs'; import { buildSync } from 'esbuild'; import { home, esc } from './src/panel.js';
const repo = process.argv[2] + '/', B = JSON.parse(fs.readFileSync(repo + 'board.json'));
const cells = l => [...l.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(m => (m[1] ?? m[2]).replace(/""/g, '"')), [H, ...rows] = fs.readFileSync(repo + 'parts.csv', 'utf8').trim().split(/\r?\n/).map(cells), col = n => H.findIndex(h => h.startsWith(n));
const refs = s => s.split(/[,\s]+/).flatMap(x => { const m = x.match(/^([A-Z]+)(\d+)-[A-Z]+(\d+)$/); return m ? Array.from({ length: m[3] - m[2] + 1 }, (_, i) => m[1] + (+m[2] + i)) : x ? [x] : [] });
const bom = rows.map(r => ({ refs: refs(r[col('Reference')]), value: r[col('Value')], qty: +r[col('Qty')], mpn: r[col('Part number')], lcsc: r[col('LCSC')], price: +r[col('Unit price')] || null })); for (const r of bom) if (r.refs.length != r.qty) console.log('quantity differs', r.refs[0], r.refs.length, r.qty);
fs.mkdirSync('work', { recursive: true }); fs.writeFileSync('work/board.json', JSON.stringify(B)); fs.writeFileSync('work/bom.json', JSON.stringify(bom));
buildSync({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', target: 'es2022', minify: true, legalComments: 'none', outfile: '../app.js' });
const og = Object.entries({ type: 'website', title: B.name + ' in 3D', description: B.what, url: B.view, image: B.view + 'preview.png', 'image:width': 1280, 'image:height': 640 }).map(([k, v]) => `<meta property="og:${k}" content="${esc(v)}">`).join('') + '<meta name="twitter:card" content="summary_large_image">';
const css = buildSync({ entryPoints: ['src/style.css'], minify: true, bundle: true, write: false, external: ['*.woff2'] }).outputFiles[0].text.trim(), html = fs.readFileSync('src/index.html', 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => ({ title: esc(B.name) + ' in 3D', name: esc(B.name), what: esc(B.what), repo: esc(B.repo), og, css, body: home(B, bom) })[k]); fs.writeFileSync('../index.html', html);
console.log('index.html', (html.length / 1024).toFixed(0), 'KB, app.js', (fs.statSync('../app.js').size / 1024).toFixed(0), 'KB');
