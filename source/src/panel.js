// The info panel. Plain functions that return HTML; the first page is also built into index.html, so it shows before anything loads.
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const soft = s => esc(s).replace(/([_/])(?=.)/g, '$1<wbr>');
export const usd = n => '$' + n.toFixed(n < .01 ? 4 : 2);
export const link = (t, u, c = '') => `<a${c && ` class="${c}"`} href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;
const tile = (v, u, k) => `<div class="tile"><b>${esc(v)}${u ? `<small>${esc(u)}</small>` : ''}</b><span>${esc(k)}</span></div>`, row = (a, b, attr = '', c = '') => `<button class="row ${c}" ${attr}><span>${a}</span><span class="n">${b}</span></button>`;
export const suggest = (B, what, url) => `${B.repo}/issues/new?title=${encodeURIComponent(what + ': ')}&body=${encodeURIComponent('\n\n' + url)}`;

export function home(B, bom) {
  const qty = bom.reduce((a, r) => a + r.qty, 0), cost = bom.reduce((a, r) => a + r.qty * (r.price ?? 0), 0), raw = f => `${B.repo}/raw/main/${f}`;
  return `<p class="lead">${esc(B.what)}</p><div class="tiles">${B.highlights.map(h => tile(...h)).join('')}${tile(qty, '', 'parts')}${tile('$' + cost.toFixed(0), '', 'in parts')}</div>
<button class="btn primary" data-guide="0">Take the tour</button>${B.kit ? link(B.kit[0], B.kit[1], 'btn') : ''}
<h2>How it works</h2>${B.guide.map((g, i) => row(`<i>${i + 1}</i>${esc(g.title)}`, '→', `data-guide="${i}"`)).join('')}
<h2>Build it</h2><div class="files">${link('Gerbers', raw('gerbers.zip'), 'btn')}${link('Assembly', B.repo + '/tree/main/assembly', 'btn')}${link('KiCad', B.repo + '/archive/refs/heads/main.zip', 'btn')}${link('3D model', raw('3d-model.step'), 'btn')}</div>
<h2>Specs</h2><dl>${Object.entries(B.specs).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
<h2>Parts</h2><div id="bom">${bom.map((r, i) => row(`${esc(r.mpn || r.value)}<small>×${r.qty}</small>`, r.price ? usd(r.price * r.qty) : '–', `data-bom="${i}"`)).join('')}</div>
<p class="links">${link('Suggest a change', suggest(B, B.name, B.view))}${link('Discord', 'https://discord.gg/anHQrWH934')}${link('License', B.repo + '/blob/main/license.md')}</p><p class="mark">Excessive Overkill</p>`;
}
const head = (label, title, sub) => `<div class="head"><button class="back" data-back aria-label="Back">←</button><div><span class="label">${esc(label)}</span><h2 class="big">${soft(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div></div>`;
export const guide = (M, i) => { const g = M.guide[i]; return `${head(`${i + 1} of ${M.guide.length}`, g.title)}<p class="lead">${esc(g.text)}</p><div class="step">${i ? `<button class="btn" data-guide="${i - 1}">Back</button>` : ''}${i < M.guide.length - 1 ? `<button class="btn primary" data-guide="${i + 1}">Next: ${esc(M.guide[i + 1].title)}</button>` : '<button class="btn primary" data-home>Done</button>'}</div>
<h2>Look closer</h2>${g.main.map(r => { const p = M.parts.get(r); return row(`${esc(p.kind || r)}<small>${esc(p.label)}</small>`, r, `data-part="${r}"`) }).join('')}${row('Schematic', '→', `data-sheet="${g.at}"`)}<p class="count">${g.parts.length} part${g.parts.length > 1 ? 's' : ''}</p>` };
export const part = (M, p, url) => { const twins = p.row ? p.row.refs.filter(r => r != p.ref && M.parts.has(r)) : [], pins = p.pins.slice().sort((a, b) => (+a.n || 1e6) - (+b.n || 1e6) || (a.n < b.n ? -1 : 1));
  return `${head(p.ref, p.label && p.label != p.kind ? p.label : p.kind || p.value || p.ref, p.label ? p.kind : '')}${p.desc ? `<p class="desc">${esc(p.desc)}</p>` : ''}
<div class="files">${p.ds ? link('Datasheet', p.ds, 'btn') : ''}${p.row?.lcsc ? link(p.row.price ? usd(p.row.price) + ' at LCSC' : 'LCSC', `https://www.lcsc.com/product-detail/${p.row.lcsc}.html`, 'btn') : ''}<button class="btn" data-show="sch">Schematic</button><button class="btn" data-show="board">Board</button></div>
${p.dnp ? '<p class="count">Left empty on purpose</p>' : ''}${p.group != null ? row('Part of', esc(M.guide[p.group].title), `data-guide="${p.group}"`, 'of') : ''}
${pins.length ? `<h2>Pins</h2>${more(pins.map(q => `<button class="pin ${M.nets[q.net]?.kind ?? ''}" data-net="${q.net}"><span>${esc(q.n)}</span><span>${esc(q.name)}</span><span>${soft(M.nets[q.net]?.kind == 'none' ? '–' : M.nets[q.net]?.short ?? '')}</span></button>`), 48)}` : ''}
${twins.length ? `<h2>Same part</h2><div class="chips">${more(twins.map(r => `<button data-part="${r}">${r}</button>`), 24)}</div>` : ''}<p class="links">${link('Suggest a change', suggest(M.B, p.ref, url))}</p>` };
export const net = (M, n, len, hue, names, url) => { const N = M.nets[n], num = v => v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString('en'); return `${head(N.kind == 'gnd' ? 'Ground' : N.kind == 'power' ? 'Power' : 'Net', N.short, `${N.pins.length} pin${N.pins.length == 1 ? '' : 's'}`)}
${Object.keys(len).length ? `<h2>Copper</h2>${Object.entries(len).map(([l, v]) => `<div class="len"><i style="background:${hue[l]}"></i><span>${esc(names[l])}</span><b>${v[1] > 12 && v[1] > v[0] ? num(v[1]) + '<small>mm²</small>' : num(v[0]) + '<small>mm</small>'}</b></div>`).join('')}` : ''}
<div class="files"><button class="btn" data-show="sch">Schematic</button><button class="btn" data-show="board">Board</button></div>
<h2>Connects</h2>${more(N.pins.map(([r, k]) => { const p = M.parts.get(r), q = p.pins.find(x => x.n == k); return row(`${r}<small>${esc(q?.name || p.label || p.kind)}</small>`, 'pin ' + esc(k), `data-part="${r}"`) }), 40)}<p class="links">${link('Suggest a change', suggest(M.B, N.short, url))}</p>` };
export const bomRow = (M, r, url) => `${head(`×${r.qty}`, r.mpn || r.value, r.mpn && r.value != r.mpn ? r.value : '')}<div class="tiles">${tile(r.price ? usd(r.price) : '–', '', 'each')}${tile(r.price ? usd(r.price * r.qty) : '–', '', 'together')}</div><div class="files">${r.lcsc ? link('LCSC', `https://www.lcsc.com/product-detail/${r.lcsc}.html`, 'btn') : ''}</div><h2>Where</h2><div class="chips">${more(r.refs.filter(x => M.parts.has(x)).map(x => `<button data-part="${x}">${x}</button>`), 60)}</div>`;
const more = (a, n) => a.length <= n + 5 ? a.join('') : a.slice(0, n).join('') + `<details class="more"><summary>${a.length - n} more</summary>${a.slice(n).join('')}</details>`;
