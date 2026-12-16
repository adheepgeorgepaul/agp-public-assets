# agp-public-assets

Public files that AI skills load at run time (styles, small scripts), one folder per skill.

**Rule: everything here is public.** Only files anyone may see: no prompts, notes, personal
details, keys or private repo content.

| Folder | Used by | What |
| --- | --- | --- |
| [diagram-styles/](diagram-styles/) | `agp:show-diagram` | Renders Mermaid with a clean, theme-aware style |

Load files through jsDelivr, pinned to a tag, for example:
`https://cdn.jsdelivr.net/gh/adheepgeorgepaul/agp-public-assets@v1/diagram-styles/diagram.js`
