{
  const INTENTS = [
    ["success", "SUCCESS", "Backup finished. 214 snapshots verified."],
    ["warning", "WARNING", "Pool vault_01 is 87% full."],
    ["danger", "ERROR", "Node huginn stopped responding."],
    ["info", "INFO", "Update ready for muninn."],
    ["primary", "ACTIVE", "Replication to yggdrasil is running."],
    ["neutral", "PAUSED", "Nightly job is on hold."],
  ];
  const ANSI_NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
  const ROLE_GROUPS = [
    ["Base", /^(?!syntax|diff|chart|ansi|primary|neutral|info|success|warning|danger)/],
    ["States and actions", /^(primary|neutral|info|success|warning|danger)/],
    ["Code syntax", /^syntax/], ["Diff", /^diff/], ["Charts", /^chart/], ["Terminal", /^ansi/],
  ];
  const USAGE_CODE = `<html data-theme="dark">
  <link rel="stylesheet" href="nine_realms_tokens.css">

.StatusBlock {
  border: 1px solid var(--success_border);
  background: var(--success_fill);
  color: var(--success_text);
}`;
  const root = document.documentElement;
  const find = (id) => document.getElementById(id);
  const escape_html = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const get_theme = () => (root.dataset.theme === "light" ? "light" : "dark");
  let toast_timer;

  const show_toast = (text) => {
    find("toast").textContent = text;
    find("toast").classList.add("visible");
    clearTimeout(toast_timer);
    toast_timer = setTimeout(() => find("toast").classList.remove("visible"), 1800);
  };
  const copy_text = async (text, message) => {
    try {
      await navigator.clipboard.writeText(text);
      show_toast(message);
    } catch {
      show_toast(`Could not copy. Value: ${text.slice(0, 60)}`);
    }
  };
  const draw_ramps = () => {
    const steps = PALETTE.steps;
    find("ramps").innerHTML = `<div class="ramp steps" aria-hidden="true"><span></span>${steps.map((s) => `<span>${s}</span>`).join("")}</div>`
      + Object.keys(PALETTE.scales).map((scale) => `<div class="ramp${scale === "fjord" ? " lead" : ""}"><span>${scale}</span>${steps.map((step) => {
        const token = `${scale}_${step}`;
        return `<button type="button" data-copy="${PALETTE.colors[token]}" data-token="${token}" style="background:var(--${token})" title="${token} ${PALETTE.colors[token]}" aria-label="${token}, ${PALETTE.colors[token]}"></button>`;
      }).join("")}</div>`).join("");
  };
  const draw_examples = () => {
    find("states").innerHTML = INTENTS.map(([intent, title, text]) =>
      `<div class="state" style="border-color:var(--${intent}_border);background:var(--${intent}_fill);color:var(--${intent}_text)"><b>${title}</b>${text}</div>`).join("");
    const button = (intent, label) => `<button type="button" class="solid" style="--fill:var(--${intent}_solid);--hover:var(--${intent}_solid_hover);color:var(--${intent}_on_solid)">${label}</button>`;
    find("buttons").innerHTML = [["primary", "Deploy"], ["neutral", "Cancel"], ["success", "Approve"], ["warning", "Override"], ["danger", "Purge"]].map((item) => button(...item)).join("");
    find("chart").innerHTML = [92, 74, 63, 51, 38, 27].map((value, i) => `<div class="bar"><span>chart_${i + 1}</span><i style="width:${value}%;background:var(--chart_${i + 1})"></i></div>`).join("");
    find("nodes").innerHTML = [["huginn", "Hypervisor", "danger", "Offline"], ["muninn", "Storage", "success", "Online"], ["sleipnir", "Router", "warning", "Degraded"]].map(([node, role, intent, state]) =>
      `<tr><td>${node}</td><td class="muted">${role}</td><td><span class="badge" style="border-color:var(--${intent}_border);background:var(--${intent}_fill);color:var(--${intent}_text)">${state}</span></td></tr>`).join("");
  };
  /* Code samples: ⟦role:text⟧ marks a colored fragment. */
  const paint = (source, prefix) => escape_html(source).replace(/⟦(\w+):(.*?)⟧/g, (_, role, text) => `<span style="color:var(--${prefix}${role})">${text}</span>`);
  const draw_code = () => {
    const python = `⟦keyword:from⟧ dataclasses ⟦keyword:import⟧ dataclass

⟦constant:MAX_RETRIES⟧ ⟦operator:=⟧ ⟦number:3⟧

⟦decorator:@dataclass⟧
⟦keyword:class⟧ ⟦type:RuneForge⟧⟦punctuation::⟧
    ⟦comment:# Binds one node to the forge⟧
    ⟦property:node_name⟧⟦punctuation::⟧ ⟦type:str⟧
    ⟦property:is_sealed⟧⟦punctuation::⟧ ⟦type:bool⟧ ⟦operator:=⟧ ⟦boolean:False⟧

    ⟦keyword:def⟧ ⟦function:strike_rune⟧⟦punctuation:(⟧⟦parameter:self⟧⟦punctuation:,⟧ ⟦parameter:power_level⟧⟦punctuation::⟧ ⟦type:int⟧⟦punctuation:)⟧ ⟦operator:->⟧ ⟦type:str⟧⟦punctuation::⟧
        ⟦keyword:if⟧ power_level ⟦operator:>⟧ ⟦constant:MAX_RETRIES⟧⟦punctuation::⟧
            ⟦keyword:raise⟧ ⟦type:ValueError⟧⟦punctuation:(⟧⟦string:"The anvil cracked⟧⟦escape:\\n⟧⟦string:"⟧⟦punctuation:)⟧
        ⟦keyword:return⟧ ⟦parameter:self⟧⟦punctuation:.⟧⟦property:node_name⟧⟦punctuation:.⟧⟦function:upper⟧⟦punctuation:()⟧`;
    find("python").innerHTML = paint(python, "syntax_").split("\n").map((line, i) => `<div${i === 10 ? ' class="active"' : ""}><i>${i + 1}</i>${line || " "}</div>`).join("");
    find("diff").innerHTML = [["", " ", "retention_days = 30"], ["removed", "-", 'backup_target = "huginn"'], ["added", "+", 'backup_target = "muninn"'], ["modified", "~", 'compression = "zstd"']].map(([kind, sign, line]) =>
      kind ? `<div style="background:var(--diff_${kind}_fill)"><span style="color:var(--diff_${kind}_text)">${sign}</span> ${escape_html(line).replace(/&quot;.*&quot;/, (m) => `<span style="background:var(--diff_${kind}_highlight)">${m}</span>`)}</div>` : `<div>${sign} ${line}</div>`).join("");
    find("terminal").innerHTML = paint(`⟦green:odin@asgard⟧ ⟦blue:~/homelab⟧ $ systemctl
⟦bright_green:active⟧   raven.service   ⟦bright_black:2 days⟧
⟦bright_red:failed⟧   wolf.service    ⟦yellow:exit code 1⟧
⟦cyan:hint⟧     see ⟦magenta:journalctl -u wolf⟧`, "ansi_");
    find("ansi").innerHTML = ["", "bright_"].flatMap((p) => ANSI_NAMES.map((name) => `<i title="ansi_${p}${name}" style="background:var(--ansi_${p}${name})"></i>`)).join("");
    find("usage_code").textContent = USAGE_CODE;
  };
  const draw_roles = () => {
    const query = find("role_query").value.trim().toLowerCase();
    const matches = PALETTE.roles.filter(({ name, dark, light, usage }) => `${name} ${dark} ${light} ${usage}`.toLowerCase().includes(query));
    const theme = get_theme();
    find("role_count").textContent = `${matches.length} of ${PALETTE.roles.length}`;
    find("role_list").innerHTML = ROLE_GROUPS.map(([title, pattern]) => {
      const roles = matches.filter(({ name }) => pattern.test(name));
      return roles.length ? `<h3>${title}</h3><div class="roles">${roles.map((role) => `<button type="button" data-copy="var(--${role.name})" title="${escape_html(role.usage)}"><i style="background:var(--${role[theme]})"></i><b>${role.name}</b><span>${role[theme]} ${PALETTE.colors[role[theme]]}</span></button>`).join("")}</div>` : "";
    }).join("") || "<p>No matching role. Try a shorter word, such as border.</p>";
  };

  draw_ramps();
  draw_examples();
  draw_code();
  draw_roles();
  const theme_observer = new MutationObserver(draw_roles);
  theme_observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  find("role_query").addEventListener("input", draw_roles);
  find("copy_usage").addEventListener("click", () => copy_text(USAGE_CODE, "Example copied"));
  document.addEventListener("click", ({ target }) => {
    const copy_node = target.closest("[data-copy]");
    if (copy_node) copy_text(copy_node.dataset.copy, `Copied ${copy_node.dataset.token ? `${copy_node.dataset.token} ` : ""}${copy_node.dataset.copy}`);
  });
}
