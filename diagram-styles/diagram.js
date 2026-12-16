import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs';

// Colour ramps: fill, stroke, title, note (light) then the same for dark mode.
const ramps = [
  ['#E1F5EE', '#0F6E56', '#085041', '#0F6E56', '#085041', '#5DCAA5', '#E1F5EE', '#9FE1CB'], // teal
  ['#EEEDFE', '#534AB7', '#3C3489', '#534AB7', '#3C3489', '#AFA9EC', '#EEEDFE', '#CECBF6'], // purple
  ['#FAECE7', '#993C1D', '#712B13', '#993C1D', '#712B13', '#F0997B', '#FAECE7', '#F5C4B3'], // coral
  ['#E6F1FB', '#185FA5', '#0C447C', '#185FA5', '#0C447C', '#85B7EB', '#E6F1FB', '#B5D4F4'], // blue
  ['#FAEEDA', '#854F0B', '#633806', '#854F0B', '#633806', '#EF9F27', '#FAEEDA', '#FAC775'], // amber
  ['#FBEAF0', '#993556', '#72243E', '#993556', '#72243E', '#ED93B1', '#FBEAF0', '#F4C0D1'], // pink
];
const light = (r, i) => `.agp-d .agp-c${i}{--f:${r[0]};--s:${r[1]};--t:${r[2]};--n:${r[3]}}`;
const dark = (r, i) => `.agp-d .agp-c${i}{--f:${r[4]};--s:${r[5]};--t:${r[6]};--n:${r[7]}}`;

