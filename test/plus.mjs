import assert from "node:assert/strict";
import { chromium } from "playwright";
import { setup, suite, resource, baseline } from "./plus-fixtures.mjs";
const browser = await chromium.launch({ executablePath: process.env.CHROME });
const errors = [];
try {
  for (const order of ["solo", "before", "after"]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 850 },
      hasTouch: true,
    });
    page.on("pageerror", (e) => errors.push(e.message));
    await setup(page);
    for (const src of order === "solo"
      ? [resource]
      : order === "before"
        ? [resource, baseline]
        : [baseline, resource]) {
      await page.addScriptTag({ content: src, type: "module" });
      await page.waitForFunction(
        (key) => !!window[key]?.compact,
        src === resource ? "nacreGlassPlus" : "orbitLovelace",
        { timeout: 5000 },
      );
    }
    const checks = await page.evaluate(async (order) => {
      const failures = [];
      const check = (test, msg) => {
        if (!test) failures.push(msg);
      };
      const tags = customCards.map((card) => card.type);
      check(
        tags.length === (order === "solo" ? 45 : 82) &&
          new Set(tags).size === tags.length,
        "picker " + tags.length,
      );
      check(
        !nacreGlassPlus.errors.length &&
          !Object.keys(nacreGlassPlus.skipped).length,
        "plus errors",
      );
      for (const [oldName, newName] of [
        ["ha-orbit-chips-editor", "nacre-plus-chips-editor"],
        ["hp-printer-card-editor", "nacre-plus-hp-printer-card-editor"],
        ["unifi-orbit-card-editor", "nacre-plus-unifi-card-editor"],
        ["orbit-compact-config-editor", "nacre-plus-layout-editor"],
      ]) {
        const before = customElements.get(oldName),
          after = customElements.get(newName);
        check(
          !!after &&
            after !== before &&
            (order === "solo" ? !before : !!before),
          newName + " editor isolation",
        );
      }
      if (order !== "solo")
        check(
          !orbitLovelace.errors.length &&
            !Object.keys(orbitLovelace.skipped).length,
          "orbit errors",
        );
      for (const { original, type, name } of catalog.cards) {
        const C = customElements.get(type),
          originalClass = customElements.get(original);
        check(
          !!C &&
            C !== originalClass &&
            (order === "solo" ? !originalClass : !!originalClass),
          type + " registry",
        );
        check(
          customCards.find((c) => c.type === type)?.name ===
            "Nacre Glass Plus · " + name,
          type + " picker",
        );
        check(typeof C.getStubConfig === "function", type + " stub");
        if (type.startsWith("nacre-plus-unifi"))
          check(!!C.getStubConfig().auto_discover, type + " UniFi defaults");
        if (C.getConfigForm) {
          const fields = C.getConfigForm().schema.map((s) => s.name);
          for (const key of ["layout", "design", "satin", "glow"])
            check(
              fields.filter((f) => f === key).length === 1,
              type + " " + key,
            );
          if (originalClass) {
            const schema = JSON.stringify(
              originalClass.getConfigForm().schema,
            ).replace(
              /"default":"(Alerts|Battery|Scenes) Orbit"/g,
              '"default":"$1"',
            );
            check(
              JSON.stringify(C.getConfigForm().schema) === schema,
              type + " schema",
            );
          }
        } else {
          const editor = await C.getConfigElement();
          document.querySelector("aside").append(editor);
          editor.setConfig({
            type: "custom:" + type,
            ...compactConfigs[original],
            layout: "compact",
            design: "modern",
          });
          editor.hass = compactHass;
          await new Promise(requestAnimationFrame);
          const child = editor.shadowRoot?.querySelector(
            "nacre-plus-layout-editor",
          );
          check(
            editor.localName === "nacre-plus-design-editor" && child,
            type + " nested editor",
          );
          if (type === "nacre-plus-chips-card")
            check(
              !!child?.shadowRoot?.querySelector("nacre-plus-chips-editor"),
              type + " isolated chips editor",
            );
          let changed;
          editor.addEventListener("config-changed", (e) => {
            changed = e.detail.config;
          });
          const select = child?.shadowRoot?.querySelector("select");
          if (select) {
            select.value = "normal";
            select.dispatchEvent(new Event("change", { bubbles: true }));
            check(
              changed?.layout === "normal" &&
                changed.design === "modern" &&
                changed.type === "custom:" + type,
              type + " editor event",
            );
          } else check(false, type + " layout selector");
          editor.remove();
        }
      }
      const alias = document.createElement(
        "nacre-plus-living-temperature-card",
      );
      alias.setConfig({ ...compactConfigs["temperature-humidity-card"] });
      alias.hass = compactHass;
      main.append(alias);
      check(!!alias.shadowRoot.querySelector("ha-card"), "alias");
      alias.remove();
      check(calls.length === 0, "unexpected service");
      return failures;
    }, order);
    assert.deepEqual(checks, []);
    console.log("37 types, schemas, editors, legacy alias:", order);
    if (order === "before") {
      const liquid = await page.evaluate(async () => {
        const el = await mount("ha-temperature-orbit-card", {
          show_graph: false,
        });
        const reading = el.shadowRoot.querySelector(".readout .reading");
        const wait = async () => {
          for (let n = 0; n < 60 && !reading.hasAttribute("data-ng-value"); n++)
            await new Promise(requestAnimationFrame);
          return reading.style.getPropertyValue("--ng-number");
        };
        const first = await wait();
        function report(value) {
          const id = "sensor.temperature";
          el.hass = {
            ...compactHass,
            states: {
              ...compactHass.states,
              [id]: { ...compactHass.states[id], state: value },
            },
          };
        }
        report("-2.5");
        await new Promise(requestAnimationFrame);
        const changed = await wait();
        report("unavailable");
        await new Promise(requestAnimationFrame);
        const clear =
          !reading.hasAttribute("data-ng-value") &&
          !reading.style.getPropertyValue("--ng-number");
        el.remove();
        report("7");
        main.append(el);
        const back = await wait();
        el.remove();
        return [
          !!first,
          !!changed && first !== changed,
          clear,
          !!back && back !== changed,
        ];
      });
      assert.deepEqual(liquid, [true, true, true, true]);
      for (const [width, layout, design] of [
        [390, "normal", "classic"],
        [390, "compact", "modern"],
        [960, "normal", "modern"],
        [960, "compact", "classic"],
      ]) {
        await page.setViewportSize({ width, height: 900 });
        const failures = await page.evaluate(
          async ({ layout, design }) => {
            const issues = [];
            for (const { original, type } of catalog.cards) {
              const opts = {
                layout,
                design,
                glow: design === "modern",
                satin: layout === "compact",
              };
              const a = await mount(original, opts, true),
                b = await mount(original, opts);
              const signature = (el) =>
                Array.from(
                  el.shadowRoot.querySelectorAll(
                    "button,input,select,a,textarea,[role=button]",
                  ),
                  (n) => [
                    n.localName,
                    n.type,
                    n.dataset.action,
                    n.dataset.step,
                    n.disabled,
                    n.hidden,
                    n.getClientRects().length > 0,
                  ],
                );
              const next = signature(b);
              // Lucent also exposes brightness with the advanced light panel closed.
              // Compare all inherited controls, not this additional range (tested separately).
              if (
                type === "nacre-plus-luma-control-card" &&
                b.shadowRoot.querySelector(".lc-dimmer input")
              ) {
                const controls = [
                  ...b.shadowRoot.querySelectorAll(
                    "button,input,select,a,textarea,[role=button]",
                  ),
                ];
                next.splice(
                  controls.indexOf(
                    b.shadowRoot.querySelector(".lc-dimmer input"),
                  ),
                  1,
                );
              }
              if (JSON.stringify(signature(a)) !== JSON.stringify(next))
                issues.push(type + " controls");
              const node = (el) =>
                el.shadowRoot.querySelector(
                  type.endsWith("-chips-card")
                    ? ".chip"
                    : type.endsWith("-title-card")
                      ? ".title-icon"
                      : "ha-card",
                );
              const prop = (el) =>
                getComputedStyle(
                  node(el),
                  type.endsWith("-chips-card") ? "::before" : null,
                );
              if (
                !prop(b).backdropFilter.includes("blur(22px)") ||
                prop(a).backdropFilter === prop(b).backdropFilter
              )
                issues.push(type + " glass");
              if (
                !b.shadowRoot.querySelector("ha-card") ||
                b.getBoundingClientRect().height < 12
              )
                issues.push(type + " empty");
              if (b.scrollWidth > Math.max(a.scrollWidth, b.clientWidth) + 1)
                issues.push(type + " overflow");
              if (a.shadowRoot.querySelector("[data-ng-value]"))
                issues.push(type + " leaked style");
              main.replaceChildren();
            }
            if (calls.length) issues.push("unexpected service");
            return issues;
          },
          { layout, design },
        );
        assert.deepEqual(
          failures,
          [],
          `${width} ${layout} ${design}: ${failures}`,
        );
        console.log(
          "37 paired render/command surfaces:",
          width,
          layout,
          design,
        );
      }
    }
    await page.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
