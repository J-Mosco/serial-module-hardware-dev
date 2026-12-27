// Solved sims: loads the packed results and gives the numbers for one setting. Nothing is solved here.
import { unpack } from './gfx.js';
const cache = new Map(), get = f => { if (!cache.has(f)) cache.set(f, unpack(`sims/${f}.bin`).catch(e => { cache.delete(f); throw e })); return cache.get(f) };
const part = (d, [o, n], T) => { const b = d.bytes([o, n * T.BYTES_PER_ELEMENT]); return new T(b.slice().buffer) };
const sum8 = (a, step, run) => { for (let i = step; i < a.length; i++) if (i % run >= step) a[i] += a[i - step]; return a };   // undo "store the differences"

export async function heat(type, n) {
  const d = await get('heat-' + type), c = d.cases[n], face = k => c['_' + k] ??= sum8(sum8(part(d, c[k], Uint8Array), d.nx, 1e9), 1, d.nx), t = c.t ??= part(d, c.parts, Uint16Array); d.ix ??= new Map(d.parts.map((z, i) => [z, i]));
  const at = r => d.ix.has(r) ? t[d.ix.get(r)] / 65535 * d.hi + d.air : null, order = [...d.parts.keys()].sort((a, b) => t[b] - t[a]).map(i => d.parts[i]);
  return { nx: d.nx, ny: d.ny, air: d.air, hi: d.hi + d.air, top: face('top'), bottom: face('bottom'), at, part: r => d.ix.has(r) ? t[d.ix.get(r)] / 65535 : 0, order, limit: r => d.limit[d.ix.get(r)] ?? null, safe: c.safe, first: c.first, spot(x, y, up) { const i = Math.floor(x / d.cell), j = Math.floor(y / d.cell); return i < 0 || j < 0 || i >= d.nx || j >= d.ny ? null : face(up ? 'top' : 'bottom')[j * d.nx + i] / 255 * d.hi + d.air } };
}
// Noise. One line of the chart is the loudest thing in a narrow slice of frequency; the maps cover eight wider bands.
export async function emi(type, n, band) {
  const d = await get('emi-' + type), c = d.cases[n], L = d.lines, all = d.lv ??= part(d, d.level, Uint8Array), level = Array.from(all.subarray(n * L, n * L + L), v => d.y[0] + v / 255 * (d.y[1] - d.y[0])), b = band ?? c.worst, top = d.top[b], face = i => (d.fc ??= new Map()).get([n, b, i] + '') ?? d.fc.set([n, b, i] + '', sum8(sum8(part(d, c.maps[b][i], Uint8Array), d.nx, 1e9), 1, d.nx)).get([n, b, i] + ''), t = part(d, c.parts, Uint8Array).subarray(b * d.parts.length, (b + 1) * d.parts.length); d.ix ??= new Map(d.parts.map((z, i) => [z, i]));
  const db = v => top - (1 - v / 255) * d.range; return { nx: d.nx, ny: d.ny, top: face(0), bottom: face(1), part: r => d.ix.has(r) ? t[d.ix.get(r)] / 255 : 0, at: r => d.ix.has(r) ? db(t[d.ix.get(r)]) : null, level, y: d.y, limit: d.limit, edges: d.edges, band: b, bands: c.bands, worst: c.bands[c.worst], sources: d.sources, near: d.near,
    spot(x, y, up) { const i = Math.floor(x / d.cell), j = Math.floor(y / d.cell); return i < 0 || j < 0 || i >= d.nx || j >= d.ny ? null : db(face(up ? 0 : 1)[j * d.nx + i]) } };
}
