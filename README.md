# agp-public-assets

Public files that AI skills load at run time (styles, small scripts), one folder per skill.

**Rule: everything here is public.** Only files anyone may see: no prompts, notes, personal
details, keys or private repo content.

| Folder | Used by | What |
| --- | --- | --- |
| [diagram-styles/](diagram-styles/) | `agp:show-diagram` | Renders Mermaid with a clean, theme-aware style |

Load files through jsDelivr, pinned to a commit, for example:
`https://cdn.jsdelivr.net/gh/adheepgeorgepaul/agp-public-assets@498c447/diagram-styles/diagram.js`
