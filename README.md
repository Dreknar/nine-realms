<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/cover_light.png">
  <img src="images/cover_dark.png" alt="Nine Realms: the name in Maple Mono beside a round shield with nine colored fields" width="960">
</picture>

<h1><img src="images/logo.svg" alt="" width="72" align="center"> Nine Realms</h1>

A GrimDark color palette with a dark and a light theme, inspired by Norse mythology and the Warhammer 40,000 universe.
Deep blue leads, backed by cold iron, tarnished gold and dried blood. Nothing is neon and nothing is pastel.

The name comes from the nine worlds of Norse mythology, joined by the ash tree Yggdrasil. The logo is a round shield with nine fields, one for each world.

- **Two themes** built from the same colors: soft white on near-black navy, and black on white.
- **20 scales with 12 steps** each, plus pure black and white.
- **101 semantic roles** for interfaces, code, diffs, terminals and charts.
- **Checked contrast:** 380 color pairs are tested on every build. See [accessibility](docs/accessibility.md).
- **Plain files:** CSS custom properties and JSON, no dependencies.

The pictures below follow your GitHub theme. The [gallery](docs/gallery.md) shows both themes together. For an interactive tour, download the repository and open `presentation/index.html` in a browser.

## Quick start

Copy [`dist/nine_realms_tokens.css`](dist/nine_realms_tokens.css) into your project and pick a theme on the root element:

```html
<html data-theme="dark">
  <link rel="stylesheet" href="nine_realms_tokens.css">
```

Then use the roles:

```css
body {
  background: var(--background);
  color: var(--text);
}

.StatusBlock {
  border: 1px solid var(--success_border);
  background: var(--success_fill);
  color: var(--success_text);
}
```

Without `data-theme`, the dark theme applies. The [usage guide](docs/usage_guide.md) covers JSON, system theme detection and building your own blocks.

## The palette

### Color scales

Twenty scales, twelve steps each. `fjord` is the main blue.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/color_scales_light.png">
  <img src="images/color_scales_dark.png" alt="Color scales in the Nine Realms palette" width="960">
</picture>

| Scale | Color | Inspiration |
|---|---|---|
| `fjord` | Blue, the main color | Deep water under a winter sky |
| `niflheim` | Slate blue | Mist over the frozen realm; grounds of the dark theme |
| `rune` | Ice blue | Carved rune light, frost |
| `kraken` | Indigo | The deep sea |
| `seidr` | Blue violet | Threads of old witchcraft |
| `warp` | Violet | Unnatural storm light |
| `heather` | Plum | Heather on a dark moor |
| `thistle` | Wine rose | Faded heraldic cloth |
| `blood` | Red | Dried blood, wax seals |
| `rust` | Orange | Corroded armour |
| `amber` | Amber | Fossil resin in hearth light |
| `brass` | Gold | Tarnished trim |
| `mead` | Honey yellow | Mead in a drinking horn |
| `plague` | Olive | Rot, moss, field uniforms |
| `lichen` | Moss green | Lichen on standing stones |
| `yggdrasil` | Green | The world tree |
| `verdigris` | Teal | Oxidised copper |
| `oak` | Brown | Weathered longship planks |
| `bone` | Warm grey | Bone and old parchment |
| `iron` | Cool grey | Forged iron and ash |

All hex values are in [color scales](docs/color_scales.md).

### Block recipe

Frame, fill and text for any scale.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/scale_recipe_light.png">
  <img src="images/scale_recipe_dark.png" alt="Block recipe in the Nine Realms palette" width="960">
</picture>

## Interface

### Status blocks

`*_border`, `*_fill` and `*_text` for each state.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/status_block_light.png">
  <img src="images/status_block_dark.png" alt="Status blocks in the Nine Realms palette" width="960">
</picture>

### Buttons

Solid buttons use `*_solid` with `*_on_solid`. Outlined ones use the block recipe.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/button_set_light.png">
  <img src="images/button_set_dark.png" alt="Buttons in the Nine Realms palette" width="960">
</picture>

### Interface panel

Surfaces, selection, borders, inputs and tables.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/interface_panel_light.png">
  <img src="images/interface_panel_dark.png" alt="Interface panel in the Nine Realms palette" width="960">
</picture>

### Charts

Six series, always in the order `chart_1` to `chart_6`. Sample values.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/chart_series_light.png">
  <img src="images/chart_series_dark.png" alt="Charts in the Nine Realms palette" width="960">
</picture>

## Code and terminal

### Code

Python and HTML colored with the `syntax_*` roles.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/code_sample_light.png">
  <img src="images/code_sample_dark.png" alt="Code in the Nine Realms palette" width="960">
</picture>

### Diff

Added, removed and modified lines with the `diff_*` roles.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/diff_view_light.png">
  <img src="images/diff_view_dark.png" alt="Diff in the Nine Realms palette" width="960">
</picture>

### Terminal

The sixteen `ansi_*` colors. Normal colors above, bright ones below.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="images/terminal_sample_light.png">
  <img src="images/terminal_sample_dark.png" alt="Terminal in the Nine Realms palette" width="960">
</picture>

## Files

| Path | Contents |
|---|---|
| [`dist/nine_realms_tokens.css`](dist/nine_realms_tokens.css) | CSS custom properties for both themes |
| [`dist/nine_realms_palette.json`](dist/nine_realms_palette.json) | Plain hex values, resolved for each theme |
| [`dist/nine_realms_tokens.json`](dist/nine_realms_tokens.json) | Tokens with aliases and usage notes |
| [`images/logo.svg`](images/logo.svg), [`logo.png`](images/logo.png) | Logo in a rounded square |
| [`images/logo_round.svg`](images/logo_round.svg), [`logo_round.png`](images/logo_round.png) | Shield only, on a transparent background |
| [`docs/`](docs) | Scales, roles, usage guide, accessibility and gallery |
| [`previews/`](previews) | HTML pages behind the pictures |
| [`presentation/`](presentation) | Interactive HTML presentation, works offline |
| [`scripts/`](scripts) | Palette and logo generators, picture renderer |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Changes are listed in the [changelog](CHANGELOG.md).

## License

[MIT](LICENSE). The previews and the presentation use [Maple Mono](https://github.com/subframe7536/maple-font), bundled under the [SIL Open Font License](previews/fonts/maple_mono_license.txt). The presentation uses [Lucide](https://lucide.dev) icons under the [ISC License](presentation/lucide_license.txt).

Nine Realms is an unofficial fan project, not affiliated with or endorsed by Games Workshop. Warhammer 40,000 is a trademark of Games Workshop Limited. This repository contains no Games Workshop artwork, logos or text.
