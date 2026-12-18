import { chromium } from "playwright";
import fs from "node:fs";
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const p = await browser.newPage();
  p.on("pageerror", (err) => {
    throw err;
  });
  await p.goto(new URL("../demo.html", import.meta.url).href);
  for (const [width, height, file] of [
    [1160, 810, "desktop"],
    [390, 850, "phone"],
  ]) {
    await p.setViewportSize({ width, height });
    await p.screenshot({ path: `docs/${file}.png`, fullPage: true });
  }
  await p.setViewportSize({ width: 1920, height: 1200 });
  await p.locator("main").evaluate((el) => (el.hidden = true));
  await p
    .locator("div#wall")
    .screenshot({ path: "docs/silk.jpg", quality: 94 });
  const cards = await p.evaluate(() => configs);
  fs.writeFileSync(
    "examples/dashboard.yaml",
    JSON.stringify(
      {
        title: "Nacre Glass",
        views: [
          {
            title: "Nacre",
            path: "nacre",
            type: "sections",
            max_columns: 2,
            sections: [
              { type: "grid", cards: [cards[0], cards[1], cards[2]] },
              {
                type: "grid",
                cards: [
                  ...cards.slice(3, 7),
                  { ...cards[7], grid_options: { columns: 12 } },
                ],
              },
            ],
          },
        ],
      },
      null,
      2,
    ) + "\n",
  );
} finally {
  await browser.close();
}
