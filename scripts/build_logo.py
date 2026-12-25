"""Build the Nine Realms logo from palette colors.

Writes images/logo.svg (rounded square) and images/logo_round.svg (shield only).
Usage: python3 scripts/build_logo.py
"""
import math

from build_palette import PRIMITIVES, ROOT

CENTER = 256
CORNER_RADIUS = 7
FIELD_GAP = 11
INNER_RADIUS = 72
OUTER_RADIUS = 170
RIM_RADIUS = 188
# Nine fields, one per realm, clockwise from the top.
FIELD_TOKENS = (
    "brass_400", "fjord_500", "blood_500", "rune_400", "rust_500",
    "warp_500", "plague_400", "bone_300", "yggdrasil_500",
)
FIELD_ANGLE = 2 * math.pi / len(FIELD_TOKENS)


def point(radius, angle):
    return f"{CENTER + radius * math.sin(angle):.1f} {CENTER - radius * math.cos(angle):.1f}"


def field_path(index):
    """Return a shield field, inset so that a round stroke softens its corners."""
    start = (index - 0.5) * FIELD_ANGLE
    end = start + FIELD_ANGLE
    inner, outer = INNER_RADIUS + CORNER_RADIUS, OUTER_RADIUS - CORNER_RADIUS
    margin = FIELD_GAP / 2 + CORNER_RADIUS
    inner_shift, outer_shift = math.asin(margin / inner), math.asin(margin / outer)
    return (
        f"M{point(inner, start + inner_shift)}L{point(outer, start + outer_shift)}"
        f"A{outer} {outer} 0 0 1 {point(outer, end - outer_shift)}L{point(inner, end - inner_shift)}"
        f"A{inner} {inner} 0 0 0 {point(inner, start + inner_shift)}Z"
    )


def build_shield():
    color = PRIMITIVES
    lines = [
        f'<circle cx="{CENTER}" cy="{CENTER}" r="{RIM_RADIUS}" fill="{color["fjord_950"]}" '
        f'stroke="{color["iron_400"]}" stroke-width="24"/>',
        f'<g stroke-width="{2 * CORNER_RADIUS}" stroke-linejoin="round">',
    ]
    for index, token in enumerate(FIELD_TOKENS):
        lines.append(f'<path fill="{color[token]}" stroke="{color[token]}" d="{field_path(index)}"/>')
    lines.append(f'</g>\n<g fill="{color["iron_100"]}">')
    for index in range(len(FIELD_TOKENS)):
        x, y = point(RIM_RADIUS, (index + 0.5) * FIELD_ANGLE).split()
        lines.append(f'<circle cx="{x}" cy="{y}" r="6"/>')
    lines += [
        "</g>",
        f'<circle cx="{CENTER}" cy="{CENTER}" r="52" fill="{color["iron_200"]}"/>',
        f'<circle cx="{CENTER}" cy="{CENTER}" r="20" fill="{color["iron_500"]}"/>',
    ]
    return "\n".join(lines)


def build_svg(view_box, body):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view_box}" role="img" aria-labelledby="logo_title">\n'
        '<title id="logo_title">Nine Realms: a round shield with nine fields</title>\n'
        f"{body}\n</svg>\n"
    )


def main():
    plate = (
        f'<rect x="4" y="4" width="504" height="504" rx="120" fill="{PRIMITIVES["fjord_950"]}" '
        f'stroke="{PRIMITIVES["iron_800"]}" stroke-width="8"/>'
    )
    outputs = {
        "logo.svg": build_svg("0 0 512 512", f"{plate}\n{build_shield()}"),
        "logo_round.svg": build_svg("52 52 408 408", build_shield()),
    }
    image_directory = ROOT / "images"
    image_directory.mkdir(exist_ok=True)
    for name, content in outputs.items():
        (image_directory / name).write_text(content, encoding="utf-8")
        print("wrote", f"images/{name}")


if __name__ == "__main__":
    main()
