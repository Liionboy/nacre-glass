import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
const manifest = JSON.parse(fs.readFileSync("hacs.json"));
assert.equal(manifest.filename, "nacre-glass.js");
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const p = await browser.newPage({ hasTouch: true });
  const errors = [];
  p.on("pageerror", (err) => errors.push(err.message));
  p.on("request", (req) => {
    if (!req.url().startsWith("file:")) errors.push(req.url());
  });
  await p.goto(new URL("../demo.html", import.meta.url).href);
  assert.equal(await p.evaluate(() => customCards.filter(c=>!c.type.startsWith('nacre-plus-')).length), 8);
  assert.equal(await p.evaluate(() => customCards.length),45);
  assert.deepEqual(
    await p.evaluate(() => configs.map((c) => c.type)),
    JSON.parse(
      fs.readFileSync("examples/dashboard.yaml"),
    ).views[0].sections.flatMap((s) => s.cards.map((c) => c.type)),
  );
  for (const width of [320, 360, 390, 430, 768, 1024, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    const failures = await p.evaluate(() => {
      const fail = [];
      if (document.documentElement.scrollWidth > innerWidth)
        fail.push("page overflow");
      for (const el of mounts) {
        const box = el.getBoundingClientRect();
        const root = el.shadowRoot;
        if (
          box.height < 170 ||
          box.right > innerWidth ||
          box.left < 0 ||
          root.querySelector("ha-card").scrollWidth < 140
        )
          fail.push(el.localName);
        for (const node of root.querySelectorAll("button:not([hidden])")) {
          const b = node.getBoundingClientRect();
          if (
            b.width < 44 ||
            b.height < 44 ||
            !node.getAttribute("aria-label") ||
            b.right > box.right + 1 ||
            b.left < box.left - 1
          )
            fail.push(el.localName + " target");
        }
        if (["nacre-gauge-card", "nacre-climate-card"].includes(el.localName)) {
          const dial = root.querySelector(".art g").getBoundingClientRect();
          if (dial.right > box.right - 1 || dial.left < box.left)
            fail.push("cropped dial");
        }
        if (innerWidth >= 390)
          for (const sel of [".name", ".detail", ".value"]) {
            const n = root.querySelector(sel);
            if (n.scrollWidth > n.clientWidth + 1)
              fail.push(el.localName + " " + sel + " clipped");
          }
      }
      return fail;
    });
    assert.deepEqual(failures, [], `width ${width}: ${failures}`);
  }
  console.log(
    "56 responsive mounts, touch sizes, labels and desktop / phone bounds",
  );
  let readingChecks = 0;
  for (const width of [320, 360, 390, 430, 600, 850, 1024, 1440]) {
    await p.setViewportSize({ width, height: 900 });
    const result = await p.evaluate(() => {
      const failures = [];
      let total = 0;
      const samples = [
        [0, "-12.5", "°F"],
        [1, "22.60", "°C"],
        [1, "-0.8", "°C"],
        [3, "0", "°C"],
        [5, "1.28", "kW"],
        [5, "987.65", "kW"],
        [5, "-0.04", "kW"],
        [5, "0.00001234", "kW"],
        [6, "100", "%"],
        [6, "48.3", "%"],
        [6, "0", "%"],
      ];
      for (const [i, value, unit] of samples) {
        const el = mounts[i],
          id = configs[i].entity,
          source = states[id];
        const attributes = {
          ...source.attributes,
          temperature: +value,
          current_temperature: +value,
          temperature_unit: unit,
          unit_of_measurement: unit,
        };
        for (const language of ["en", "ro"]) {
          const current = {
            ...source,
            attributes,
            state: [0, 3].includes(i) ? source.state : value,
          };
          el.hass = {
            ...hass,
            locale: { language },
            states: { ...states, [id]: current },
          };
          const expected = language === "ro" ? value.replace(".", ",") : value;
          const face = el.$(".digits"),
            group = face.querySelector("g"),
            box = el.$(".value"),
            badge = el.$("small");
          const reason = (msg) =>
            failures.push(`${el.localName} ${expected} ${msg}`);
          if (
            el.$(".num").textContent !== expected ||
            badge.textContent !== unit ||
            !el.info.getAttribute("aria-label").includes(expected + unit)
          )
            reason("text or accessibility");
          if (
            box.scrollWidth > box.clientWidth + 1 ||
            box.scrollHeight > box.clientHeight + 1
          )
            reason("clipped reading");
          if (value.length > 7) {
            if (
              !box.hasAttribute("data-long") ||
              face.getBoundingClientRect().width
            )
              reason("long fallback");
          } else {
            const bounds = face.getBoundingClientRect(),
              ink = group.getBoundingClientRect(),
              u = badge.getBoundingClientRect();
            // Study A's original Liquid height in CSS pixels, at this same card width.
            const width = el.getBoundingClientRect().width;
            const study =
              width < 270
                ? Math.min(48, Math.max(30, width * 0.23))
                : Math.min(57, Math.max(34, width * 0.195));
            if (
              !box.hasAttribute("data-liquid") ||
              Math.abs(bounds.height - study * 0.8) > 0.05
            )
              reason("Liquid scale");
            for (const [index, digit] of Array.from(group.children).entries()) {
              if (
                digit.dataset.mark !== expected[index] ||
                digit.childElementCount !== 6
              )
                reason("wrong mark or missing Liquid layer");
              const stroke = digit.children[1];
              const center = stroke.getBoundingClientRect();
              const scale = stroke.getScreenCTM().a;
              const radius =
                (Number(stroke.getAttribute("stroke-width")) * scale) / 2;
              if (
                center.left - radius < bounds.left - 0.1 ||
                center.right + radius > bounds.right + 0.1 ||
                center.top - radius < bounds.top - 0.1 ||
                center.bottom + radius > bounds.bottom + 0.1
              )
                reason("Liquid stroke cropped");
            }
            if (
              face.dataset.reading !== expected ||
              group.childElementCount !== expected.length
            )
              reason("missing digit");
            if (
              ink.height < 14 ||
              ink.left < bounds.left ||
              ink.right > bounds.right ||
              ink.top < bounds.top ||
              ink.bottom > bounds.bottom
            )
              reason("glyph size or crop");
            if (
              u.left < ink.right ||
              u.right > el.getBoundingClientRect().right ||
              u.height < 16
            )
              reason("unit overlap");
            if (i !== 0 && i !== 5 && el.clientWidth < 270) {
              const illustration = el.$(".art").getBoundingClientRect();
              if (
                illustration.bottom > ink.top &&
                illustration.left < ink.right
              )
                reason("art overlap");
            }
          }
          total++;
        }
        // Restore the demo's immutable state snapshot, never its mutable fixture store.
        el.hass = { ...hass, states: { ...states } };
      }
      return { total, failures };
    });
    assert.deepEqual(
      result.failures,
      [],
      `reading bounds at ${width}: ${result.failures}`,
    );
    readingChecks += result.total;
  }
  console.log(
    `${readingChecks} reading checks: EN/RO, glyph bounds, units, negatives, decimals and long precision`,
  );
  await p.setViewportSize({ width: 390, height: 850 });
  await p.locator("nacre-room-card .info").tap();
  assert.match(
    await p.locator("dialog p").textContent(),
    /sensor.living_temperature/,
  );
  await p.locator("dialog button").tap();
  await p.locator("#theme").tap();
  assert.equal(
    await p.locator("nacre-weather-card ha-card").getAttribute("data-sky"),
    "night",
  );
  await p.locator("nacre-light-card .action").tap();
  await p.waitForFunction(() => states["light.pendant"].state === "off");
  await p.locator("nacre-light-card .action").press("Enter");
  await p.waitForFunction(() => states["light.pendant"].state === "on");
  await p.clock.install();
  console.log(
    await p.evaluate(async () => {
      const check = (v, msg) => {
        if (!v) throw Error(msg);
      };
      const bad = (fn) => {
        let threw = false;
        try {
          fn();
        } catch {
          threw = true;
        }
        check(threw, "expected config rejection");
      };
      let count = 0;
      for (const [i, el] of mounts.entries()) {
        const cfg = configs[i],
          root = el.shadowRoot,
          frame = root.querySelector("ha-card"),
          info = root.querySelector(".info");
        const fields = el.constructor.getConfigForm().schema;
        check(
          fields[0].selector.entity.filter.domain === cfg.entity.split(".")[0],
          "wrong domain",
        );
        bad(() => el.setConfig({ ...cfg, entity: "script.fake" }));
        bad(() => el.setConfig({ ...cfg, tint: "url(test)" }));
        for (const finish of ["frost", "pearl", "solid"])
          for (const tint of [
            "auto",
            "ice",
            "peach",
            "honey",
            "mint",
            "lilac",
            "rose",
          ]) {
            el.setConfig({
              ...cfg,
              tint,
              finish,
              name: "<img src=x onerror=alert()>",
            });
            check(
              root.querySelector(".name").textContent.startsWith("<img") &&
                !root.querySelector("img"),
              "config injection",
            );
            check(
              frame.dataset.finish === finish &&
                getComputedStyle(frame)
                  .getPropertyValue("--a")
                  .trim()
                  .startsWith("#"),
              "glass styles",
            );
            count++;
          }
        el.setConfig(cfg);
        const prev = states[cfg.entity];
        for (const state of ["unavailable", "unknown", null]) {
          if (state) update(cfg.entity, state);
          else {
            delete states[cfg.entity];
            refresh();
          }
          check(
            root.querySelector(".num").textContent === "—" &&
              root.querySelector(".action").hidden,
            "stale state " + i,
          );
        }
        states[cfg.entity] = prev;
        refresh();
        check(
          info === root.querySelector(".info") &&
            frame === root.querySelector("ha-card"),
          "DOM replaced",
        );
        el.hass = { ...hass, connected: false };
        check(
          root.querySelector(".detail").textContent === "Deconectat" &&
            root.querySelector(".action").hidden,
          "offline",
        );
        refresh();
      }
      const gauge = mounts[6];
      bad(() => gauge.setConfig({ ...configs[6], max: 0 }));
      update("sensor.humidity", "125");
      check(
        gauge.frame.style.getPropertyValue("--fill") === "100" &&
          gauge.$(".num").textContent === "125",
        "clamp geometry only",
      );
      const calls = [];
      hass.callService = async (...args) => {
        calls.push(args);
      };
      for (const [i, original, target, svc] of [
        [2, "on", "off", "turn_off"],
        [2, "off", "on", "turn_on"],
        [4, "playing", "paused", "media_pause"],
        [4, "paused", "playing", "media_play"],
        [7, "on", "off", "turn_off"],
        [7, "off", "on", "turn_on"],
      ]) {
        const el = mounts[i],
          cfg = configs[i],
          before = calls.length;
        update(cfg.entity, original);
        el.setConfig({ ...cfg, read_only: true });
        await el.send();
        check(el.action.hidden && calls.length === before, "read only");
        el.setConfig(cfg);
        el.action.click();
        el.action.click();
        await Promise.resolve();
        check(
          el.action.disabled &&
            calls.length === before + 1 &&
            JSON.stringify(calls.at(-1)) ===
              JSON.stringify([
                cfg.entity.split(".")[0],
                svc,
                { entity_id: cfg.entity },
              ]),
          "wrong or duplicate command " + svc,
        );
        check(states[cfg.entity].state === original, "optimism");
        update(cfg.entity, target);
        check(!el.action.disabled && !el.job, "acknowledgement");
      }
      const el = mounts[2];
      el.hass = { ...hass, services: {} };
      check(el.action.hidden, "missing service");
      refresh();
      states["media_player.studio"] = {
        ...states["media_player.studio"],
        attributes: { supported_features: 0 },
      };
      refresh();
      check(mounts[4].action.hidden, "missing feature");
      hass.callService = async () => {
        throw Error("private details");
      };
      refresh();
      await el.send();
      check(
        el.$(".status").textContent === "Comandă eșuată" && !el.job,
        "rejection",
      );
      let reject;
      hass.callService = () => new Promise((_, no) => (reject = no));
      refresh();
      const pending = el.send();
      el.setConfig({ ...configs[2], entity: "light.other" });
      reject(Error());
      await pending;
      check(!el.job && !el.$(".status").textContent, "stale reply");
      el.setConfig(configs[2]);
      window.timeoutCalls = 0;
      hass.callService = () => {
        window.timeoutCalls++;
        return new Promise(() => {});
      };
      refresh();
      el.action.click();
      return `${count} finishes/tints, 8 forms, 6 commands, unavailable, missing, offline, validation, injection, state identity, More Info, service guards and failure paths`;
    }),
  );
  await p.clock.fastForward(15100);
  assert.deepEqual(
    await p.evaluate(() => [
      window.timeoutCalls,
      mounts[2].job,
      mounts[2].$(".status").textContent,
    ]),
    [1, null, "Stare neconfirmată"],
  );
  assert.deepEqual(errors, []);
  console.log(
    "15 s timeout, no automatic retry; no external requests or page errors",
  );
} finally {
  await browser.close();
}
