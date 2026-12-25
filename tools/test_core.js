/* Checks the arithmetic behind the new labs, what the labs say about it, and the Wafer. node tools/test_core.js */
const C = require('../assets/js/core.js'), fs = require('fs'), path = require('path');
let n = 0, bad = 0; const eq = (a, b, m, t = 1e-9) => { n++; const ok = typeof b === 'number' ? Math.abs(a - b) <= t : JSON.stringify(a) === JSON.stringify(b); if (!ok) { bad++; console.log('FAIL', m, a, b); } };
for (const a of [0, 1]) for (const b of [0, 1]) for (const k of ['NOT', 'NAND', 'NOR']) { const w = C.nets(k, a, b), up = w.upSeries ? w.up.every(Boolean) : w.up.some(Boolean), dn = w.downSeries ? w.down.every(Boolean) : w.down.some(Boolean); eq(up !== dn, true, 'one team wins ' + k); eq(C.gate(k, a, b), up ? 1 : 0, 'the switches agree with the table ' + k + a + b); }
eq(C.current(.8, .3, .8), 1, 'fully on'); eq(C.current(.2, .3, .8) / C.current(.12, .3, .8), 10, 'a decade per 80 mV', 1e-6); eq(C.current(.36, .3, .8) / C.current(.3599999, .3, .8), 1, 'no jump at the join', 1e-4);
eq(C.amdahl(.95, 64), 15.42, 'Amdahl', .01); eq(C.amdahl(.95, 1e9), 20, 'limit', 1e-3); eq(C.gustafson(.95, 64), 60.85, 'Gustafson', 1e-9);
eq(C.pages(140, 4096), 34179688, '140 GB in 4 KB pages'); eq(C.pages(140, 2097152), 66758, '2 MB pages');
{ let one = 0, two = 0; for (let d = 0; d < 256; d++) { const D = [...Array(8)].map((_, i) => d >> i & 1), c = C.enc(D); eq(C.dec(c).st, 'ok', 'clean'); for (let i = 1; i <= 13; i++) { const e = c.slice(); e[i] ^= 1; const r = C.dec(e); if (r.st === 'fixed' && r.d.join() === D.join()) one++; for (let j = i + 1; j <= 13; j++) { const f = e.slice(); f[j] ^= 1; if (C.dec(f).st === 'lost') two++; } } } eq(one, 256 * 13, 'every single flip is repaired'); eq(two, 256 * 78, 'every double flip is noticed'); }
{ const srt = [...Array(500).fill(0), ...Array(500).fill(1)]; eq(C.predict(srt).miss, 3, 'sorted: three surprises'); const alt = [...Array(1000)].map((_, i) => i % 2); eq(C.predict(alt).miss, 1000, 'to and fro: always wrong'); }
eq(C.simt(20, 8, 4).cycles, 12, 'both sides'); eq(C.simt(20, 8, 4).used, (160 + 48) / 384, 'share'); eq(C.simt(32, 8, 4).used, 1, 'all agree');
eq(C.fir([1, 1, 4], 3)[2], 2, 'average of three'); eq(Math.round(C.breakeven(50e6, 1e4, 200)), 5102, 'about 5,100 chips, as in chapter 21');
eq(C.ring(14, 8, 50), .49, 'ring', 1e-9); eq(C.ring(14, 16, 50) / C.ring(14, 2, 50), 1.875, 'not even doubled from 2 to 16'); eq(C.corner(1 / 8000, 1e4), .7135, 'corner', 1e-3);
eq(C.yield(1000, .1), .3679, 'appendix E: 37%', 1e-3); eq(C.yield(500, .1), .6065, 'appendix E: 61%', 1e-3); eq(C.asleep(1000, 20), .98, 'idle', 1e-9);
for (const k in C.PLOTS) { const p = C.PLOTS[k]; eq(p.math + p.ctl + p.mem + p.io, 100, 'the plot is used up: ' + k); }
/* numbers in the Big Picture and the Wafer */
const root = path.join(__dirname, '..'), acc = JSON.parse(fs.readFileSync(root + '/assets/data/accelerators.json', 'utf8')).chips, by = id => acc.find(c => c.id === id);
eq(35000 / by('v100').bf16_tf, 280, '280 times the arithmetic'); eq(by('rubin').mem_tbps / by('v100').mem_tbps, 21.3, '21 times the bandwidth', .1); eq(by('h100').bf16_tf / by('h100').mem_tbps, 295, 'the ridge of an H100', .5); eq(by('h100').transistors_b, 80, '80 billion'); eq(3350 / 70, 48, '48 tokens per second', .5);
const wf = fs.readFileSync(root + '/_data/wafer.yml', 'utf8').split('\n').filter(l => l.startsWith('- ')), names = new Set();
eq(wf.length, 76, '76 dies'); wf.forEach((l, i) => { const u = l.match(/(\/[\w]+)\]$/); eq(!!u && fs.existsSync(root + u[1] + '.md'), true, 'page of die ' + l.slice(0, 40)); const nm = l.match(/^- \[\d, ("[^"]+"|[^,]+)/)[1]; eq(names.has(nm), false, 'die twice: ' + nm); names.add(nm); if (i) eq(+l[3] >= +wf[i - 1][3], true, 'in the order of the parts'); });
console.log(bad ? bad + ' failed' : `${n} checks passed`); process.exit(bad ? 1 : 0);
