---
layout: default
title: Home
permalink: /
description: "How a chip works, from one switch to a rack of accelerators: a Big Picture, a wafer of 76 ideas, 42 chapters, live labs and an atlas of accelerators."
scripts: [/assets/js/home.js]
---
<div class="ho">
<div class="ho-t">
<h1>Where <span class="r">red</span> crosses <span class="g">green</span>, there is a switch.</h1>
<p>Put 80 billion of these crossings on a piece of silicon as large as a biscuit, and it can write a poem. This guide goes from one crossing to a hall full of chips, and shows at each step why it matters to people who train and run models.</p>
<div class="go2"><a href="big_picture.html">The Big Picture</a><a class="q" href="wafer.html">The Wafer: 76 ideas</a><a class="q" href="labs.html">The lab bench</a></div>
</div>
<div class="ed" id="editor"></div>
</div>
<div class="idx">
{%- for g in site.data.nav %}{% if g.line > 0 or g.part == "Appendices" %}
<section class="l-{{ g.line }}"><h2>{{ g.part }}</h2><ul>
{%- for p in g.pages %}<li><a href="{{ p.url | relative_url }}.html"><b>{{ p.n }}</b><span>{{ p.title }}</span><em>{{ p.tease }}</em></a></li>{% endfor -%}
</ul></section>
{%- endif %}{% endfor %}
</div>
