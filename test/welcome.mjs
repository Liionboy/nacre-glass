import assert from "node:assert/strict";
import { chromium } from "playwright";
import { setup, resource } from "./plus-fixtures.mjs";

const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await setup(page);
  await page.addScriptTag({ content: resource, type: "module" });
  const count = await page.evaluate(async () => {
    let checks = 0;
    const type = "ha-welcome-orbit-card";
    const variants = {
      sunny: [],
      "clear-night": [],
      partlycloudy: ["cumulus"],
      cloudy: ["overcast"],
      rainy: ["overcast", "showers"],
      pouring: ["overcast", "showers", "downpour"],
      snowy: ["overcast", "flakes"],
      "snowy-rainy": ["overcast", "flakes", "showers"],
      hail: ["overcast", "hail"],
      fog: ["overcast", "mist"],
      windy: ["wind"],
      "windy-variant": ["wind", "overcast"],
      lightning: ["overcast", "bolt"],
      "lightning-rainy": ["overcast", "bolt", "showers"],
      exceptional: [],
      unavailable: [],
      unknown: [],
      "rainy-unexpected": [],
      missing: [],
    };
    for (const width of [164, 250, 296, 366, 492, 740])
      for (const layout of ["normal", "compact"])
        for (const design of ["classic", "modern"]) {
          main.replaceChildren();
          main.style.cssText = `display:block;width:${width}px;padding:0`;
          const el = await mount(type, {
            layout,
            design,
            show_time: true,
            settings_path: "/example",
            satin: true,
            glow: true,
          });
          const root = el.shadowRoot,
            art = () => root.querySelector(".lc-art"),
            layer = art(),
            stage = layer.shadowRoot;
          const check = (v, why) => {
            if (!v) throw Error(`${layout}/${design}/${width}: ${why}`);
          };
          const send = (state, sun, elevation, connected = true) => {
            const states = {
              ...compactHass.states,
              "sun.sun": { state: sun, attributes: { elevation } },
            };
            if (state === "missing") delete states["weather.example"];
            else
              states["weather.example"] = {
                ...states["weather.example"],
                state,
              };
            if (!sun) delete states["sun.sun"];
            el.hass = { ...compactHass, connection: { connected }, states };
          };
          const visible = (n) =>
            n.getBoundingClientRect().width > 0 &&
            n.getBoundingClientRect().height > 0 &&
            getComputedStyle(n).visibility !== "hidden";
          const sky = () =>
            getComputedStyle(stage.querySelector(".hearth > rect")).fill;
          const glass = () =>
            getComputedStyle(stage.querySelector('rect[x="268"]')).fill;
          const above = "above_horizon",
            below = "below_horizon";
          for (const [condition, weather] of Object.entries(variants)) {
            send(condition, above, 20);
            const button = root.querySelector(".weather"),
              frame = root.querySelector("ha-card"),
              height = frame.offsetHeight,
              day = sky(),
              panes = glass();
            for (const [sun, phase] of [
              [above, "day"],
              [below, "night"],
            ]) {
              send(condition, sun, sun === above ? 20 : -20);
              const expected = [...weather];
              if (phase === "night") expected.push("lit-path");
              if (["sunny", "clear-night", "partlycloudy"].includes(condition))
                expected.push(phase === "day" ? "solar" : "lunar");
              const drawn = [...stage.querySelectorAll(".effect")]
                .filter(visible)
                .map((n) => n.classList[1]);
              check(
                drawn.sort().join() === expected.sort().join(),
                `${condition} ${phase}: ${drawn} instead of ${expected}`,
              );
              check(
                layer === art() && layer.dataset.phase === phase && layer.inert,
                "scene replaced",
              );
              check(
                layer.offsetWidth >= frame.offsetWidth - 4 &&
                  layer.offsetHeight <= height &&
                  frame.offsetHeight === height,
                "scene bounds or height",
              );
              check(
                button === root.querySelector(".weather"),
                "sun-only update replaced button",
              );
              if (phase === "night")
                check(
                  day !== sky() && panes !== glass(),
                  "unchanged sky or windows",
                );
              if (condition === "sunny" && phase === "day") {
                const disc = stage
                  .querySelector(".solar circle")
                  .getBoundingClientRect();
                check(
                  disc.height > 0 && Math.abs(disc.width - disc.height) < 1,
                  "distorted sun",
                );
              }
              checks++;
            }
          }
          send("sunny", above, 25);
          const noon = sky();
          send("sunny", above, 2);
          check(
            layer.hasAttribute("data-horizon") && noon !== sky(),
            "horizon",
          );
          send("clear-night", undefined);
          check(
            layer.dataset.phase === "night" &&
              !layer.hasAttribute("data-horizon"),
            "clear-night fallback",
          );
          send("sunny", "unavailable");
          check(layer.dataset.phase === "day", "sunny fallback");
          send("rainy", undefined);
          check(
            layer.dataset.phase === "neutral" &&
              visible(stage.querySelector(".showers")),
            "rain without sun",
          );
          send("rainy", below, -18);
          send("rainy", below, -18, false);
          check(
            layer.dataset.phase === "neutral" &&
              layer.dataset.effects === "neutral",
            "stale offline",
          );
          send("rainy", below, -18);
          check(visible(stage.querySelector(".showers")), "reconnect");
          root.querySelector("[data-action=expand]").click();
          send("snowy", above, 9);
          check(
            !root.querySelector("nav").hidden &&
              visible(root.querySelector(".shortcut")),
            "shortcuts collapsed",
          );
          root.querySelector(".weather").click();
          check(infos.at(-1)?.entityId === "weather.example", "More Info");
          el.setConfig({ layout, design });
          check(
            art().dataset.effects === "neutral" &&
              !root.querySelector(".weather"),
            "no weather configured",
          );
          el.remove();
          check(!layer.isConnected, "detached");
          main.append(el);
          check(
            root.querySelectorAll(".lc-art").length === 1 &&
              art().dataset.phase === "day",
            "remount",
          );
        }
    if (calls.length || queries.length)
      throw Error("Unexpected HA service or query");
    return checks;
  });
  assert.deepEqual(errors, []);
  console.log(
    `Welcome: ${count} day/night weather scenes, sunrise/sunset, fallback, offline, remount, shortcuts and More Info passed.`,
  );
} finally {
  await browser.close();
}
