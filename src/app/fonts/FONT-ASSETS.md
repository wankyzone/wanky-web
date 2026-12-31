# Local font assets

These font files are self-hosted so application builds do not depend on an
external font service. The source files and license notices are copied
unchanged from the official upstream repositories at the pinned commits below.

## Space Grotesk

- Upstream: [floriankarsten/space-grotesk](https://github.com/floriankarsten/space-grotesk)
- Pinned source commit: `03507d024a01282884232081fc6011c09ff4e849`
- Font version: `2.0` (font metadata); no upstream release tag was used.
- Source file: `fonts/woff2/SpaceGrotesk[wght].woff2`
- Local file: `SpaceGrotesk-Variable.woff2`
- License: SIL Open Font License 1.1, preserved in `OFL-Space-Grotesk.txt`

## IBM Plex Mono

- Upstream: [IBM/plex](https://github.com/IBM/plex)
- Pinned source commit: `63f350c122ddcf6d36be39d1a363bb623e45533a`
- Package version: `@ibm/plex-mono` `2.5.0`; font file version `2.327`.
- Source files: `packages/plex-mono/fonts/complete/woff2/IBMPlexMono-Regular.woff2` and `IBMPlexMono-Medium.woff2`
- License: SIL Open Font License 1.1, preserved in `OFL-IBM-Plex-Mono.txt`

## SHA-256 checksums

| Local file | SHA-256 |
| --- | --- |
| `SpaceGrotesk-Variable.woff2` | `8e085aa438094f11487a836652edd5c054fa6a96f63fc7c282105ee3a4b08c07` |
| `IBMPlexMono-Regular.woff2` | `ba204497f16b6d334cee9d1e963a831b73e3a56e1d6300a8489d18df7214b350` |
| `IBMPlexMono-Medium.woff2` | `33faf307fa6031fb4062276d7320a6d632de890cbb347576fd80cfa01077bc25` |
| `OFL-Space-Grotesk.txt` | `564ce565c371c5e5bbf286006565a7c9aa55a9f56e7ca58d56e05d649dd61a72` |
| `OFL-IBM-Plex-Mono.txt` | `91c25c350d3cac39da2736d74f7ba37ef648f5237a4e330a240615bc8d8c4360` |

## Typography tokens

The root `@theme inline` maps Tailwind's `font-sans` utility to Space Grotesk
and `font-mono` to IBM Plex Mono. Tailwind's shared default type scale remains
the size, weight, line-height, and letter-spacing token system; existing
responsive utilities continue to control those values across public and
Founder interfaces. Use `tabular-nums` with numeric data where aligned figures
improve scanning.