const css = `
.agp-d{padding:8px 0;display:flex;justify-content:center}
.agp-d svg{height:auto}
${ramps.map(light).join('\n')}
[data-mode="dark"] ${ramps.map(dark).join('\n[data-mode="dark"] ')}
@media (prefers-color-scheme: dark){:root:not([data-mode]) ${ramps.map(dark).join('\n:root:not([data-mode]) ')}}
.agp-d .node rect,.agp-d .node polygon,.agp-d .node path,.agp-d .node circle{fill:var(--f)!important;stroke:var(--s)!important;stroke-width:1px!important}
.agp-d .node.now rect,.agp-d .node.now polygon,.agp-d .node.now path,.agp-d .node.now circle{stroke-width:2.5px!important}
.agp-d .nodeLabel,.agp-d .nodeLabel p,.agp-d .nodeLabel b{color:var(--t)!important;font-size:15px;line-height:1.45;white-space:normal!important}
.agp-d .nodeLabel b{font-weight:500}
.agp-d .nodeLabel i{font-style:normal;font-size:13px;color:var(--n)!important}
.agp-d .edgeLabel,.agp-d .edgeLabel p,.agp-d .edgeLabel span,.agp-d .labelBkg{color:var(--text-secondary,#666)!important;background-color:var(--surface-1,#fff)!important;font-size:13px}
.agp-d .edgeLabel rect{fill:var(--surface-1,#fff)!important;opacity:1!important}
.agp-d .flowchart-link{stroke:var(--text-muted,#999)!important;stroke-width:1.5px!important}
.agp-d marker path{fill:var(--text-muted,#999)!important;stroke:var(--text-muted,#999)!important}
.agp-d .cluster rect{fill:transparent!important;stroke:var(--border-strong,#ccc)!important;stroke-dasharray:4 4}
.agp-d .cluster-label,.agp-d .cluster-label p,.agp-d .cluster-label span{color:var(--text-secondary,#666)!important;font-size:13px}
.agp-d.agp-seq text.actor,.agp-d.agp-seq text.actor tspan{fill:var(--t)!important;font-size:15px!important;font-weight:500}
.agp-d.agp-seq rect.actor{fill:var(--f)!important;stroke:var(--s)!important;stroke-width:1.5px!important;rx:8px;ry:8px}
.agp-d.agp-seq .actor-man circle,.agp-d.agp-seq .actor-man line{fill:var(--f)!important;stroke:var(--s)!important;stroke-width:2px!important}
.agp-d.agp-seq .actor-man text,.agp-d.agp-seq .actor-man text tspan{fill:var(--text-primary,#222)!important;font-size:15px!important;font-weight:500}
.agp-d.agp-seq line.actor-line,.agp-d.agp-seq .actor-line{stroke:var(--border-strong,#bbb)!important;stroke-width:1.5px!important;stroke-dasharray:3 4}
.agp-d.agp-seq .messageText{fill:var(--text-primary,#222)!important;stroke:none!important;font-size:14px!important}
.agp-d.agp-seq .messageLine0,.agp-d.agp-seq .messageLine1{stroke:var(--text-secondary,#555)!important;stroke-width:1.5px!important}
.agp-d.agp-seq marker path,.agp-d.agp-seq #arrowhead path,.agp-d.agp-seq [id$="arrowhead"] path{fill:var(--text-secondary,#555)!important;stroke:var(--text-secondary,#555)!important}
.agp-d.agp-seq marker circle{fill:var(--text-primary,#222)!important;stroke:none!important}
.agp-d.agp-seq .sequenceNumber{fill:var(--surface-1,#fff)!important;font-size:11px!important;font-weight:600}
.agp-d.agp-seq .loopLine{stroke:var(--text-muted,#999)!important;stroke-width:1.5px!important;stroke-dasharray:5 4!important;fill:none!important}
.agp-d.agp-seq .labelBox{fill:var(--text-primary,#222)!important;stroke:none!important}
.agp-d.agp-seq .labelText,.agp-d.agp-seq .labelText tspan{fill:var(--surface-1,#fff)!important;font-size:13px!important;font-weight:600}
.agp-d.agp-seq .loopText,.agp-d.agp-seq .loopText tspan,.agp-d.agp-seq .sectionTitle,.agp-d.agp-seq .sectionTitle tspan{fill:var(--text-primary,#222)!important;font-size:13px!important;font-weight:500;font-style:italic}
.agp-d.agp-seq rect.note{fill:var(--surface-2,#f3f3f3)!important;stroke:var(--border-strong,#bbb)!important}
.agp-d.agp-seq .noteText,.agp-d.agp-seq .noteText tspan{fill:var(--text-primary,#222)!important;font-size:13px!important}
.agp-d.agp-seq .activation0,.agp-d.agp-seq .activation1,.agp-d.agp-seq .activation2{fill:var(--surface-2,#f3f3f3)!important;stroke:var(--text-muted,#999)!important}
.agp-d.agp-z{display:block;padding:4px 0}
.agp-zt{display:flex;justify-content:flex-end;align-items:center;gap:4px;margin-bottom:6px}
.agp-zt button{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:1px solid var(--border,#ddd);border-radius:8px;background:var(--surface-1,#fff);color:var(--text-secondary,#666);cursor:pointer}
.agp-zt button[aria-pressed="true"]{border-color:var(--border-strong,#bbb);background:var(--surface-2,#f3f3f3);color:var(--text-primary,#222)}
.agp-zt svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.agp-zp{min-width:44px;text-align:center;font-size:13px;color:var(--text-secondary,#666);font-variant-numeric:tabular-nums}
.agp-zv{height:420px;overflow:auto;border:1px solid var(--border,#ddd);border-radius:10px}
.agp-zv.tall{height:720px}
.agp-zv.hand{touch-action:none;cursor:grab}
.agp-zv.hand.drag{cursor:grabbing}
.agp-zc{width:max-content;min-width:100%;box-sizing:border-box;padding:12px;display:flex;justify-content:center}
.agp-zc svg{max-width:none!important;height:auto;user-select:none}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

await document.fonts.ready;
mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  securityLevel: 'loose',
  fontFamily: '"anthropic-sans", sans-serif',
  flowchart: {
    padding: 14, nodeSpacing: 26, rankSpacing: 40, curve: 'basis', htmlLabels: true,
    wrappingWidth: 190, useMaxWidth: true, subGraphTitleMargin: { top: 4, bottom: 14 },
  },
  sequence: {
    mirrorActors: false, showSequenceNumbers: false, wrap: true, width: 130, height: 46,
    actorMargin: 40, boxMargin: 12, boxTextMargin: 6, noteMargin: 12, messageMargin: 44,
    messageFontSize: 14, actorFontSize: 15, noteFontSize: 13, useMaxWidth: true,
  },
  themeVariables: { fontSize: '15px', fontFamily: '"anthropic-sans", sans-serif' },
});

// Zoom mode, switched on per diagram with <script type="text/x-mermaid" data-zoom>.
// Without the marker nothing below runs, so plain diagrams look exactly as before.
// Icons are Tabler outline shapes (MIT), drawn inline so the widget needs no icon font.
const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const icons = {
  hand: icon('<path d="M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5"/><path d="M11 11.5v-2a1.5 1.5 0 1 1 3 0v2.5"/><path d="M14 10.5a1.5 1.5 0 0 1 3 0v1.5"/><path d="M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7a69.74 69.74 0 0 1 -.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47"/>'),
  minus: icon('<path d="M5 12l14 0"/>'),
  plus: icon('<path d="M12 5l0 14"/><path d="M5 12l14 0"/>'),
  reset: icon('<path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/>'),
  taller: icon('<path d="M16 4l4 0l0 4"/><path d="M14 10l6 -6"/><path d="M8 20l-4 0l0 -4"/><path d="M4 20l6 -6"/>'),
  shorter: icon('<path d="M5 9l4 0l0 -4"/><path d="M3 3l6 6"/><path d="M5 15l4 0l0 4"/><path d="M3 21l6 -6"/><path d="M19 9l-4 0l0 -4"/><path d="M15 9l6 -6"/><path d="M19 15l-4 0l0 4"/><path d="M15 15l6 6"/>'),
};
const MIN = 0.5, MAX = 3, STEP = 0.25;

function addZoom(box) {
  const svg = box.querySelector('svg');
  const base = +(svg?.getAttribute('viewBox') || '').trim().split(/[\s,]+/)[2];
  if (!base) return;
  box.classList.add('agp-z');
  box.innerHTML = '';
  const bar = document.createElement('div');
  bar.className = 'agp-zt';
  const btn = (name, label, pressed) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = icons[name];
    b.setAttribute('aria-label', label);
    b.title = label;
    if (pressed !== undefined) b.setAttribute('aria-pressed', String(pressed));
    return b;
  };
  const handB = btn('hand', 'Drag to move (turn off to scroll the chat)', true);
  const minusB = btn('minus', 'Zoom out');
  const pct = document.createElement('span');
  pct.className = 'agp-zp';
  const plusB = btn('plus', 'Zoom in');
  const resetB = btn('reset', 'Reset zoom');
  const tallB = btn('taller', 'Taller viewer', false);
  bar.append(handB, minusB, pct, plusB, resetB, tallB);
  const view = document.createElement('div');
  view.className = 'agp-zv hand';
  const content = document.createElement('div');
  content.className = 'agp-zc';
  content.append(svg);
  view.append(content);
  box.append(bar, view);
  svg.removeAttribute('width');
  svg.removeAttribute('height');

  let scale = 1;
  // Zoom to `next`, keeping the diagram point under (x, y) in place; default is the viewer's centre.
  const setScale = (next, x, y) => {
    next = Math.min(MAX, Math.max(MIN, Math.round(next * 100) / 100));
    const v = view.getBoundingClientRect();
    if (x === undefined) { x = v.left + v.width / 2; y = v.top + v.height / 2; }
    const before = svg.getBoundingClientRect();
    const fx = before.width ? (x - before.left) / before.width : 0.5;
    const fy = before.height ? (y - before.top) / before.height : 0.5;
    scale = next;
    svg.setAttribute('width', String(base * scale));
    const after = svg.getBoundingClientRect();
    view.scrollLeft += after.left + fx * after.width - x;
    view.scrollTop += after.top + fy * after.height - y;
    pct.textContent = `${Math.round(scale * 100)}%`;
    minusB.disabled = scale <= MIN;
    plusB.disabled = scale >= MAX;
  };
  setScale(1);
  view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
  view.scrollTop = 0;

  minusB.onclick = () => setScale(scale - STEP);
  plusB.onclick = () => setScale(scale + STEP);
  resetB.onclick = () => { setScale(1); view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2; view.scrollTop = 0; };
  handB.onclick = () => {
    const on = view.classList.toggle('hand');
    handB.setAttribute('aria-pressed', String(on));
  };
  tallB.onclick = () => {
    const tall = view.classList.toggle('tall');
    tallB.setAttribute('aria-pressed', String(tall));
    tallB.innerHTML = tall ? icons.shorter : icons.taller;
    tallB.setAttribute('aria-label', tall ? 'Shorter viewer' : 'Taller viewer');
    tallB.title = tallB.getAttribute('aria-label');
  };

  // Desktop: ctrl (or cmd) + wheel zooms around the pointer; a plain wheel still scrolls.
  view.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    setScale(scale * Math.exp(-e.deltaY * 0.0025), e.clientX, e.clientY);
  }, { passive: false });

  // Hand tool: one finger or the mouse drags, two fingers pinch. Off: the page scrolls as usual.
  const pts = new Map();
  let pinch = null;
  const mid = () => {
    const [a, b] = [...pts.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
  };
  view.addEventListener('pointerdown', (e) => {
    if (!view.classList.contains('hand') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    view.setPointerCapture(e.pointerId);
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) { const m = mid(); pinch = { d: m.d, s: scale }; }
    view.classList.add('drag');
  });
  view.addEventListener('pointermove', (e) => {
    const p = pts.get(e.pointerId);
    if (!p) return;
    e.preventDefault();
    if (pts.size === 1) {
      view.scrollLeft -= e.clientX - p.x;
      view.scrollTop -= e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
    } else if (pts.size === 2 && pinch) {
      const before = mid();
      p.x = e.clientX; p.y = e.clientY;
      const now = mid();
      view.scrollLeft -= now.x - before.x;
      view.scrollTop -= now.y - before.y;
      setScale(pinch.s * (now.d / pinch.d), now.x, now.y);
    }
  });
  const up = (e) => {
    if (!pts.delete(e.pointerId)) return;
    if (pts.size < 2) pinch = null;
    if (!pts.size) view.classList.remove('drag');
  };
  view.addEventListener('pointerup', up);
  view.addEventListener('pointercancel', up);
}

const blocks = [...document.querySelectorAll('script[type="text/x-mermaid"]')];
for (const [i, el] of blocks.entries()) {
  let src = el.textContent.trim();
  // Short form, so the model writes fewer tokens: no header line means flowchart TD,
  // and a box label "Title|note" means a bold title with a note under it.
  if (!/^\s*(flowchart|graph|sequenceDiagram|stateDiagram|classDiagram|erDiagram|%%|---)/.test(src)) src = 'flowchart TD\n' + src;
  if (/^\s*(flowchart|graph)\b/.test(src)) {
    src = src.split('\n').map((line) => /^\s*subgraph\b/.test(line) ? line : line.replace(
      /([[({])"([^"<|]+)(?:\|([^"<]*))?"(?=[\])}])/g,
      (_, open, title, note) => `${open}"<b>${title}</b>${note ? `<i>${note}</i>` : ''}"`,
    )).join('\n');
  }
  // Mobile first: side-by-side flows shrink text to unreadable on a phone, so stack them top-down.
  src = src.replace(/^(\s*(?:flowchart|graph))\s+(?:LR|RL)\b/, '$1 TD');
  // Put the note on its own line, so Mermaid measures the box at its real height.
  src = src.replace(/<\/b>\s*<i>/g, '</b><br/><i>');
  if (src.includes(':::now') && !/classDef\s+now/.test(src)) src += '\n  classDef now stroke-width:2px;';
  const zoom = el.hasAttribute('data-zoom');
  const box = document.createElement('div');
  box.className = 'agp-d';
  el.replaceWith(box);
  try {
    const { svg } = await mermaid.render(`agp-d-${i}`, src);
    box.innerHTML = svg;
    // Each box gets its own colour, cycling through the ramps.
    box.querySelectorAll('g.node').forEach((n, k) => n.classList.add(`agp-c${k % ramps.length}`));
    // Move group titles to the top-left corner, out of the way of arrows entering from above.
    box.querySelectorAll('g.cluster').forEach((c) => {
      const r = c.querySelector('rect');
      const l = c.querySelector('.cluster-label');
      if (!r || !l) return;
      l.setAttribute('transform', `translate(${+r.getAttribute('x') + 10}, ${+r.getAttribute('y') + 4})`);
    });
    // Sequence diagrams: give each person or system its own colour, top and bottom alike.
    const seq = box.querySelector('svg[aria-roledescription="sequence"]');
    if (seq) {
      box.classList.add('agp-seq');
      const names = [];
      seq.querySelectorAll('rect.actor, g.actor-man').forEach((el) => {
        const name = el.getAttribute('name') || el.parentNode.getAttribute('name') || '';
        if (!names.includes(name)) names.push(name);
        const g = el.tagName === 'rect' ? el.parentNode : el;
        g.classList.add(`agp-c${names.indexOf(name) % ramps.length}`);
      });
    }
    if (zoom) addZoom(box);
  } catch (e) {
    box.textContent = 'Diagram could not be drawn: ' + (e?.message ?? e);
  }
}
