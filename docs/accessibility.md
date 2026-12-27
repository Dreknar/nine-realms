# Accessibility

`scripts/build_palette.py` checks 380 color pairs with the WCAG 2 contrast formula and writes nothing if one fails.

| Pair | Minimum |
|---|---|
| Default `text` on surfaces and highlights | 7:1 |
| Other text, links and syntax colors on the grounds named in their usage note | 4.5:1 |
| Block frames, control borders, focus ring and chart series | 3:1 |

## Long sessions

The dark theme never uses pure black as a ground. `background` is `niflheim_975` (#0d141d), a near-black navy, and `text` is `iron_100` instead of pure white. Together they give about 14:1 instead of the harsh 21:1 of white on black, still far above the 7:1 minimum.

Colored text sits on steps `300` and `400`, which are light and only moderately saturated. `black` is meant for text in the light theme.

## Deliberate exceptions

- `text_disabled` is for disabled labels only.
- `border_subtle` is decorative and must not be the only cue.
- `ansi_black` is not checked.

## Color vision

- `success` and `danger` look alike with red-green color blindness. Always add a word or an icon.
- Chart colors were chosen to stay apart in simulated deuteranopia and protanopia. Still label series directly.
- Underline `syntax_invalid`, since color alone may not be noticed.
