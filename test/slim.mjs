import assert from "node:assert/strict";
import { chromium } from "playwright";
import { setup, resource } from "./plus-fixtures.mjs";
import fs from "node:fs";

// Published 0.3.0, Modern, same populated compactFixtures at 390px minus 12px per edge.
const reference = JSON.parse(
  fs.readFileSync(new URL("./heights-030.json", import.meta.url)),
);
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 850 },
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await setup(page);
  await page.addScriptTag({ content: resource, type: "module" });
  await page.waitForFunction(() => window.nacreGlassPlus?.compact);
  const faults = await page.evaluate(async (reference) => {
    const problems = [];
    const check = (test, why) => {
      if (!test) problems.push(why);
    };
    const fit = (n) =>
      n.offsetWidth > 0 &&
      n.scrollWidth <= n.clientWidth + 1 &&
      n.scrollHeight <= n.clientHeight + 1;
    const draw = async (type, layout, width, extra = {}) => {
      main.replaceChildren();
      main.style.cssText = `width:${width}px;display:block;padding:0`;
      const el = await mount(type, { layout, design: "modern", ...extra });
      await new Promise(requestAnimationFrame);
      return el;
    };
    for (const layout of ["normal", "compact"]) {
      for (const { original, type } of catalog.cards) {
        const el = await draw(original, layout, 366),
          slug = type.slice(11, -5),
          h = el.offsetHeight;
        const budget = reference[slug][layout];
        check(h > 0 && h < budget, `${layout} ${slug}: ${h}px vs ${budget}px`);
        if (layout === "compact") {
          const cap = {
            room: 130,
            "temperature-humidity": 185,
            "luma-control": 146,
          }[slug];
          if (cap) check(h <= cap, `${slug} ${h} exceeds Slim target`);
        }
      }
      for (const [width, name] of [
        [65, "Hol"],
        [76, "Baie"],
        [83, "Birou"],
        [96, "Living"],
        [164, "Dormitor"],
        [366, "Living"],
      ]) {
        const e = await draw("ha-chips-orbit-card", layout, width, {
          chips: [{ name, entity: "light.example", show_state: false }],
        });
        const r = e.shadowRoot,
          b = r.querySelector(".chip"),
          txt = r.querySelector(".chip-name"),
          target = layout === "compact" ? 44 : 48;
        check(
          e.offsetHeight === target &&
            b.offsetHeight === target &&
            b.offsetWidth <= width,
          `${width} ${layout} chip height ${e.offsetHeight}/${b.offsetHeight}`,
        );
        check(
          Math.round(parseFloat(getComputedStyle(b, "::before").height)) ===
            target - 12,
          `painted shell ${width} ${layout}`,
        );
        check(
          fit(txt) &&
            txt.textContent === name &&
            getComputedStyle(txt).whiteSpace === "nowrap",
          `${width} ${name} clipped`,
        );
        check(
          !r.querySelector(".chip-state").offsetWidth,
          "show_state ignored",
        );
        check(
          getComputedStyle(r.querySelector("ha-card")).backgroundImage ===
            "none",
          "outer panel",
        );
      }
      const multi = await draw("ha-chips-orbit-card", layout, 164);
      const boxes = [...multi.shadowRoot.querySelectorAll(".chip")].map((e) =>
        e.getBoundingClientRect(),
      );
      check(
        boxes.length === 3 &&
          boxes.every(
            (r, i) =>
              r.width > 0 &&
              r.right <= 165 &&
              (!i ||
                r.top >= boxes[i - 1].bottom ||
                r.left >= boxes[i - 1].right),
          ),
        "chip wrapping",
      );
      for (const width of [164, 296, 366]) {
        const room = await draw("ha-room-orbit-card", layout, width, {
          title: "Bucătărie și sufragerie · camera de familie",
          entity_3: "switch.example",
          entity_4: "light.example",
        });
        const r = room.shadowRoot,
          frame = r.querySelector("ha-card").getBoundingClientRect();
        const buttons = [...r.querySelectorAll(".quick,.room-icon")].filter(
          (n) => n.offsetWidth,
        );
        check(
          buttons.length === 5 &&
            buttons.every(
              (n) =>
                n.offsetHeight >= 44 &&
                n.getBoundingClientRect().right <= frame.right + 1,
            ),
          `room buttons ${layout}/${width}`,
        );
        const art = r.querySelector(".lc-art")?.getBoundingClientRect();
        const scenes = [
          ...r.querySelector(".lc-art")?.shadowRoot?.querySelectorAll(".interior-scene"),
        ];
        check(
          scenes.length === 1 && scenes[0].dataset.room === "kitchen",
          `room scene follows the title ${layout}/${width}`,
        );
        check(
          art &&
            art.width >= frame.width * 0.95 &&
            getComputedStyle(r.querySelector(".lc-art")).position ===
              "absolute",
          `room art is a full background ${layout}/${width}`,
        );
        const e = await draw("temperature-humidity-card", layout, width);
        const values = [...e.shadowRoot.querySelectorAll(".metric-value")];
        check(
          values.length === 2 && values.every(fit),
          `measurements ${layout}/${width}`,
        );
        if (width >= 296) {
          // Atelier stacks the temperature hero above the humidity row.
          // Both values must stay readable and must never intersect.
          const [a, b] = values.map((v) => v.getBoundingClientRect());
          check(
            a.right <= b.left || a.bottom <= b.top || b.right <= a.left || b.bottom <= a.top,
            `measurements overlap ${layout}/${width}`,
          );
        }
      }
    }
    check(!calls.length, "render sent a service call");
    return problems;
  }, reference);
  assert.deepEqual([...errors, ...faults], []);
  console.log(
    "Slim: 74 height comparisons, 12 single-chip slots, wrapping, long Room names, four shortcuts and paired readings passed.",
  );
} finally {
  await browser.close();
}
