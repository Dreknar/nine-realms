# Accessibility

`scripts/build_palette.py` checks 334 color pairs with the WCAG 2 contrast formula and writes nothing if one fails.

| Pair | Minimum |
|---|---|
| Default `text` on surfaces and highlights | 7:1 |
| Other text, links and syntax colors on the grounds named in their usage note | 4.5:1 |
| Block frames, control borders, focus ring and chart series | 3:1 |

## Long sessions

In the dark theme, `text` is `iron_100` instead of pure white. This lowers its contrast on black from 21:1 to 14:1, which is easier on the eyes and still far above the 7:1 minimum.

## Deliberate exceptions

- `text_disabled` is for disabled labels only.
- `border_subtle` is decorative and must not be the only cue.
- `ansi_bright_white` in the light theme is checked at 3:1, and `ansi_black` is not checked.

## Color vision

- `success` and `danger` look alike with red-green color blindness. Always add a word or an icon.
- Chart colors were chosen to stay apart in simulated deuteranopia and protanopia. Still label series directly.
- Underline `syntax_invalid`, since color alone may not be noticed.
