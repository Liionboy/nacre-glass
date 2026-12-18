import fs from "node:fs";
fs.mkdirSync("artifacts", { recursive: true });
const demo = fs.readFileSync("demo.html", "utf8");
const source = fs.readFileSync("nacre-glass.js", "utf8");
fs.writeFileSync(
  "artifacts/nacre-demo.html",
  demo.replace(
    '<script src="nacre-glass.js"></script>',
    () => `<script>${source}</script>`,
  ),
);
