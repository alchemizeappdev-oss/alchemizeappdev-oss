import { defineConfig } from "vite";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";

const htmlInputs = Object.fromEntries(
  readdirSync(".", { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
    .map((entry) => [entry.name.replace(/\.html$/, ""), resolve(entry.name)])
);

export default defineConfig({
  base: "./",
  appType: "mpa",
  build: {
    rollupOptions: {
      input: htmlInputs
    }
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: false
  },
  preview: {
    host: "0.0.0.0",
    port: 4173
  }
});
