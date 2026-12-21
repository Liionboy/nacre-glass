import assert from "node:assert/strict";
import { chromium } from "playwright";
import { setup, resource } from "./plus-fixtures.mjs";

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await setup(page);
  await page.addScriptTag({ content: resource, type: "module" });
  await page.waitForFunction(() => window.nacreGlassPlus?.compact);
  const mounts = await page.evaluate(async () => {
    let count = 0;
    const light = "light.example", plug = "switch.example";
    const next = () => new Promise(requestAnimationFrame);
    for (const [type, id, selector, config] of [
      ["ha-room-orbit-card", light, ".quick", { entity_3: "binary_sensor.bambu_online", read_only: true }],
      ["ha-chips-orbit-card", light, ".chip", { read_only: true, chips: [
        { entity: light, show_state: false, tap_action: { action: "toggle" } },
        { entity: plug, show_name: false }, { entity: "sensor.temperature" },
      ] }],
      ["luma-control-card", light, ".power", { entity: light }],
      ["luma-control-card", plug, ".power", { entity: plug }],
      ["switch-control-card", plug, ".toggle", { entity: plug }],
    ]) for (const layout of ["normal", "compact"]) for (const design of ["classic", "modern"])
      for (const [width, palette] of [[144,"sunset"],[178,"aurora"],[366,"ocean"],[466,"lavender"]]) {
        const check = (v, msg) => {
          if (!v) throw Error(`${type} ${id} ${layout} ${design} ${width}: ${msg}`);
        };
        main.replaceChildren();
        main.style.cssText = `display:block;padding:0;width:${width}px`;
        const glow = design === "modern";
        const el = await mount(type, { layout, design, glow, satin: glow, palette, ...config });
        const root = el.shadowRoot, shell = root.querySelector("ha-card");
        const chip = selector === ".chip", room = selector === ".quick";
        const colors = new Map();
        const report = async (value) => {
          const states = { ...compactHass.states };
          const state = value === "offline" ? "on" : value;
          states[plug] = { ...states[plug], state: id === plug ? state : state === "on" ? "off" : "on" };
          states[light] = { ...states[light], state, attributes: { ...states[light].attributes, brightness: 1 } };
          if (value === "missing") delete states[id];
          el.hass = { ...compactHass, states, connection: { connected: value !== "offline" } };
          await next();
        };
        for (const state of ["on", "off", "on", "offline", "on", "unknown", "unavailable", "missing", "off"]) {
          await report(state);
          const [node, other, sensor] = root.querySelectorAll(selector);
          if (!node && state === "missing" && selector === ".toggle") {
            check(root.querySelector(".hint").textContent.includes("not found"), "missing switch");
            continue;
          }
          const label = state === "on" ? "ON" : state === "off" ? "OFF" : "?";
          check(node?.dataset.lcPower === label, `${state}: ${node?.dataset.lcPower}`);
          check(node.offsetHeight >= 44 && node.offsetWidth >= 44 && node.scrollWidth <= node.clientWidth + 1 && node.scrollHeight <= node.clientHeight + 1, `${state} target ${node.offsetWidth}x${node.offsetHeight} scroll ${node.scrollWidth}x${node.scrollHeight}`);
          if (chip || room) {
            const face = getComputedStyle(node, chip || room ? "::before" : null).backgroundImage;
            if (room) {
              const before = getComputedStyle(node, "::before");
              check(node.offsetHeight >= 44, `${state} room touch target`);
              const painted = node.offsetHeight - parseFloat(before.top) - parseFloat(before.bottom);
              check(painted > 0 && painted <= 34 && parseFloat(before.borderTopLeftRadius) >= 16, `${state} room capsule ${painted}px is slimmer than ${node.offsetHeight}px touch box`);
            }
            const expected = label === "ON" ? "255, 245, 205" : label === "OFF" ? "52, 62, 84" : "74, 79, 96";
            check(face.includes("rgba(") && !face.includes("rgb("), `${state} not translucent: ${face}`);
            check(face.includes(expected), `${state} ${face}`);
            colors.set(label, face);
          } else {
            // Atelier: a round accent control for ON, glass for OFF/unknown, and the
            // reported state is written out in a transparent state line under the title.
            const cs = getComputedStyle(node);
            const face = cs.backgroundImage + "|" + cs.backgroundColor + "|" + cs.boxShadow;
            if (label === "ON")
              check(cs.backgroundImage.includes("radial-gradient") && cs.color !== "rgb(255, 255, 255)", `ON accent ${state}`);
            else
              check(cs.backgroundColor.includes("rgba(") && !cs.backgroundImage.includes("radial-gradient"), `${label} stays glass: ${cs.backgroundColor}`);
            colors.set(label, face);
            const readout = root.querySelector(".pill");
            const text = readout?.textContent.trim() || "";
            check(text.length > 0 && readout.getBoundingClientRect().height > 0, `visible state text ${state}`);
            check(getComputedStyle(readout).backgroundColor === "rgba(0, 0, 0, 0)" || getComputedStyle(readout).backgroundColor === "transparent", `state readout stays transparent ${state}`);
            if (label === "ON") check(/\bon\b/i.test(text), `ON readout ${text}`);
            if (label === "OFF") check(/\boff\b/i.test(text), `OFF readout ${text}`);
            if (label === "?" && state !== "offline") check(text.length > 0 && !/^on$/i.test(text), `unknown readout ${text}`);
          }
          if (chip || room) {
            check(!sensor.hasAttribute("data-lc-power"), "sensor colored as switch");
            if (label !== "?") check(other.dataset.lcPower === (label === "ON" ? "OFF" : "ON"), "mixed states");
            if (chip) check(node.disabled && !node.querySelector(".chip-state").offsetWidth && !other.querySelector(".chip-name").offsetWidth, "Chip settings");
          } else if (label !== "?") {
            check(node.getAttribute("aria-pressed") === String(state === "on"), "pressed state");
            check(!node.querySelector("span").offsetWidth, "inverse action visible");
          }
        }
        check(new Set(colors.values()).size === 3 && !calls.length, "render side effect or indistinct faces");
        el.remove(); main.append(el); await next();
        check(root.querySelector(selector).dataset.lcPower === "OFF", "reattach");
        count++;
      }
    for (const [type, selector] of [["luma-control-card", ".power"], ["switch-control-card", ".toggle"], ["ha-room-orbit-card", ".quick"], ["ha-chips-orbit-card", ".chip"]]) {
      main.replaceChildren();
      const el = await mount(type, { layout: "compact", ...(selector === ".chip" ? { chips: [{ entity: light, tap_action: { action: "toggle" } }] } : {}) });
      let finish, sends = 0;
      el.hass = { ...compactHass, callService: () => { sends++; return new Promise(resolve => { finish = resolve; }); } };
      const button = () => el.shadowRoot.querySelector(selector);
      button().click(); button().click(); await next();
      if (sends !== 1 || button().dataset.lcPower !== "ON") throw Error(`${type} pending: ${sends}`);
      finish(); await next();
      if (button().dataset.lcPower !== "ON" || sends !== 1) throw Error(`${type} optimistic acknowledgement`);
    }
    return count;
  });
  assert.deepEqual(errors, []);
  assert.equal(mounts, 80);
  console.log(`PASS ${mounts} power mounts, nine reports each and four pending/ack guards`);
} finally {
  await browser.close();
}
