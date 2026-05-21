import { existsSync, readdirSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const root = process.cwd();
const ignoredDirs = new Set([".git", "node_modules", "dist"]);
const maxGitHubFileSize = 95 * 1024 * 1024;
const localRefPattern = /\b(?:href|src|poster)=["']([^"']+)["']/gi;
const requiredFiles = [
  "index.html",
  "styles.css",
  "shared.jsx",
  ".github/workflows/ci.yml",
  ".github/workflows/codeql.yml",
  ".github/dependabot.yml",
  "SECURITY.md"
];

const failures = [];

function walk(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      return ignoredDirs.has(entry.name) ? [] : walk(fullPath);
    }
    return [fullPath];
  });
}

function isExternalRef(ref) {
  return /^(?:https?:)?\/\//i.test(ref)
    || /^(?:mailto|tel|data|blob|javascript):/i.test(ref)
    || ref.startsWith("#")
    || ref.startsWith("{{");
}

function cleanRef(ref) {
  return decodeURIComponent(ref.split("#")[0].split("?")[0]).replace(/^\.\//, "");
}

for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) {
    failures.push(`Missing required file: ${file}`);
  }
}

for (const file of walk(root)) {
  const relative = normalize(file.slice(root.length + 1)).replaceAll("\\", "/");
  const size = statSync(file).size;
  if (size > maxGitHubFileSize) {
    failures.push(`File is too large for normal GitHub storage: ${relative}`);
  }

  if (extname(file) !== ".html" || relative.startsWith("docs/archive/")) {
    continue;
  }

  const html = await import("node:fs").then((fs) => fs.readFileSync(file, "utf8"));
  if (!html.includes('<div id="root">')) {
    failures.push(`${relative} is missing the React root node`);
  }

  for (const match of html.matchAll(localRefPattern)) {
    const ref = match[1].trim();
    if (isExternalRef(ref)) {
      continue;
    }
    const cleaned = cleanRef(ref);
    if (!cleaned || cleaned.endsWith("/")) {
      continue;
    }
    const target = join(root, cleaned);
    if (!existsSync(target)) {
      failures.push(`${relative} references missing local asset: ${ref}`);
    }
  }
}

if (failures.length > 0) {
  console.error("Static validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Static validation passed.");
