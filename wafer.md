---
title: The Wafer
dek: "The whole guide on one disc of silicon: 76 ideas, one die each. Point at a die to see what it is, the number to remember, and where to read on."
wide: true
bodyclass: no-terms
scripts: [/assets/js/wafer.js]
ten: |
  Chips are not made one by one. They are printed many at a time on a round, shiny disc, like cookies on a tray. Then the disc is cut up.

  This disc has 76 little fields, and every field is one idea from this guide. Fields with the same pattern belong together. Pick one that you do not know yet.
try: "Choose three fields from three different patterns. Can you tell a story in which all three appear?"
---
<div class="wf wide"><script type="application/json">{"parts":{ {%- for g in site.data.nav %}{% if g.line > 0 %}"{{ g.line }}":{{ g.part | jsonify }}{% unless g.line == 8 %},{% endunless %}{% endif %}{% endfor -%} },"titles":{ {%- for g in site.data.nav %}{% for p in g.pages %}"{{ p.url }}":{{ p.title | jsonify }},{% endfor %}{% endfor -%} "":""}}</script></div>

## How to use it

- **To find your way.** Choose a pattern above the wafer, and only that part of the guide stays lit.
- **To look something up.** Type a word such as *bandwidth* or *yield*.
- **To revise.** Point at a die, say aloud what it is and what the number means, and then read the panel.

The numbers are the ones used in the chapters, and their sources are listed there. The round shape is not decoration: a crystal of silicon grows round, and the dies on it are square. That is why every wafer wastes some of its edge.
