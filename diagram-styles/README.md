# diagram-styles

One ES module that loads Mermaid, adds a clean style built on the host's CSS variables
(readable in light and dark mode) and draws every `<script type="text/x-mermaid">` block.

## Use in a widget

```html
<script type="text/x-mermaid">flowchart TD
  A["<b>1. Code repo</b><i>Plain words note</i>"]:::now --> B["<b>2. Next</b><i>Note</i>"]
</script>
<script type="module" src="https://cdn.jsdelivr.net/gh/adheepgeorgepaul/agp-public-assets@498c447/diagram-styles/diagram.js"></script>
```

- `<b>` is the box title, `<i>` the plain-words note under it.
- `:::now` marks the box to start from (accent colour). `classDef now` is added for you.
- Up to two diagrams per widget; each block is drawn in its place.
- Mobile first: `LR` and `RL` flows are drawn top-down, boxes wrap at about 200 px and the
  whole diagram stays under 420 px wide, so text keeps its size on a phone.

Change the style by editing `diagram.js`, then point skills at the new commit. A commit link never
changes, so old diagrams keep their look; `@main` would pick up changes but jsDelivr caches it for
hours.
