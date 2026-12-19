import fs from "node:fs";
import { compactFixtures } from "../vendor/orbit/test/compact-fixtures.mjs";
export const suite = JSON.parse(fs.readFileSync("suite.json"));
export const resource = fs.readFileSync("nacre-glass.js", "utf8");
export const baseline = fs.readFileSync(
  "vendor/orbit/dist/orbit-lovelace.js",
  "utf8",
);
const icons = {};
for (const name of ["chips", "bambu", "modern", "modern-suite"])
  Object.assign(
    icons,
    JSON.parse(
      fs.readFileSync(`vendor/orbit/test/fixtures/${name}-icons.json`),
    ),
  );
export async function setup(page) {
  await page.route("**/*", (route) => route.abort());
  await page.setContent(`<meta name="viewport" content="width=device-width,initial-scale=1"><style>
  body{font:14px Arial,sans-serif;background:#141a36 url(data:image/jpeg;base64,${fs.readFileSync("docs/silk.jpg").toString("base64")}) center/cover fixed;margin:0;color:white}main{display:grid;align-items:start;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr));padding:14px}main>*{min-width:0}ha-card{display:block}button{font:inherit}</style><main></main><aside></aside>`);
  await page.evaluate(
    ({ icons, suite }) => {
      window.catalog = suite;
      window.main = document.querySelector("main");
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
              "display:grid;place-items:center;aspect-ratio:16/9;background:#38485b;color:#dde5ed;font:12px system-ui";
            this.textContent = "Synthetic camera preview";
          }
        },
      );
      window.mount = async (type, extra = {}, original = false) => {
        const el = document.createElement(
          original ? type : catalog.mapping[type],
        );
        el.setConfig({ ...compactConfigs[type], ...extra });
        el.hass = compactHass;
        main.append(el);
        if (el.updateComplete) await el.updateComplete;
        await new Promise(requestAnimationFrame);
        return el;
      };
    },
    { icons, suite },
  );
  await page.evaluate(compactFixtures);
  await page.evaluate(() => {
    compactHass.states["sensor.temperature"].attributes.device_class =
      "temperature";
    compactHass.states["sensor.queries"].attributes.unit_of_measurement = "";
    compactHass.formatEntityState = (s) =>
      s.state +
      (s.attributes.unit_of_measurement
        ? " " + s.attributes.unit_of_measurement
        : "");
  });
}
