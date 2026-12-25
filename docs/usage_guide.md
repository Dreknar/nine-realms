# Usage guide

## Roles before scales

Use a [semantic role](semantic_roles.md) such as `success_border` whenever one fits. Roles change with the theme.
Scale steps such as `yggdrasil_600` stay the same in both themes, so use them directly only when you handle both themes yourself.

## Themes

Set `data-theme` to `dark` or `light` on the root element. To follow the system setting:

```html
<script>
  const light_query = matchMedia("(prefers-color-scheme: light)");
  const apply_theme = () => {
    document.documentElement.dataset.theme = light_query.matches ? "light" : "dark";
  };
  apply_theme();
  light_query.addEventListener("change", apply_theme);
</script>
```

## Building a block

A block needs three tones: frame, fill and text. The ready-made intents are `primary`, `neutral`, `info`, `success`, `warning` and `danger`.

| Part | Role | Dark step | Light step |
|---|---|---|---|
| Frame | `success_border` | `600` | `600` |
| Fill | `success_fill` | `950` | `100` |
| Text | `success_text` | `300` | `800` |

The same steps work for every scale, for example a `warp` block:

```css
.RitualBlock {
  border: 1px solid var(--warp_600);
  background: var(--warp_950);
  color: var(--warp_300);
}

[data-theme="light"] .RitualBlock {
  background: var(--warp_100);
  color: var(--warp_800);
}
```

## Buttons

Use `primary_solid` with `primary_on_solid` text, and `primary_solid_hover` on hover. Every intent has the same three roles.
Draw focus as a solid 2px outline in `focus_ring`.

## JSON

[`nine_realms_palette.json`](../dist/nine_realms_palette.json) holds plain hex values:

```python
import json

with open("dist/nine_realms_palette.json", encoding="utf-8") as palette_file:
    palette = json.load(palette_file)

keyword_color = palette["themes"]["dark"]["syntax_keyword"]
main_blue = palette["scales"]["fjord_600"]
```

[`nine_realms_tokens.json`](../dist/nine_realms_tokens.json) keeps the links between roles and scale steps, with a usage note for each token.

## Terminal

Map the sixteen `ansi_*` roles to your terminal's color slots. Use `background` and `text` for the default colors.
In the dark theme `ansi_black` is meant as a background, not as text.
