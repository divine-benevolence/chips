/* Pure functions behind the figures and labs. No page needed: tools/test_core.js runs them in Node. */
(function (root) {
  'use strict';
  var C = {};
  /* a gate: which switches conduct, and the output */
  C.gate = function (k, a, b) { return k === 'NOT' ? 1 - a : k === 'NAND' ? 1 - (a & b) : 1 - (a | b); };
  C.nets = function (k, a, b) { /* conducting pull-up and pull-down switches */ return { up: k === 'NOT' ? [1 - a] : [1 - a, 1 - b], down: k === 'NOT' ? [a] : [a, b], upSeries: k === 'NOR', downSeries: k === 'NAND' }; };
  /* transistor drain current, relative to fully on: square law above threshold, a decade per 80 mV below */
  C.current = function (vg, vt, vdd) { var on = Math.pow(vdd - vt, 2); if (vg >= vt + .06) return Math.pow(vg - vt, 2) / on; var i0 = .06 * .06 / on; return i0 * Math.pow(10, (vg - vt - .06) / .08); };
  /* cycles for n instructions in an s-stage pipeline, with b bubbles in all */
  C.pipe = function (n, s, b) { return n + s - 1 + (b || 0); };
  C.amdahl = function (p, n) { return 1 / (1 - p + p / n); };
  C.gustafson = function (p, n) { return 1 - p + p * n; };
  C.pages = function (gb, page) { return Math.ceil(gb * 1e9 / page); };
  /* Hamming code with an overall parity bit: 8 data bits, 4 checks, 1 parity. Positions 1..12, then 13. */
  var DP = [3, 5, 6, 7, 9, 10, 11, 12];
  function syn(c) { var s = 0; for (var p = 1; p <= 12; p++) if (c[p]) s ^= p; return s; }
  C.enc = function (d) { var c = new Array(14).fill(0); DP.forEach(function (p, i) { c[p] = d[i]; }); var s = syn(c);[1, 2, 4, 8].forEach(function (b) { if (s & b) c[b] = 1; }); var x = 0; for (var p = 1; p <= 12; p++) x ^= c[p]; c[13] = x; return c; };
  C.dec = function (c) { c = c.slice(); var s = syn(c), x = 0; for (var p = 1; p <= 13; p++) x ^= c[p]; var st = 'ok', at = 0; if (x) { st = 'fixed'; at = s || 13; if (at <= 13) c[at] ^= 1; if (s > 12) { st = 'lost'; at = 0; } } else if (s) st = 'lost'; return { st: st, at: at, syn: s, d: DP.map(function (p) { return c[p]; }) }; };
  C.DP = DP;
  /* a two-bit counter per branch: 0,1 say no; 2,3 say yes */
  C.predict = function (seq) { var s = 2, miss = 0, log = seq.map(function (t) { var g = s >= 2 ? 1 : 0; if (g !== t) miss++; s = Math.max(0, Math.min(3, s + (t ? 1 : -1))); return g === t; }); return { miss: miss, log: log }; };
  /* one warp of 32 threads at an if/else: both sides run if anyone needs them */
  C.simt = function (taken, a, b) { var cyc = (taken > 0 ? a : 0) + (taken < 32 ? b : 0); return { cycles: cyc, used: (taken * a + (32 - taken) * b) / (32 * cyc) }; };
  C.fir = function (x, n) { return x.map(function (_, i) { var s = 0, k = 0; for (var j = 0; j < n; j++) if (i - j >= 0) { s += x[i - j]; k++; } return s / k; }); };
  C.breakeven = function (nre, f, a) { return f > a ? nre / (f - a) : Infinity; };
  /* ring all-reduce, seconds: each device sends 2(n-1)/n of the data over a link of bw GB/s */
  C.ring = function (gb, n, bw, lat) { return n < 2 ? 0 : 2 * (n - 1) / n * gb / bw + 2 * (n - 1) * (lat || 0); };
  C.corner = function (p, n) { return 1 - Math.pow(1 - p, n); };
  C.power = function (v, f) { return v * v * f; };
  C.mix = function (share, cx, mx) { return 1 / ((1 - share) / cx + share / mx); };
  C.asleep = function (perSec, us) { return Math.max(0, 1 - perSec * us / 1e6); };
  C.yield = function (mm2, d) { return Math.exp(-mm2 / 100 * d); };
  /* the shares of one plot of silicon, drawn for the idea and not measured on any chip */
  C.PLOTS = { cpu: { n: 'CPU', math: 12, ctl: 38, mem: 42, io: 8 }, gpu: { n: 'GPU', math: 52, ctl: 12, mem: 24, io: 12 }, tpu: { n: 'TPU', math: 56, ctl: 4, mem: 30, io: 10 }, npu: { n: 'phone chip', math: 38, ctl: 20, mem: 26, io: 16 }, fpga: { n: 'FPGA', math: 14, ctl: 62, mem: 14, io: 10 } };
  root.C = C; if (typeof module !== 'undefined') module.exports = C;
})(typeof window !== 'undefined' ? window : globalThis);
