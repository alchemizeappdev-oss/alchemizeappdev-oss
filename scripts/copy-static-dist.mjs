import { copyFileSync, cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const dist = join(root, "dist");

const files = ["shared.jsx", "app.jsx", "sections.jsx", "views.jsx", "styles.css"];
const dirs = ["assets", "screenshots"];

if (!existsSync(dist)) {
  throw new Error("dist/ does not exist. Run vite build first.");
}

for (const file of files) {
  const source = join(root, file);
  if (existsSync(source)) {
    copyFileSync(source, join(dist, file));
  }
}

for (const dir of dirs) {
  const source = join(root, dir);
  if (existsSync(source)) {
    mkdirSync(join(dist, dir), { recursive: true });
    cpSync(source, join(dist, dir), { recursive: true });
  }
}

console.log("Copied static runtime files into dist.");
