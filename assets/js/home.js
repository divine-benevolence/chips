/* The home page: a NOT gate in a layout editor. */
addEventListener('DOMContentLoaded', function () {
  'use strict';
  var V = window.V, H = V.h, el = document.getElementById('editor'); if (!el) return;
  var N = { well: ['Well', '--c4', 'A basin in the silicon in which the upper switch lives. Its material is of the opposite kind.'], dif: ['Diffusion', '--c3', 'Green: silicon that has been made to conduct. Current flows along these strips.'], ply: ['Polysilicon', '--c5', 'Red: the gate. Where it crosses green, its voltage decides whether the green strip conducts.'], cut: ['Contacts', '--ink', 'Black squares: holes filled with metal, which join two layers.'], met: ['Metal', '--c1', 'Blue: the wires. This is the lowest of a dozen or more layers of them.'] }, off = {}, a = 0, msg = '';
  var box = H('div', { class: 'ed-w' }), out = H('div', { class: 'ed-o', 'aria-live': 'polite' }), bar = H('div', { class: 'ed-l' }); el.appendChild(box); el.appendChild(bar); el.appendChild(out);
  function flip() { a = 1 - a; msg = ''; draw(); }
  var bs = Object.keys(N).map(function (k) { var b = H('button', { type: 'button', on: { click: function () { off[k] = !off[k]; msg = N[k][2]; draw(); } } }, [H('i', { 'aria-hidden': 'true', style: 'background:color-mix(in srgb,var(' + N[k][1] + ') 65%,transparent);border-color:var(' + N[k][1] + ')' }), N[k][0]]); bar.appendChild(b); return [k, b]; });
  function draw() {
    box.textContent = ''; var svg = V.svg(600, 520, V.inverter({ a: a, off: off }), { class: 'fit' }); svg.appendChild(V.rect(10, 205, 90, 95, 'in hit', { tabindex: 0, role: 'button', 'aria-label': 'Flip the input', on: { click: flip, keydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } } } })); box.appendChild(svg);
    bs.forEach(function (q) { q[1].setAttribute('aria-pressed', off[q[0]] ? 'false' : 'true'); });
    out.innerHTML = msg ? '<b>' + msg + '</b>' : '<b>A NOT gate, seen from above.</b> ' + (a ? 'In is 1. The lower switch conducts and pulls the output down to 0.' : 'In is 0. The upper switch conducts and pulls the output up to 1.') + ' <button type="button" class="fl">Flip the input</button>';
    var f = out.querySelector('.fl'); if (f) f.addEventListener('click', flip);
  }
  draw();
});
