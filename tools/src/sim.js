// Solved sims: loads the packed results and gives the numbers for one setting. Nothing is solved here.
import { unpack } from './gfx.js';
const cache = new Map(), get = f => { if (!cache.has(f)) cache.set(f, unpack(`sims/${f}.bin`).catch(e => { cache.delete(f); throw e })); return cache.get(f) };
const part = (d, [o, n], T) => { const b = d.bytes([o, n * T.BYTES_PER_ELEMENT]); return new T(b.slice().buffer) };
const sum8 = (a, step, run) => { for (let i = step; i < a.length; i++) if (i % run >= step) a[i] += a[i - step]; return a };   // undo "store the differences"

export async function circuit(type, n) {
  const d = await get('circuit-' + type), c = d.cases[n]; d.w ??= sum8(part(d, d.waves, Uint8Array), 1, d.steps); d.ix ??= new Map(d.nets.map((z, i) => [z, i])); c.of ??= new Map(Array.from({ length: c.busy.length / 2 }, (_, i) => [c.busy[i * 2], c.busy[i * 2 + 1]])); const mean = c.m ??= part(d, c.mean, Int16Array), watts = c.p ??= part(d, c.watts, Uint16Array); d.px ??= new Map(d.parts.map((z, i) => [z, i]));
  const wave = k => { const w = c.of.get(k), [lo, sc] = d.scale[w]; return Array.from(d.w.subarray(w * d.steps, (w + 1) * d.steps), v => lo + v / 255 * sc) };
  return { us: d.us, steps: d.steps, input: c.input, heat: c.heat, busy: z => c.of.has(d.ix.get(z)), has: z => d.ix.has(z), mean: z => d.ix.has(z) ? mean[d.ix.get(z)] / 100 : null, wave: z => c.of.has(d.ix.get(z)) ? wave(d.ix.get(z)) : null, watts: r => d.px.has(r) ? watts[d.px.get(r)] / 1e4 : null,
    at(z, i) { const k = d.ix.get(z); if (k == null) return null; const w = c.of.get(k); if (w == null) return mean[k] / 100; const a = Math.floor(i), f = i - a, o = w * d.steps, [lo, sc] = d.scale[w], p = d.w[o + a % d.steps], q = d.w[o + (a + 1) % d.steps]; return lo + (p + (q - p) * f) / 255 * sc } };
}
export async function heat(type, n) {
  const d = await get('heat-' + type), c = d.cases[n], face = k => c['_' + k] ??= sum8(sum8(part(d, c[k], Uint8Array), d.nx, 1e9), 1, d.nx), t = c.t ??= part(d, c.parts, Uint16Array); d.ix ??= new Map(d.parts.map((z, i) => [z, i]));
  const at = r => d.ix.has(r) ? t[d.ix.get(r)] / 65535 * d.hi + d.air : null, order = [...d.parts.keys()].sort((a, b) => t[b] - t[a]).map(i => d.parts[i]);
  return { nx: d.nx, ny: d.ny, air: d.air, hi: d.hi + d.air, top: face('top'), bottom: face('bottom'), at, part: r => d.ix.has(r) ? t[d.ix.get(r)] / 65535 : 0, order, mean: c.board[0] + d.air, spot(x, y, up) { const i = Math.floor(x / d.cell), j = Math.floor(y / d.cell); return i < 0 || j < 0 || i >= d.nx || j >= d.ny ? null : face(up ? 'top' : 'bottom')[j * d.nx + i] / 255 * d.hi + d.air } };
}
// Fields from different ports are not in step with each other, so their strengths add as squares.
export async function field(q, type, n) {
  const d = await get(q + '-' + type), v = d.vox, N = v.nx * v.ny * v.nz, D = d.decades, max = d.vol.length - 3; d.v ??= d.vol.map(a => sum8(sum8(part(d, a, Uint8Array), v.nx, v.nx * v.ny), 1, v.nx)); const sq = d.sq ??= Float32Array.from({ length: 256 }, (_, i) => i ? 10 ** (2 * D * (i / 255 - 1)) : 0);
  const S = new Float32Array(N), add = (a, w) => { if (w) for (let i = 0; i < N; i++) S[i] += sq[a[i]] * w }, w = (n * n - 1) / (max * max - 1); if (!n) add(d.v[0], 1); else { add(d.v[1], 1 - w); add(d.v[2], w) } const base = new Float32Array(S); for (let i = 1; i <= n; i++) add(d.v[2 + i], 1);
  const vol = new Uint8Array(N); for (let i = 0; i < N; i++) vol[i] = S[i] > 0 ? Math.min(255, Math.max(0, (1 + Math.log10(S[i]) / 2 / D) * 255)) : 0;
  const level = h => Math.min(v.nz - 1, Math.max(0, Math.round((h - v.z0) / v.d - .5))) * v.nx * v.ny, peak = (a, h, f = x => x) => { let m = 0; for (let i = level(h), e = i + v.nx * v.ny; i < e; i++) m = Math.max(m, f(a[i])); return Math.sqrt(m) * d.hi };
  return { vol, vox: v, unit: d.unit, hi: d.hi, lo: d.hi / 10 ** D, levels: D * 2, value: s => d.hi * 10 ** (D * (s - 1)), cm: d.peak[n][0], half: d.peak[n][1], peak: h => peak(S, h), base: h => peak(base, h), port: (i, h) => peak(d.v[2 + i], h, x => sq[x]) };
}
