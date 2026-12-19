import { setup, suite, resource } from "../test/plus-fixtures.mjs";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const p = await b.newPage({ viewport: { width: 980, height: 1090 } });
  await setup(p);
  await p.addScriptTag({ content: resource, type: "module" });
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  for (const width of [164, 243, 288, 358, 470])
    for (const layout of ["normal", "compact"]) {
      const result = await p.evaluate(
        async ({ layout, width }) => {
          main.style.cssText = `display:block;width:${width}px;`;
          const issues = [];
          for (const c of catalog.cards) {
            const el = await mount(c.original, { layout, design: "modern" }),
              root = el.shadowRoot,
              frame = root.querySelector("ha-card"),
              box = frame.getBoundingClientRect();
            const art = root.querySelector(".lc-art"),
              r = art?.getBoundingClientRect();
            if (
              !art?.shadowRoot?.querySelector("svg") ||
              art.dataset.scene !== c.type.slice(11, -5) ||
              !art.inert ||
              getComputedStyle(art).pointerEvents !== "none" ||
              root.querySelectorAll(".lc-art").length !== 1
            )
              issues.push([c.name, "art"]);
            if (
              !r?.width ||
              !r.height ||
              r.bottom > box.bottom + 2 ||
              r.right > box.right + 2 ||
              r.top < box.top - 2
            )
              issues.push([c.name, "scene", r?.width, r?.height, box.height]);
            const names = new Set();
            for (const n of root.querySelectorAll(
              "button,input,select,a,.name,.value,.title,.copy,.header,.head,.topline,.shell,.cc-shell,.summary,.hero,.orbit-tile,.operation,.metric,.metric-value,.state-pill,.humidity-tile,.reading,.sensor,.slot,.status,.stat,.range,.controls,.identity,.caption,.section,.controls-toggle,.track-title,.reading-value,.stage,.footer,.info-grid,.chip,.feedback",
            )) {
              const a = n.getBoundingClientRect();
              if (
                !a.width ||
                !a.height ||
                n.hidden ||
                getComputedStyle(n).visibility === "hidden" ||
                a.width < 3
              )
                continue;
              if (a.left < box.left - 2 || a.right > box.right + 2)
                names.add(n.className + ":" + Math.round(a.right - box.right));
            }
            if (names.size) issues.push([c.name, ...names]);
            main.replaceChildren();
          }
          return issues;
        },
        { layout, width },
      );
      if (result.length) errs.push([width, layout, result]);
    }
  assert.deepEqual(errs, []);
  console.log(
    "Lucent: 370 populated mounts · 37 types × 2 layouts × 5 widths (164–470), isolated illustrations and bounds.",
  );
  for (const layout of ["normal", "compact"]) {
    const problems = await p.evaluate(async (layout) => {
      main.style.width = "360px";
      const problems = [];
      const check = (v, msg) => {
        if (!v) problems.push(msg);
      };
      const next = () => new Promise(requestAnimationFrame);
      const slug = (name) =>
        catalog.cards.find((c) => c.type === `nacre-plus-${name}-card`)
          .original;
      const create = async (name, options = {}) => {
        main.replaceChildren();
        return mount(slug(name), { layout, design: "modern", ...options });
      };
      const update = async (el, id, state, attrs = {}) => {
        const states = {
          ...compactHass.states,
          [id]: {
            ...compactHass.states[id],
            state,
            attributes: { ...compactHass.states[id]?.attributes, ...attrs },
          },
        };
        el.hass = { ...compactHass, states };
        await next();
      };
      const art = (el) => el.shadowRoot.querySelector(".lc-art");
      const g = await create("gauge", { min: 0, max: 5 }),
        a = art(g),
        water = a.shadowRoot.querySelector("#surface");
      for (const val of ["1", "4", "unavailable", "unknown", "0", "7", "-2"]) {
        await update(g, "sensor.power", val);
        check(art(g) === a, "gauge layer replaced");
        check(
          (water.getAttribute("visibility") === "visible") === Number(val) > 0,
          "water visibility " + val,
        );
        if (val === "4")
          check(
            Math.abs(water.transform.baseVal[0].matrix.f - 67.4) < 0.05,
            "gauge fraction",
          );
      }
      await update(g, "sensor.power", "2", { unit_of_measurement: "A" });
      check(a.hasAttribute("data-neutral"), "scale unit changed");
      const noScale = await create("gauge", { min: null, max: null });
      check(art(noScale).hasAttribute("data-neutral"), "no invented scale");
      const weather = await create("weather");
      for (const [state, sky] of [
        ["sunny", "sun"],
        ["rainy", "rain"],
        ["clear-night", "night"],
        ["snowy", "snow"],
        ["unknown", "neutral"],
      ]) {
        await update(weather, "weather.example", state);
        check(art(weather).dataset.sky === sky, "sky " + state);
      }
      const room = await create("room", {
        title: "Bucătărie și sufragerie · cameră de familie",
      });
      await update(room, "light.example", "off");
      check(art(room).hasAttribute("data-dim"), "room lamp");
      const gate = await create("animated-gate");
      await update(gate, "cover.example", "open", { current_position: 100 });
      check(
        art(gate)
          .shadowRoot.querySelector(".wing")
          .style.transform.startsWith("scaleX(0.06"),
        "gate position",
      );
      const sw = await create("switch-control");
      await update(sw, "switch.example", "unavailable");
      check(art(sw).hasAttribute("data-neutral"), "switch neutral");
      check(!calls.length, "render must not send commands");
      const el = await create("luma-control");
      const root = el.shadowRoot;
      const range = () => root.querySelector("[data-control=brightness]");
      const initial = range();
      const lamp = art(el);
      check(
        initial && initial.getBoundingClientRect().height >= 44,
        "dimmer hit area",
      );
      initial.value = "42";
      initial.dispatchEvent(new Event("input", { bubbles: true }));
      check(!calls.length, "draft service");
      initial.dispatchEvent(new Event("change", { bubbles: true }));
      await next();
      check(
        calls.length === 1 &&
          calls[0][0] === "light" &&
          calls[0][1] === "turn_on" &&
          calls[0][2].brightness_pct === 42 &&
          calls[0][2].entity_id === "light.example",
        "brightness payload",
      );
      await update(el, "light.example", "on", { brightness: 107 });
      check(
        range() === initial && lamp === art(el),
        "stable dimmer and illustration",
      );
      root.querySelector("[data-action=toggle-controls]").click();
      await next();
      check(
        root.querySelectorAll("[data-control=brightness]").length === 1 &&
          !root.querySelector(".lc-dimmer"),
        "one expanded dimmer",
      );
      await update(el, "light.example", "off");
      check(!range() && !art(el).hasAttribute("data-lit"), "off");
      await update(el, "light.example", "on", {
        brightness: undefined,
        supported_color_modes: ["onoff"],
        color_mode: "onoff",
      });
      check(!range(), "no unsupported range");
      el.remove();
      main.append(el);
      await next();
      check(root.querySelectorAll(".lc-art").length === 1, "reconnect");
      main.replaceChildren();
      check(calls.length === 1, "extra service");
      calls.length = 0;
      return problems;
    }, layout);
    assert.deepEqual(problems, [], layout + ": " + problems);
  }
  assert.deepEqual(errs, []);
  console.log(
    "PASS scene updates, unavailable, scale guards, stable lighting controls, one commit, reconnect.",
  );
} finally {
  await b.close();
}
