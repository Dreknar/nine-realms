# Contributing

Colors are defined once, in [`scripts/build_palette.py`](scripts/build_palette.py). Do not edit `dist/`, `presentation/palette.css`, `presentation/palette_data.js`, `docs/color_scales.md` or `docs/semantic_roles.md` by hand.

1. Change `SCALES`, `LIGHTNESS`, `CHROMA_CURVE` or a role table in the script.
2. Run `python3 scripts/build_palette.py`. It needs Python 3.8 or newer and no packages. Fix any contrast pair it reports.
3. Run `python3 scripts/build_logo.py` to recolor the logo.
4. Refresh the pictures with `pip install playwright` and `python3 scripts/render_images.py`. This needs Google Chrome.
5. Add a line to [CHANGELOG.md](CHANGELOG.md).

## Style

- Muted colors only: nothing neon, nothing pastel.
- Classes in `PascalCase`, functions, variables and tokens in `snake_case`, constants in `UPPER_CASE`.
- Directories in `kebab-case`, files in `snake_case`. Standard repository files keep their usual names.
