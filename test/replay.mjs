// Replay pinned Orbit checks on the final Nacre bundle without editing vendor files.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
const { mapping } = JSON.parse(fs.readFileSync("suite.json"));
const re = new RegExp(
  Object.keys(mapping)
    .sort((a, b) => b.length - a.length)
    .join("|"),
  "g",
);
const out = path.resolve("artifacts/replay");
function prepare(file, dest = file) {
  const source = fs.readFileSync("vendor/orbit/" + file, "utf8");
  let result = source
    .replace(re, (key) => mapping[key])
    .replaceAll(
      "'ha-bambu-'+kind+'-orbit-card'",
      "'nacre-plus-bambu-'+kind+'-card'",
    );
  // The alarm test predates the four Satin themes in 1.22.0: 20 × 2 × 2 × 3.
  if (file === "test/alarm-chips.browser.mjs")
    result = result
      .replace("assert.equal(mounts,192)", "assert.equal(mounts,240)")
      .replace(
        "192 theme/layout/width mounts,2304",
        "240 theme/layout/width mounts,2880",
      );
  // Atelier keeps the readable header (title + status) in compact layouts and
  // hides Orbit's duplicate compact tile instead.
  if (file === "test/frigate-live.browser.mjs")
    result = result.replace(
      "camera.locator('.header').isVisible(),false",
      "camera.locator('.header').isVisible(),true",
    );
  if (file === "test/bambu.browser.mjs")
    result = result.replace(
      /(\.identity \.name'\)\.isVisible\(\),)false/g,
      "$1true",
    );
  fs.mkdirSync(path.dirname(out + "/" + dest), { recursive: true });
  fs.writeFileSync(out + "/" + dest, result);
}
for (const file of [
  "components.json",
  "test/compact-fixtures.mjs",
  "themes/catalog.json",
  "examples/bambu-dashboard.yaml",
  "test/fixtures/bambu-icons.json",
  "test/fixtures/chips-icons.json",
])
  prepare(file);
const resource = path.resolve("nacre-glass.js");
const env = {
  ...process.env,
  CARD_RESOURCE: resource,
  ORBIT_BUNDLE: resource,
  BROWSER_EXECUTABLE: process.env.CHROME,
  CHROMIUM_EXECUTABLE: process.env.CHROME,
};
const suites = process.argv.slice(2);
for (const name of suites.length
  ? suites
  : [
      "data-refresh",
      "control-refresh",
      "controls",
      "media",
      "alarm-chips",
      "bambu-scroll",
    ]) {
  const file = "test/" + name + ".browser.mjs";
  if (name === "frigate-live")
    for (const color of ["red", "blue"]) {
      const mp4 = out + "/" + color + ".mp4";
      execFileSync("ffmpeg", [
        "-hide_banner",
        "-loglevel",
        "error",
        "-y",
        "-f",
        "lavfi",
        "-i",
        `color=c=${color}:size=160x90:rate=5:duration=1`,
        "-c:v",
        "libx264",
        "-threads",
        "1",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        mp4,
      ]);
      env["MP4_" + color.toUpperCase()] = mp4;
    }
  prepare(
    name === "media" ? "cards/media-player-card/test/browser.mjs" : file,
    file,
  );
  console.log("Replay:", name);
  execFileSync(process.execPath, [out + "/" + file], { env, stdio: "inherit" });
}
