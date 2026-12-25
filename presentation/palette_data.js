const PALETTE = {
 "steps": [
  50,
  100,
  200,
  300,
  400,
  500,
  600,
  700,
  800,
  900,
  950
 ],
 "scales": {
  "fjord": {
   "usage": "Main blue. Cold deep water under a winter sky"
  },
  "rune": {
   "usage": "Ice blue. Carved rune light, frost"
  },
  "kraken": {
   "usage": "Indigo. The deep sea below the fjord"
  },
  "iron": {
   "usage": "Cool neutral. Forged iron and ash"
  },
  "bone": {
   "usage": "Warm neutral. Bone, vellum and old parchment"
  },
  "verdigris": {
   "usage": "Teal. Oxidised copper and bronze"
  },
  "yggdrasil": {
   "usage": "Green. Dark needles of the world tree"
  },
  "plague": {
   "usage": "Olive. Rot, moss and field uniforms"
  },
  "brass": {
   "usage": "Gold. Tarnished brass trim"
  },
  "rust": {
   "usage": "Orange. Corroded armour plate"
  },
  "blood": {
   "usage": "Red. Dried blood and wax seals"
  },
  "thistle": {
   "usage": "Wine rose. Faded heraldic cloth"
  },
  "warp": {
   "usage": "Violet. Unnatural storm light"
  }
 },
 "colors": {
  "black": "#000000",
  "white": "#ffffff",
  "fjord_50": "#eaeff5",
  "fjord_100": "#cdd7e3",
  "fjord_200": "#b8c9dd",
  "fjord_300": "#9db9d9",
  "fjord_400": "#7da7d6",
  "fjord_500": "#5d8ec4",
  "fjord_600": "#39699d",
  "fjord_700": "#25507e",
  "fjord_800": "#193b5f",
  "fjord_900": "#0f263f",
  "fjord_950": "#041324",
  "rune_50": "#eaf0f2",
  "rune_100": "#ccd8dc",
  "rune_200": "#b7cbd3",
  "rune_300": "#9bbcc8",
  "rune_400": "#7aacbe",
  "rune_500": "#5894a9",
  "rune_600": "#327083",
  "rune_700": "#1e5668",
  "rune_800": "#123f4d",
  "rune_900": "#0b2933",
  "rune_950": "#03161c",
  "kraken_50": "#edeef5",
  "kraken_100": "#d2d5e2",
  "kraken_200": "#c1c6dc",
  "kraken_300": "#adb4d7",
  "kraken_400": "#969fd3",
  "kraken_500": "#7c86c1",
  "kraken_600": "#59629a",
  "kraken_700": "#424a7b",
  "kraken_800": "#30355c",
  "kraken_900": "#1f233d",
  "kraken_950": "#0e1123",
  "iron_50": "#eeeeef",
  "iron_100": "#d4d6d8",
  "iron_200": "#c5c8cb",
  "iron_300": "#b2b6bb",
  "iron_400": "#9da4ab",
  "iron_500": "#848c94",
  "iron_600": "#606870",
  "iron_700": "#494f56",
  "iron_800": "#353a3f",
  "iron_900": "#22262a",
  "iron_950": "#101316",
  "bone_50": "#efeeec",
  "bone_100": "#d8d5d1",
  "bone_200": "#cbc7bf",
  "bone_300": "#bcb5a8",
  "bone_400": "#aca28f",
  "bone_500": "#948974",
  "bone_600": "#706551",
  "bone_700": "#574d3b",
  "bone_800": "#40382a",
  "bone_900": "#2a251b",
  "bone_950": "#16120b",
  "verdigris_50": "#eaf0ef",
  "verdigris_100": "#cdd9d7",
  "verdigris_200": "#b9ccc9",
  "verdigris_300": "#9ebdb8",
  "verdigris_400": "#7eaea7",
  "verdigris_500": "#5e978f",
  "verdigris_600": "#39726b",
  "verdigris_700": "#245952",
  "verdigris_800": "#18413c",
  "verdigris_900": "#0f2b27",
  "verdigris_950": "#041614",
  "yggdrasil_50": "#ebf0ec",
  "yggdrasil_100": "#cfd9d0",
  "yggdrasil_200": "#bccdbe",
  "yggdrasil_300": "#a2bea7",
  "yggdrasil_400": "#85af8d",
  "yggdrasil_500": "#679971",
  "yggdrasil_600": "#43744e",
  "yggdrasil_700": "#2e5a38",
  "yggdrasil_800": "#204228",
  "yggdrasil_900": "#142b19",
  "yggdrasil_950": "#07170a",
  "plague_50": "#eeefe9",
  "plague_100": "#d5d7cc",
  "plague_200": "#c6cab6",
  "plague_300": "#b4ba9a",
  "plague_400": "#a0a978",
  "plague_500": "#889157",
  "plague_600": "#646c34",
  "plague_700": "#4c5320",
  "plague_800": "#383d15",
  "plague_900": "#24280c",
  "plague_950": "#121403",
  "brass_50": "#f2eee8",
  "brass_100": "#dcd5c9",
  "brass_200": "#d2c6b1",
  "brass_300": "#c6b391",
  "brass_400": "#bb9f6a",
  "brass_500": "#a68545",
  "brass_600": "#81611e",
  "brass_700": "#654906",
  "brass_800": "#4b3502",
  "brass_900": "#322202",
  "brass_950": "#1b1100",
  "rust_50": "#f4ede9",
  "rust_100": "#e1d2ca",
  "rust_200": "#dbc2b4",
  "rust_300": "#d4ac96",
  "rust_400": "#ce9473",
  "rust_500": "#bb7851",
  "rust_600": "#94542d",
  "rust_700": "#753d1a",
  "rust_800": "#582c10",
  "rust_900": "#3a1c09",
  "rust_950": "#210c02",
  "blood_50": "#f7ebea",
  "blood_100": "#e6d0cd",
  "blood_200": "#e3bdb9",
  "blood_300": "#e0a59f",
  "blood_400": "#de8881",
  "blood_500": "#cd6962",
  "blood_600": "#a34440",
  "blood_700": "#832e2c",
  "blood_800": "#621f1e",
  "blood_900": "#421412",
  "blood_950": "#260706",
  "thistle_50": "#f4ecef",
  "thistle_100": "#e0d1d6",
  "thistle_200": "#d8c0c8",
  "thistle_300": "#d0a9b8",
  "thistle_400": "#c990a6",
  "thistle_500": "#b5748e",
  "thistle_600": "#8e506a",
  "thistle_700": "#703a51",
  "thistle_800": "#54293c",
  "thistle_900": "#381a27",
  "thistle_950": "#1f0b14",
  "warp_50": "#f0edf3",
  "warp_100": "#dad3de",
  "warp_200": "#cec2d6",
  "warp_300": "#c0adcd",
  "warp_400": "#b396c5",
  "warp_500": "#9d7bb2",
  "warp_600": "#78578b",
  "warp_700": "#5d416e",
  "warp_800": "#452e52",
  "warp_900": "#2d1e37",
  "warp_950": "#180d1e"
 },
 "roles": [
  {
   "name": "background",
   "dark": "black",
   "light": "white",
   "usage": "Page and editor background."
  },
  {
   "name": "surface",
   "dark": "iron_950",
   "light": "iron_50",
   "usage": "Panels, cards, sidebars on background."
  },
  {
   "name": "surface_raised",
   "dark": "iron_900",
   "light": "iron_100",
   "usage": "Popovers, menus, table headers, inputs on surface."
  },
  {
   "name": "surface_hover",
   "dark": "iron_800",
   "light": "iron_200",
   "usage": "Hovered rows and menu items. Use with text only."
  },
  {
   "name": "selection",
   "dark": "fjord_800",
   "light": "fjord_200",
   "usage": "Selected text and rows. Use with text only."
  },
  {
   "name": "line_highlight",
   "dark": "fjord_950",
   "light": "fjord_50",
   "usage": "Active line in the editor."
  },
  {
   "name": "border_subtle",
   "dark": "iron_800",
   "light": "iron_200",
   "usage": "Decorative dividers. Below 3:1, never the only cue."
  },
  {
   "name": "border",
   "dark": "iron_500",
   "light": "iron_600",
   "usage": "Inputs and controls. 3:1 on background, surface and surface_raised."
  },
  {
   "name": "text",
   "dark": "iron_100",
   "light": "black",
   "usage": "Default text on background and every surface."
  },
  {
   "name": "text_muted",
   "dark": "iron_300",
   "light": "iron_800",
   "usage": "Secondary text on background and every surface."
  },
  {
   "name": "text_subtle",
   "dark": "iron_400",
   "light": "iron_700",
   "usage": "Captions and placeholders on background, surface and surface_raised."
  },
  {
   "name": "text_disabled",
   "dark": "iron_600",
   "light": "iron_400",
   "usage": "Disabled labels only. Intentionally low contrast."
  },
  {
   "name": "link",
   "dark": "fjord_400",
   "light": "fjord_600",
   "usage": "Links on background and surface."
  },
  {
   "name": "focus_ring",
   "dark": "rune_400",
   "light": "fjord_600",
   "usage": "Solid 2px focus ring on every surface."
  },
  {
   "name": "primary_fill",
   "dark": "fjord_950",
   "light": "fjord_100",
   "usage": "Block background for main actions and active state."
  },
  {
   "name": "primary_border",
   "dark": "fjord_600",
   "light": "fjord_600",
   "usage": "Block frame for main actions and active state. 3:1 on its fill and background."
  },
  {
   "name": "primary_text",
   "dark": "fjord_300",
   "light": "fjord_800",
   "usage": "Text and icons for main actions and active state on its fill, background and surface."
  },
  {
   "name": "primary_solid",
   "dark": "fjord_600",
   "light": "fjord_700",
   "usage": "Strong fill for main actions and active state. Pair with primary_on_solid."
  },
  {
   "name": "primary_solid_hover",
   "dark": "fjord_700",
   "light": "fjord_800",
   "usage": "Hover of primary_solid."
  },
  {
   "name": "primary_on_solid",
   "dark": "white",
   "light": "white",
   "usage": "Text on primary_solid and its hover."
  },
  {
   "name": "neutral_fill",
   "dark": "iron_950",
   "light": "iron_100",
   "usage": "Block background for secondary actions and inactive state."
  },
  {
   "name": "neutral_border",
   "dark": "iron_600",
   "light": "iron_600",
   "usage": "Block frame for secondary actions and inactive state. 3:1 on its fill and background."
  },
  {
   "name": "neutral_text",
   "dark": "iron_300",
   "light": "iron_800",
   "usage": "Text and icons for secondary actions and inactive state on its fill, background and surface."
  },
  {
   "name": "neutral_solid",
   "dark": "iron_600",
   "light": "iron_700",
   "usage": "Strong fill for secondary actions and inactive state. Pair with neutral_on_solid."
  },
  {
   "name": "neutral_solid_hover",
   "dark": "iron_700",
   "light": "iron_800",
   "usage": "Hover of neutral_solid."
  },
  {
   "name": "neutral_on_solid",
   "dark": "white",
   "light": "white",
   "usage": "Text on neutral_solid and its hover."
  },
  {
   "name": "info_fill",
   "dark": "rune_950",
   "light": "rune_100",
   "usage": "Block background for information."
  },
  {
   "name": "info_border",
   "dark": "rune_600",
   "light": "rune_600",
   "usage": "Block frame for information. 3:1 on its fill and background."
  },
  {
   "name": "info_text",
   "dark": "rune_300",
   "light": "rune_800",
   "usage": "Text and icons for information on its fill, background and surface."
  },
  {
   "name": "info_solid",
   "dark": "rune_600",
   "light": "rune_700",
   "usage": "Strong fill for information. Pair with info_on_solid."
  },
  {
   "name": "info_solid_hover",
   "dark": "rune_700",
   "light": "rune_800",
   "usage": "Hover of info_solid."
  },
  {
   "name": "info_on_solid",
   "dark": "white",
   "light": "white",
   "usage": "Text on info_solid and its hover."
  },
  {
   "name": "success_fill",
   "dark": "yggdrasil_950",
   "light": "yggdrasil_100",
   "usage": "Block background for success."
  },
  {
   "name": "success_border",
   "dark": "yggdrasil_600",
   "light": "yggdrasil_600",
   "usage": "Block frame for success. 3:1 on its fill and background."
  },
  {
   "name": "success_text",
   "dark": "yggdrasil_300",
   "light": "yggdrasil_800",
   "usage": "Text and icons for success on its fill, background and surface."
  },
  {
   "name": "success_solid",
   "dark": "yggdrasil_600",
   "light": "yggdrasil_700",
   "usage": "Strong fill for success. Pair with success_on_solid."
  },
  {
   "name": "success_solid_hover",
   "dark": "yggdrasil_700",
   "light": "yggdrasil_800",
   "usage": "Hover of success_solid."
  },
  {
   "name": "success_on_solid",
   "dark": "white",
   "light": "white",
   "usage": "Text on success_solid and its hover."
  },
  {
   "name": "warning_fill",
   "dark": "brass_950",
   "light": "brass_100",
   "usage": "Block background for warning."
  },
  {
   "name": "warning_border",
   "dark": "brass_600",
   "light": "brass_600",
   "usage": "Block frame for warning. 3:1 on its fill and background."
  },
  {
   "name": "warning_text",
   "dark": "brass_300",
   "light": "brass_800",
   "usage": "Text and icons for warning on its fill, background and surface."
  },
  {
   "name": "warning_solid",
   "dark": "brass_600",
   "light": "brass_700",
   "usage": "Strong fill for warning. Pair with warning_on_solid."
  },
  {
   "name": "warning_solid_hover",
   "dark": "brass_700",
   "light": "brass_800",
   "usage": "Hover of warning_solid."
  },
  {
   "name": "warning_on_solid",
   "dark": "white",
   "light": "white",
   "usage": "Text on warning_solid and its hover."
  },
  {
   "name": "danger_fill",
   "dark": "blood_950",
   "light": "blood_100",
   "usage": "Block background for errors and destructive actions."
  },
  {
   "name": "danger_border",
   "dark": "blood_600",
   "light": "blood_600",
   "usage": "Block frame for errors and destructive actions. 3:1 on its fill and background."
  },
  {
   "name": "danger_text",
   "dark": "blood_300",
   "light": "blood_800",
   "usage": "Text and icons for errors and destructive actions on its fill, background and surface."
  },
  {
   "name": "danger_solid",
   "dark": "blood_600",
   "light": "blood_700",
   "usage": "Strong fill for errors and destructive actions. Pair with danger_on_solid."
  },
  {
   "name": "danger_solid_hover",
   "dark": "blood_700",
   "light": "blood_800",
   "usage": "Hover of danger_solid."
  },
  {
   "name": "danger_on_solid",
   "dark": "white",
   "light": "white",
   "usage": "Text on danger_solid and its hover."
  },
  {
   "name": "syntax_comment",
   "dark": "iron_500",
   "light": "iron_600",
   "usage": "Comments. On background, surface and line_highlight."
  },
  {
   "name": "syntax_punctuation",
   "dark": "iron_300",
   "light": "iron_700",
   "usage": "Brackets, commas, separators. On background, surface and line_highlight."
  },
  {
   "name": "syntax_operator",
   "dark": "rune_400",
   "light": "rune_600",
   "usage": "Operators. On background, surface and line_highlight."
  },
  {
   "name": "syntax_variable",
   "dark": "iron_100",
   "light": "black",
   "usage": "Variables and plain code. On background, surface and line_highlight."
  },
  {
   "name": "syntax_parameter",
   "dark": "bone_200",
   "light": "bone_700",
   "usage": "Function parameters. On background, surface and line_highlight."
  },
  {
   "name": "syntax_property",
   "dark": "rune_200",
   "light": "rune_800",
   "usage": "Object properties and fields. On background, surface and line_highlight."
  },
  {
   "name": "syntax_keyword",
   "dark": "fjord_400",
   "light": "fjord_600",
   "usage": "Keywords and storage modifiers. On background, surface and line_highlight."
  },
  {
   "name": "syntax_function",
   "dark": "brass_400",
   "light": "brass_700",
   "usage": "Function and method names. On background, surface and line_highlight."
  },
  {
   "name": "syntax_type",
   "dark": "verdigris_400",
   "light": "verdigris_600",
   "usage": "Classes, types, interfaces. On background, surface and line_highlight."
  },
  {
   "name": "syntax_string",
   "dark": "plague_400",
   "light": "plague_600",
   "usage": "Strings. On background, surface and line_highlight."
  },
  {
   "name": "syntax_escape",
   "dark": "rust_400",
   "light": "rust_600",
   "usage": "Escape sequences and regular expressions. On background, surface and line_highlight."
  },
  {
   "name": "syntax_number",
   "dark": "thistle_400",
   "light": "thistle_600",
   "usage": "Numbers and booleans. On background, surface and line_highlight."
  },
  {
   "name": "syntax_constant",
   "dark": "warp_400",
   "light": "warp_700",
   "usage": "Constants and enum members. On background, surface and line_highlight."
  },
  {
   "name": "syntax_decorator",
   "dark": "rust_500",
   "light": "rust_700",
   "usage": "Decorators, annotations, macros. On background, surface and line_highlight."
  },
  {
   "name": "syntax_tag",
   "dark": "kraken_300",
   "light": "kraken_700",
   "usage": "Markup tags. On background, surface and line_highlight."
  },
  {
   "name": "syntax_attribute",
   "dark": "brass_400",
   "light": "brass_700",
   "usage": "Markup attributes. On background, surface and line_highlight."
  },
  {
   "name": "syntax_invalid",
   "dark": "blood_400",
   "light": "blood_600",
   "usage": "Invalid or deprecated code. Add an underline. On background, surface and line_highlight."
  },
  {
   "name": "diff_added_fill",
   "dark": "yggdrasil_950",
   "light": "yggdrasil_100",
   "usage": "Added line background."
  },
  {
   "name": "diff_added_highlight",
   "dark": "yggdrasil_800",
   "light": "yggdrasil_200",
   "usage": "Added words inside the line. Use with text only."
  },
  {
   "name": "diff_added_text",
   "dark": "yggdrasil_400",
   "light": "yggdrasil_700",
   "usage": "Added marker in the gutter, on its fill."
  },
  {
   "name": "diff_removed_fill",
   "dark": "blood_950",
   "light": "blood_100",
   "usage": "Removed line background."
  },
  {
   "name": "diff_removed_highlight",
   "dark": "blood_800",
   "light": "blood_200",
   "usage": "Removed words inside the line. Use with text only."
  },
  {
   "name": "diff_removed_text",
   "dark": "blood_400",
   "light": "blood_700",
   "usage": "Removed marker in the gutter, on its fill."
  },
  {
   "name": "diff_modified_fill",
   "dark": "brass_950",
   "light": "brass_100",
   "usage": "Modified line background."
  },
  {
   "name": "diff_modified_highlight",
   "dark": "brass_800",
   "light": "brass_200",
   "usage": "Modified words inside the line. Use with text only."
  },
  {
   "name": "diff_modified_text",
   "dark": "brass_400",
   "light": "brass_700",
   "usage": "Modified marker in the gutter, on its fill."
  },
  {
   "name": "chart_1",
   "dark": "fjord_600",
   "light": "fjord_600",
   "usage": "Chart series 1. Assign in order, label directly."
  },
  {
   "name": "chart_2",
   "dark": "bone_400",
   "light": "bone_600",
   "usage": "Chart series 2. Assign in order, label directly."
  },
  {
   "name": "chart_3",
   "dark": "rust_600",
   "light": "rust_800",
   "usage": "Chart series 3. Assign in order, label directly."
  },
  {
   "name": "chart_4",
   "dark": "verdigris_600",
   "light": "verdigris_500",
   "usage": "Chart series 4. Assign in order, label directly."
  },
  {
   "name": "chart_5",
   "dark": "warp_400",
   "light": "warp_800",
   "usage": "Chart series 5. Assign in order, label directly."
  },
  {
   "name": "chart_6",
   "dark": "brass_500",
   "light": "brass_500",
   "usage": "Chart series 6. Assign in order, label directly."
  },
  {
   "name": "ansi_black",
   "dark": "iron_900",
   "light": "black",
   "usage": "Terminal black."
  },
  {
   "name": "ansi_red",
   "dark": "blood_500",
   "light": "blood_700",
   "usage": "Terminal red."
  },
  {
   "name": "ansi_green",
   "dark": "yggdrasil_500",
   "light": "yggdrasil_700",
   "usage": "Terminal green."
  },
  {
   "name": "ansi_yellow",
   "dark": "brass_500",
   "light": "brass_700",
   "usage": "Terminal yellow."
  },
  {
   "name": "ansi_blue",
   "dark": "fjord_500",
   "light": "fjord_700",
   "usage": "Terminal blue."
  },
  {
   "name": "ansi_magenta",
   "dark": "warp_500",
   "light": "warp_700",
   "usage": "Terminal magenta."
  },
  {
   "name": "ansi_cyan",
   "dark": "rune_500",
   "light": "rune_700",
   "usage": "Terminal cyan."
  },
  {
   "name": "ansi_white",
   "dark": "iron_200",
   "light": "iron_600",
   "usage": "Terminal white."
  },
  {
   "name": "ansi_bright_black",
   "dark": "iron_500",
   "light": "iron_700",
   "usage": "Terminal bright black."
  },
  {
   "name": "ansi_bright_red",
   "dark": "blood_400",
   "light": "blood_600",
   "usage": "Terminal bright red."
  },
  {
   "name": "ansi_bright_green",
   "dark": "yggdrasil_400",
   "light": "yggdrasil_600",
   "usage": "Terminal bright green."
  },
  {
   "name": "ansi_bright_yellow",
   "dark": "brass_300",
   "light": "brass_600",
   "usage": "Terminal bright yellow."
  },
  {
   "name": "ansi_bright_blue",
   "dark": "fjord_400",
   "light": "fjord_600",
   "usage": "Terminal bright blue."
  },
  {
   "name": "ansi_bright_magenta",
   "dark": "warp_400",
   "light": "warp_600",
   "usage": "Terminal bright magenta."
  },
  {
   "name": "ansi_bright_cyan",
   "dark": "rune_300",
   "light": "rune_600",
   "usage": "Terminal bright cyan."
  },
  {
   "name": "ansi_bright_white",
   "dark": "iron_50",
   "light": "iron_500",
   "usage": "Terminal bright white."
  }
 ]
};
