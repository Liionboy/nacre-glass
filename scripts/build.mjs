import fs from "node:fs";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import { catalog } from "../src/catalog.mjs";
import { compositions } from "../src/lucent.mjs";
import { atelier } from "../src/atelier.mjs";
const read = (file) => fs.readFileSync(file, "utf8");
const write = (file, s) => fs.writeFileSync(file, s);
const upstream = read("vendor/orbit/dist/orbit-lovelace.js");
const hash = (s) => crypto.createHash("sha256").update(s).digest("hex");
const rev = "a3498031d5ac96ce9e79362fc2c8a7e60aa09a2c";
assert.equal(
  hash(upstream),
  "bf9ec2b9041be5a5b1cc71132ded89efa1f389b7191535aa6524b0f6cea7dbe3",
);
const m = JSON.parse(read("vendor/orbit/components.json"));
const profiles = JSON.parse(
  read("vendor/orbit/src/modern-profiles.json"),
).profiles;
const components = [...m.components, ...m.nativeComponents];
const types = components.flatMap((c) => c.types);
assert.equal(types.length, 37);
assert.deepEqual(types.toSorted(), Object.keys(catalog).toSorted());
assert.deepEqual(
  components.flatMap((c) => c.aliases || []),
  ["living-temperature-card"],
);
const cards = types.map((original) => {
  const [name, tint, path, reading = ""] = catalog[original];
  const slug = original.replace(/^ha-/, "").replace(/-orbit-card$/, "-card");
  const type = `nacre-plus-${slug}`;
  const c = components.find((c) => c.types.includes(original));
  const docs = c.repository
    ? `cards/${c.id}/README.md`
    : `docs/${c.id === "orbit-controls" ? "CONTROLS" : c.id.slice(6).toUpperCase()}.md`;
  assert(profiles[original] && path && /^[Mm0-9 ,\.a-zA-Z-]+$/.test(path));
  return {
    original,
    type,
    name,
    tint,
    path,
    reading,
    docs,
    version: c.version,
  };
});
const mapping = Object.fromEntries(cards.map((c) => [c.original, c.type]));
const slugs = cards.map((c) => c.type.slice(11, -5));
assert.deepEqual(Object.keys(compositions).sort(), slugs.toSorted());
assert.equal(new Set(Object.values(compositions).map((p) => p.svg)).size, 37);
mapping["ha-orbit-chips-editor"] = "nacre-plus-chips-editor";
Object.assign(mapping, {
  "living-temperature-card": "nacre-plus-living-temperature-card",
  "orbit-compact-config-editor": "nacre-plus-layout-editor",
  "orbit-modern-config-editor": "nacre-plus-design-editor",
  orbitLovelace: "nacreGlassPlus",
});
assert.equal(new Set(Object.values(mapping)).size, Object.keys(mapping).length);
const keys = Object.keys(mapping).sort((a, b) => b.length - a.length);
// Rename public tags, their editor suffixes, and all exact references in the pinned profiles.
const re = new RegExp(keys.join("|"), "g");
const rename = (s) => s.replace(re, (key) => mapping[key]);
let port = rename(upstream);
function once(before, after) {
  assert.equal(port.split(before).length, 2, before);
  port = port.replace(before, () => after);
}
// The scene and compact header are both owned by the presentation layer.
once(
  "const ownsNode = node => !node.classList?.contains('orbit-tile');",
  "const ownsNode = node => !node.classList?.contains('orbit-tile') && !node.classList?.contains('lc-art');",
);
// Surface the existing capability-gated dimmer when the detailed panel is closed.
// The same bindEvents method owns input/change in both views; never mount two.
once(
  'return `<div class="compact-control light-compact">${power}${toggle}</div>`;',
  'const dimmer = this.supportsBrightness && Number.isFinite(this.attrs.brightness) ? `<div class="lc-dimmer"><output data-brightness-label>${brightness}%</output><input class="range" type="range" min="1" max="100" step="1" data-control="brightness" aria-label="Brightness" value="${brightness || 1}" ${this.unavailable || this._pending ? "disabled" : ""}></div>` : ""; return `<div class="compact-control light-compact">${power}${toggle}</div>${dimmer}${this._feedback ? `<div class="feedback ${this._error ? "error" : ""}" role="status">${escapeHtml(this._feedback)}</div>` : ""}`;',
);
once(
  "type=types.includes(card.localName)?card.localName:type;",
  "type=types.includes(card.localName)?card.localName:type;\n  nacreAttach(card,type);",
);
once(
  "if(!types.includes(type))return C;\n  const p=C.prototype,original=p.setConfig;",
  "if(!types.includes(type))return C;\n  nacreLifecycle(C,type);\n  const p=C.prototype,original=p.setConfig;",
);
// Chips update in place even when their visible labels do not change.
once("n.node.dataset.alarmKind=m.alarmKind;",
  "n.node.dataset.alarmKind=m.alarmKind; lucentPower(n.node,m.c.entity,m.online && m.s?.state);");
