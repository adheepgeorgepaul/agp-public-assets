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
  themeVariables: { fontSize: '15px', fontFamily: '"anthropic-sans", sans-serif' },
});

const blocks = [...document.querySelectorAll('script[type="text/x-mermaid"]')];
for (const [i, el] of blocks.entries()) {
  let src = el.textContent.trim();
  // Mobile first: side-by-side flows shrink text to unreadable on a phone, so stack them top-down.
  src = src.replace(/^(\s*(?:flowchart|graph))\s+(?:LR|RL)\b/, '$1 TD');
  // Put the note on its own line, so Mermaid measures the box at its real height.
  src = src.replace(/<\/b>\s*<i>/g, '</b><br/><i>');
  if (src.includes(':::now') && !/classDef\s+now/.test(src)) src += '\n  classDef now stroke-width:2px;';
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
  } catch (e) {
    box.textContent = 'Diagram could not be drawn: ' + (e?.message ?? e);
  }
}
