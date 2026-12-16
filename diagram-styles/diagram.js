import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.esm.min.mjs';

const css = `
.agp-d{padding:8px 0}
.agp-d{display:flex;justify-content:center}
.agp-d svg{max-width:min(100%,420px)!important;height:auto}
.agp-d .nodeLabel{max-width:200px;white-space:normal!important;overflow-wrap:anywhere}
.agp-d .node rect,.agp-d .node polygon,.agp-d .node path,.agp-d .node circle{fill:var(--surface-2,#fff)!important;stroke:var(--border-strong,#bbb)!important;stroke-width:1px!important}
.agp-d .node.now rect,.agp-d .node.now polygon,.agp-d .node.now path{fill:var(--bg-accent,#E1F5EE)!important;stroke:var(--border-accent,#0F6E56)!important;stroke-width:1.5px!important}
.agp-d .nodeLabel,.agp-d .nodeLabel p,.agp-d .nodeLabel b{color:var(--text-primary,#222)!important;font-size:15px;line-height:1.45}
.agp-d .nodeLabel b{font-weight:500}
.agp-d .nodeLabel i{display:block;font-style:normal;font-size:13px;color:var(--text-secondary,#666)!important;margin-top:2px}
.agp-d .node.now .nodeLabel,.agp-d .node.now .nodeLabel b,.agp-d .node.now .nodeLabel i{color:var(--text-accent,#085041)!important}
.agp-d .edgeLabel,.agp-d .edgeLabel p{color:var(--text-secondary,#666)!important;background:var(--surface-1,transparent)!important;font-size:13px}
.agp-d .flowchart-link{stroke:var(--text-muted,#999)!important;stroke-width:1.5px!important}
.agp-d marker path{fill:var(--text-muted,#999)!important;stroke:var(--text-muted,#999)!important}
.agp-d .cluster rect{fill:var(--surface-1,#fafafa)!important;stroke:var(--border,#ddd)!important}
.agp-d .cluster-label,.agp-d .cluster-label p{color:var(--text-secondary,#666)!important}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

await document.fonts.ready;
mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  securityLevel: 'loose',
  fontFamily: '"anthropic-sans", sans-serif',
  flowchart: { padding: 14, nodeSpacing: 22, rankSpacing: 28, curve: 'basis', htmlLabels: true, wrappingWidth: 190, useMaxWidth: true },
  themeVariables: { fontSize: '15px', fontFamily: '"anthropic-sans", sans-serif' },
});

const blocks = [...document.querySelectorAll('script[type="text/x-mermaid"]')];
for (const [i, el] of blocks.entries()) {
  let src = el.textContent.trim();
  // Mobile first: side-by-side flows shrink text to unreadable on a phone, so stack them top-down.
  src = src.replace(/^(\s*(?:flowchart|graph))\s+(?:LR|RL)\b/, '$1 TD');
  if (src.includes(':::now') && !/classDef\s+now/.test(src)) src += '\n  classDef now fill:#E1F5EE;';
  const box = document.createElement('div');
  box.className = 'agp-d';
  el.replaceWith(box);
  try {
    const { svg } = await mermaid.render(`agp-d-${i}`, src);
    box.innerHTML = svg;
  } catch (e) {
    box.textContent = 'Diagram could not be drawn: ' + (e?.message ?? e);
  }
}
