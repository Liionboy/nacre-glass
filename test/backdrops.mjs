import assert from "node:assert/strict";
import { chromium } from "playwright";
import { setup, resource } from "./plus-fixtures.mjs";

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({
    viewport: { width: 950, height: 900 },
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await setup(page);
  await page.addScriptTag({ content: resource, type: "module" });
  const result = await page.evaluate(async () => {
    const sizes = [164, 250, 296, 366, 492];
    let mounts = 0,
      faces = 0;
    const id = "climate.example";
    for (const width of sizes)
      for (const layout of ["normal", "compact"]) {
        main.style.cssText = `display:block;width:${width}px;padding:0`;
        for (const c of catalog.cards) {
          const slug = c.type.slice(11, -5);
          if (["chips", "title", "room", "welcome"].includes(slug)) continue;
          const wide = ["weather", "gauge", "luma-control"].includes(slug);
          const el = await mount(c.original, { layout, design: "modern" });
          const check = (v, why) => {
            if (!v) throw Error(`${slug} ${width}/${layout}: ${why}`);
          };
          const root = el.shadowRoot,
            art = root.querySelector(".lc-art"),
            style = getComputedStyle(art),
            svg = art.shadowRoot.querySelector("svg");
          check(
            style.position === "absolute" &&
              style.pointerEvents === "none" &&
              art.inert &&
              Number(style.zIndex) < 0,
            "foreground artwork",
          );
          check(!!art.dataset.backdrop === !wide, "profile");
          const bounds = svg.getBoundingClientRect();
          check(
            bounds.width >= Math.min(112, width * 0.23) &&
              bounds.width >= 62 &&
              bounds.height > 44 &&
              Number(style.opacity) >= 0.6,
            "small or invisible illustration",
          );
          mounts++;
          main.replaceChildren();
        }
        for (const design of ["classic", "modern"]) {
          const el = await mount("climate-control-card", {
            layout,
            design,
            glow: true,
            satin: true,
          });
          const root = el.shadowRoot,
            art = root.querySelector(".lc-art"),
            step = root.querySelector('[data-step="1"]');
          const check = (v, why) => {
            if (!v) throw Error(`dial ${width}/${layout}/${design}: ${why}`);
          };
          const update = (state, action, connected = true) => {
            const current = compactHass.states[id];
            const states = {
              ...compactHass.states,
              [id]: {
                ...current,
                state,
                attributes: { ...current.attributes, hvac_action: action },
              },
            };
            if (!state) delete states[id];
            el.hass = { ...compactHass, connection: { connected }, states };
          };
          for (const [state, action, online, mark] of [
            ["heat", "heating", true, "heat"],
            ["heat", "idle", true, "rest"],
            ["cool", "cooling", true, "cool"],
            ["cool", "cooling", false, "rest"],
            ["cool", "cooling", true, "cool"],
            ["off", "heating", true, "rest"],
            ["heat", undefined, true, "rest"],
            ["unavailable", "heating", true, "rest"],
            ["unknown", "cooling", true, "rest"],
            ["heat", "heating", true, "heat"],
          ]) {
            update(state, action, online);
            const shown = [
              ...art.shadowRoot.querySelectorAll('[class$="-mark"]'),
            ].filter((n) => n.getBoundingClientRect().width > 0);
            check(
              shown.length === 1 && shown[0].classList.contains(mark + "-mark"),
              `${state}/${action}: expected ${mark}`,
            );
            check(root.querySelector(".lc-art") === art, "replaced dial");
            faces++;
          }
          const face = art.shadowRoot
            .querySelector(".heat-mark")
            .getBoundingClientRect();
          for (const value of root.querySelectorAll(".temperature-value")) {
            const rect = value.getBoundingClientRect();
            check(
              rect.bottom <= face.top ||
                rect.top >= face.bottom ||
                rect.right <= face.left,
              "dial over reading",
            );
          }
          const plus = root.querySelector('[data-step="1"]'),
            rect = plus.getBoundingClientRect();
          check(
            plus === step &&
              root
                .elementFromPoint(
                  rect.x + rect.width / 2,
                  rect.y + rect.height / 2,
                )
                ?.closest("button") === plus,
            "step target",
          );
          // A missing entity has no setpoint, so the stepper must disappear.
          // This is a separate lifecycle from a normal action change.
          update(null, null);
          check(
            !root.querySelector('[data-step="1"]') && !step.isConnected,
            "stale stepper when entity removed",
          );
          check(
            art.dataset.hvac === "unknown" &&
              art.shadowRoot.querySelector(".rest-mark").getBoundingClientRect()
                .width > 0,
            "missing entity kept an active symbol",
          );
          update("heat", "heating");
          const restored = root.querySelector('[data-step="1"]');
          const hit = restored.getBoundingClientRect();
          check(
            restored !== step &&
              !restored.disabled &&
              root
                .elementFromPoint(hit.x + hit.width / 2, hit.y + hit.height / 2)
                ?.closest("button") === restored,
            "stepper not restored",
          );
          check(
            art.dataset.hvac === "heating" &&
              root.querySelector(".lc-art") === art,
            "dial not restored",
          );
          faces += 2;
          main.replaceChildren();
        }
      }
    if (calls.length) throw Error("Unexpected service call");
    main.style.width = "366px";
    await mount("climate-control-card", {
      layout: "compact",
      design: "modern",
    });
    return { mounts, faces };
  });
  await page.locator('[data-action="toggle-controls"]').tap();
  assert.equal(await page.locator('[data-control="mode"]').isVisible(), true);
  await page.locator('[data-step="1"]').tap();
  assert.deepEqual(await page.evaluate(() => calls), [
    [
      "climate",
      "set_temperature",
      { entity_id: "climate.example", temperature: 22.5 },
    ],
  ]);
  assert.deepEqual(errors, []);
  console.log(
    `Backdrops: ${result.mounts} size checks, ${result.faces} thermostat reports and a simulated touch command passed.`,
  );
} finally {
  await browser.close();
}
