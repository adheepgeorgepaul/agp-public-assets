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

- Short form: `A["Title|note"]` is the same as `<b>Title</b><i>note</i>`, and a block with no
  `flowchart` line is drawn as `flowchart TD`. The long form still works.
- `<b>` is the box title, `<i>` the plain-words note under it.
- Each box gets its own colour from six soft ramps (light and dark mode). `:::now` gives the box to
  start from a thicker border; `classDef now` is added for you.
- Group titles sit in the top-left corner and arrow labels get a solid background, so arrows
  don't run through text.
- Up to two diagrams per widget; each block is drawn in its place.
- Mobile first: `LR` and `RL` flows are drawn top-down, boxes wrap at about 200 px and the
  diagram keeps its natural width, so text keeps its size on a phone.

## Sequence diagrams

Start the block with `sequenceDiagram`. Each person or system gets its own colour ramp, message
text uses the host's main text colour, `alt`/`loop` boxes get a solid label tab and readable
conditions, and the names are drawn once at the top (no mirrored row at the bottom), so the
diagram stays short on a phone.

## Zoom mode

Add `data-zoom` to a block to draw it in a zoomable viewer:
`<script type="text/x-mermaid" data-zoom>`. Without it the diagram looks exactly as above.

- A bordered box, 420 px tall (720 px with the taller toggle), that scrolls inside itself.
- Top-right toolbar: hand tool (on by default), zoom out, percent, zoom in, reset, taller viewer.
- Hand tool on: drag with a finger or the mouse to move, pinch with two fingers to zoom. Off: the
  box scrolls normally, so the chat can scroll past it.
- Ctrl (or Cmd) + wheel zooms around the pointer on desktop. Zoom runs from 50 to 300 percent.
- Colours come from the host's CSS variables; icons are inline Tabler outline shapes, so no icon
  font is needed. No fixed positioning or fullscreen, which the widget frame forbids.

Change the style by editing `diagram.js`, then point skills at the new commit. A commit link never
changes, so old diagrams keep their look; `@main` would pick up changes but jsDelivr caches it for
hours.