// Keep the command in the accessible name, not in the visual state readout.
const lumaAction = '${this._pending ? "Sending…" : action}</button>';
assert.equal(port.split(lumaAction).length, 3);
port = port.replaceAll(lumaAction,
  '<span class="lc-command">${this._pending ? "Sending…" : action}</span></button>');
port = port
  .replaceAll(
    "Modern beta changes appearance only. Classic preserves the stable design.",
    "Choose the arrangement inside the glass surface.",
  )
  .replaceAll("Orbit palette", "Glass palette");
port = port.replace(
  /(>|["'])(Alerts|Battery|NAS|Server|Scenes|UniFi|Select|Number|Gauge|Room|Fan|Person) Orbit(?=[<"'])/g,
  "$1$2",
);
const meta = Object.fromEntries(
  cards.map(({ type, original, docs, version, ...rest }) => [type, rest]),
);
const version = JSON.parse(read("package.json")).version;
const core = read("src/core.js").replace("__NACRE_VERSION__", version).replace(
  "/* PLUS */",
  () =>
    `const lucentBase=${JSON.stringify(read("src/lucent.css"))};const lucentPowerCSS=${JSON.stringify(read("src/lucent-power.css"))};const lucentProfiles=${JSON.stringify(compositions)};const atelierBase=${JSON.stringify(atelier.base)};const atelierProfiles=${JSON.stringify(atelier.per)};\n${read("src/lucent-runtime.js")}\n/* PLUS */`,
);
const resource = core.replace(
  "/* PLUS */",
  () =>
    `\nconst plusProfiles=${JSON.stringify(meta)};\n${read("src/glass.js")}\n${port}\nfor(const entry of window.customCards){const profile=plusProfiles[entry.type];if(profile){entry.name='Nacre Glass Plus · '+profile.name;entry.description='Glass · '+profile.name+' · Normal / Compact';}}\nwindow.nacreGlassPlus.nacreVersion=${JSON.stringify(version)};\n`,
);
assert(resource.includes("nacreGlassPlus.nacreVersion"));
write("nacre-glass.js", resource);
write(
  "suite.json",
  JSON.stringify(
    {
      version,
      resourceSha256: hash(resource),
      source: {
        url: "https://github.com/Liionboy/orbit-lovelace",
        version: m.version,
        commit: rev,
        sha256: hash(upstream),
      },
      cards: cards.map(({ original, type, name, docs, version }) => ({
        original,
        type,
        name,
        docs,
        version,
      })),
      mapping,
    },
    null,
    2,
  ) + "\n",
);
write(
  "CATALOG.md",
  `# Nacre Glass Plus · Slim · ${cards.length} cards\n\nIncluded in nacre-glass.js in addition to the [eight original cards](README.md#cards). Each Plus card has an independent type. To adapt a copy of an Orbit card, change only its top-level \`type\` as shown; the linked documentation describes the options at the pinned release. Ignore standalone installation steps and the old type in linked examples.\n\n| Card & options | Orbit type | Nacre Glass type |\n| --- | --- | --- |\n` +
    cards
      .map(
        (c) =>
          `| [${c.name}](https://github.com/Liionboy/orbit-lovelace/blob/${rev}/${c.docs}) | \`custom:${c.original}\` | \`custom:${c.type}\` |`,
      )
      .join("\n") +
    "\n\nLegacy alias: `custom:living-temperature-card` → `custom:nacre-plus-living-temperature-card`. This is not an extra picker item.\n",
);
console.log(
  `Built ${version}: 8 original + ${cards.length} Plus types; ${Buffer.byteLength(resource)} bytes.`,
);
