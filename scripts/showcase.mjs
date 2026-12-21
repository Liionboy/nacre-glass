import fs from "node:fs";
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { compactFixtures } from "../vendor/orbit/test/compact-fixtures.mjs";
const read = (f) => fs.readFileSync(f, "utf8");
const suite = JSON.parse(read("suite.json"));
fs.mkdirSync("artifacts", { recursive: true });
const icons = {},
  base = "vendor/orbit/test/fixtures/";
for (const name of ["chips", "bambu", "modern", "modern-suite"])
  Object.assign(icons, JSON.parse(read(base + name + "-icons.json")));
const notices = [
  "modern-icons-NOTICE.md",
  "bambu-icons-NOTICE.md",
  "chips-icons-LICENSE.txt",
]
  .map((f) => read(base + f))
  .join("\n");
const groups = {
  Home: [
    "welcome",
    "room",
    "weather",
    "temperature",
    "gauge",
    "temperature-humidity",
  ],
  People: ["title", "chips", "person", "scenes", "battery", "alerts"],
  Controls: [
    "luma-control",
    "switch-control",
    "climate-control",
    "fan",
    "select",
    "number",
    "action-button",
  ],
  Media: [
    "media-player",
    "frigate-control",
    "vacuum-commander",
    "animated-gate",
  ],
  Network: [
    "nas",
    "server",
    "speedtest",
    "pihole-control",
    "unifi",
    "unifi-command-center",
  ],
  Devices: [
    "bambu-print",
    "bambu-ams",
    "bambu-camera",
    "hp-printer",
    "home-connect-washer",
    "alecoair-dehumidifier",
  ],
  Sensors: ["sensor-meter", "sensor-graph"],
};
assert.deepEqual(
  Object.values(groups)
    .flat()
    .map((slug) => "nacre-plus-" + slug + "-card")
    .sort(),
  suite.cards.map((c) => c.type).sort(),
);
// The mock environment is exported only to the standalone HTML, never to the HA module.
function show(groups, entries, icons) {
  compactFixtures();
  customElements.define(
    "ha-card",
    class extends HTMLElement {
      connectedCallback() {
        this.style.display = "block";
      }
    },
  );
  customElements.define(
    "ha-icon",
    class extends HTMLElement {
      static observedAttributes = ["icon"];
      connectedCallback() {
        this.draw();
      }
      attributeChangedCallback() {
        this.draw();
      }
      draw() {
        this.style.cssText =
          "display:inline-flex;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)";
        this.innerHTML =
          '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="' +
          (icons[this.getAttribute("icon")] ||
            icons["mdi:information-outline"]) +
          '"/></svg>';
      }
    },
  );
  customElements.define(
    "hui-image",
    class extends HTMLElement {
      connectedCallback() {
        this.style.cssText =
          "display:grid;place-items:center;aspect-ratio:16/9;background:linear-gradient(120deg,#17263b,#473561);color:#e2ecfd;font:14px system-ui";
        this.textContent = "Camera · simulated preview";
      }
    },
  );
  const states = compactHass.states;
  states["sensor.temperature"].attributes.device_class = "temperature";
  states["sensor.queries"].attributes.unit_of_measurement = "";
  states["camera.example"].attributes.entity_picture = "";
  for (const [suffix, val, unit] of [
    ["remaining_time", 1.18, "h"],
    ["print_weight", 50.12, "g"],
    ["print_length", 16.81, "m"],
    ["bed_temperature", 55, "°C"],
    ["bed_target_temperature", 55, "°C"],
    ["chamber_temperature", 33, "°C"],
    ["chamber_target_temperature", 0, "°C"],
    ["left_nozzle_temperature", 220, "°C"],
    ["left_nozzle_target_temperature", 220, "°C"],
    ["right_nozzle_temperature", 43, "°C"],
    ["right_nozzle_target_temperature", 0, "°C"],
    ["current_layer", 51],
    ["total_layer", 438],
    ["total_layers", 438],
    ["active_tray", "PLA"],
    ["speed_profile", "standard"],
  ]) {
    const id = "sensor.bambu_" + suffix;
    states[id] = {
      entity_id: id,
      state: String(val),
      attributes: { unit_of_measurement: unit },
    };
  }
  const labels = {
    "light.example": "Pendant",
    "cover.example": "Garden gate",
    "switch.example": "Terrace",
    "climate.example": "Bedroom",
    "person.example": "Alex",
    "fan.example": "Living room",
    "media_player.example": "Studio",
    "weather.example": "Garden",
    "sensor.temperature": "Living room",
    "sensor.power": "Power",
    "scene.example": "Evening",
    "script.example": "Cinema",
    "select.example": "Comfort profile",
    "number.example": "Target temperature",
    "sensor.humidity": "Humidity",
    "sensor.battery": "Tablet",
    "camera.example": "Entrance",
    "humidifier.example": "Downstairs",
    "button.example": "Start cycle",
    "binary_sensor.door": "Entrance door",
    "binary_sensor.motion": "Hallway motion",
  };
  for (const [id, name] of Object.entries(labels))
    if (states[id]) states[id].attributes.friendly_name = name;
  compactConfigs["ha-vacuum-commander-card"].title = "Robot vacuum";
  compactConfigs["ha-gauge-orbit-card"] = {
    entity: "sensor.generation",
    name: "Solar power",
    min: 0,
    max: 5,
    decimals: 2,
  };
  states["sensor.generation"] = {
    entity_id: "sensor.generation",
    state: "3.2",
    attributes: { friendly_name: "Solar power", unit_of_measurement: "kW" },
  };
  compactHass.formatEntityState = (s) =>
    s.state +
    (s.attributes.unit_of_measurement
      ? " " + s.attributes.unit_of_measurement
      : "");
  compactHass.connection.subscribeMessage = (callback, payload) => {
    queueMicrotask(() =>
      callback({
        type: payload.forecast_type,
        forecast: [0, 1, 2, 3].map((n) => ({
          datetime: new Date(Date.now() + n * 86400000).toISOString(),
          condition: n === 1 ? "cloudy" : "sunny",
          templow: 11 + n,
          temperature: 21 + n,
        })),
      }),
    );
    return Promise.resolve(() => {});
  };
  const menu = document.querySelector("#page"),
    layout = document.querySelector("#layout"),
    main = document.querySelector("main"),
    note = document.querySelector("output");
  for (const name of Object.keys(groups)) menu.add(new Option(name, name));
  document.addEventListener(
    "hass-more-info",
    (e) => (note.textContent = "More Info · " + e.detail.entityId),
  );
  compactHass.callService = async (domain, service, data) => {
    note.textContent = "Simulated only · " + domain + "." + service;
    const id = data?.entity_id;
    if (
      !["light.example", "switch.example"].includes(id) ||
      !["turn_on", "turn_off", "toggle"].includes(service)
    )
      return;
    const old = states[id];
    const on =
      service === "toggle" ? old.state !== "on" : service === "turn_on";
    const attributes = { ...old.attributes };
    if (Number.isFinite(data.brightness_pct))
      attributes.brightness = Math.round(data.brightness_pct * 2.55);
    states[id] = { ...old, attributes, state: on ? "on" : "off" };
    for (const card of main.querySelectorAll("section > *"))
      card.hass = { ...compactHass, states: { ...states } };
  };
  document.addEventListener(
    "click",
    (e) => {
      if (e.composedPath().some((el) => el.localName === "a")) {
        e.stopPropagation();
        e.preventDefault();
        note.textContent = "Demo · local navigation disabled";
      }
    },
    true,
  );
  window.views = Object.entries(groups).map(([name, list]) => ({
    title: name,
    path: name.toLowerCase(),
    type: "sections",
    max_columns: 2,
    sections: [0, 1].map((col) => ({
      type: "grid",
      cards: list
        .filter((_, i) => i % 2 === col)
        .map((slug) => {
          const type = "nacre-plus-" + slug + "-card",
            entry = entries.find((e) => e.type === type);
          return {
            ...compactConfigs[entry.original],
            type: "custom:" + type,
            design: "modern",
            layout: "normal",
            grid_options: { columns: 12 },
          };
        }),
    })),
  }));
  function draw() {
    main.replaceChildren();
    note.textContent = "Simulated entities · no connection to your home";
    for (const section of views[menu.selectedIndex].sections) {
      const col = document.createElement("section");
      main.append(col);
      for (const config of section.cards) {
        const el = document.createElement(config.type.slice(7));
        el.setConfig({ ...config, layout: layout.value });
        el.hass = { ...compactHass, states: { ...states } };
        col.append(el);
      }
    }
  }
  menu.onchange = layout.onchange = draw;
  draw();
}
const html = `<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nacre Glass Plus · Preview</title>
<style>*{box-sizing:border-box}body{max-width:1020px;margin:auto;padding:30px;color:white;font:14px system-ui,sans-serif;background:#141a36 url(data:image/jpeg;base64,${fs.readFileSync("docs/silk.jpg").toString("base64")}) center/cover fixed}header,nav{display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap}h1{font-size:23px;margin:0;letter-spacing:-.04em}b{color:#8bf1dc}small,output{color:#e2e4f2}output{display:block;margin:10px 0 24px}select{font:inherit;background:#1a213fde;color:white;border:1px solid #fff4;padding:10px 16px;border-radius:20px;min-height:44px}main{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}section{display:flex;flex-direction:column;gap:16px;min-width:0}section>*{min-width:0}footer{margin-top:24px;color:#cfdaed}@media(max-width:700px){body{padding:16px}main{grid-template-columns:minmax(0,1fr)}h1{font-size:21px}}@media(max-width:365px){select{padding:8px}nav{gap:6px}}</style>
<header><h1>Nacre Glass <b>Atelier</b></h1><nav><select id="page" aria-label="Collection"></select><select id="layout" aria-label="Layout"><option value="normal">Normal</option><option value="compact">Compact</option></select></nav></header><output></output><main></main><footer>37 cards · Offline preview · ${suite.version}</footer>
<script>${read("nacre-glass.js")}</script><script>${compactFixtures.toString()}\n(${show.toString()})(${JSON.stringify(groups)},${JSON.stringify(suite.cards)},${JSON.stringify(icons)})</script>
<details><summary>Preview icon credits</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">${notices.replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</pre></details></html>`;
fs.writeFileSync("artifacts/nacre-plus-demo.html", html);
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const p = await browser.newPage({
      offline: true,
      viewport: { width: 1020, height: 2800 },
    }),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("request", (req) => {
    if (/^https?:/.test(req.url())) errors.push(req.url());
  });
  await p.goto(
    new URL("../artifacts/nacre-plus-demo.html", import.meta.url).href,
  );
  assert.deepEqual(errors, []);
  const views = await p.evaluate(() => window.views);
  fs.writeFileSync(
    "examples/plus-dashboard.yaml",
    JSON.stringify({ title: "Nacre Glass Plus", views }, null, 2) + "\n",
  );
  let mounts = 0;
  for (const [width, layout] of [
    [1020, "normal"],
    [390, "compact"],
  ]) {
    await p.setViewportSize({ width, height: 2800 });
    await p.selectOption("#layout", layout);
    for (const [name, group] of Object.entries(groups)) {
      await p.selectOption("#page", name);
      await p.waitForTimeout(125);
      assert.equal(
        await p.evaluate(
          () => document.querySelectorAll("body > main > section > *").length,
        ),
        group.length,
      );
      assert.equal(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        true,
        name + " " + layout,
      );
      mounts += group.length;
      if (group.length)
        await p.locator("body").screenshot({
          path: `docs/plus-${name.toLowerCase()}-${layout}.jpg`,
          quality: 92,
          animations: "disabled",
        });
    }
  }
  await p.setViewportSize({ width: 980, height: 1480 });
  await p.selectOption("#layout", "normal");
  await p.selectOption("#page", "Controls");
  const dimmer = p.locator("nacre-plus-luma-control-card .lc-dimmer input");
  await dimmer.fill("72");
  await dimmer.dispatchEvent("change");
  await p.waitForFunction(
    () => compactHass.states["light.example"].attributes.brightness === 184,
  );
  // Four production elements in an editorial grid, not a second renderer.
  await p.evaluate(() => {
    const main = document.querySelector("main");
    main.replaceChildren();
    const add = (slug, params = {}) => {
      const type = "custom:nacre-plus-" + slug + "-card";
      const config = views
        .flatMap((v) => v.sections.flatMap((s) => s.cards))
        .find((c) => c.type === type);
      const card = document.createElement(type.slice(7));
      card.setConfig({ ...config, ...params });
      card.hass = compactHass;
      main.append(card);
    };
    main.style.cssText = "padding:20px;align-items:start";
    add("room", { title: "Living" });
    add("weather", {
      show_time: false,
      show_date: false,
      show_forecast: false,
      outdoor_temperature_entity: "",
    });
    add("luma-control");
    add("gauge");
  });
  await p.waitForFunction(() =>
    [...document.querySelectorAll("main>*")].every((c) =>
      c.shadowRoot.querySelector("[data-ng-value]"),
    ),
  );
  await p
    .locator("main")
    .screenshot({
      path: "docs/lucent.jpg",
      quality: 96,
      animations: "disabled",
    });
  assert.deepEqual(errors, []);
  console.log(
    "Offline Plus demo:",
    mounts,
    "mounts, seven groups, no network requests.",
  );
} finally {
  await browser.close();
}
