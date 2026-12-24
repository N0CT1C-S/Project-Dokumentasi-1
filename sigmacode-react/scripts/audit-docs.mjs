import fs from "node:fs";
import path from "node:path";

const catalogDir = "src/data/catalogs";
const files = fs.readdirSync(catalogDir).filter((f) => f.endsWith(".js")).sort();

const byCategory = new Map();
const byLevel = new Map();
const ids = new Map();
const slugs = new Map();
const titles = new Map();
let mdnHits = 0;

for (const file of files) {
  const full = path.join(catalogDir, file);
  const text = fs.readFileSync(full, "utf8");
  if (/developer\.mozilla\.org/i.test(text)) {
    mdnHits += 1;
    console.log("MDN_DETECTED:", full);
  }
  const fieldValues = (key) =>
    [...text.matchAll(new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']+)["']`, "g"))].map((m) => m[1]);
  const catMatches = fieldValues("category");
  const lvlMatches = fieldValues("level");
  const idMatches = fieldValues("id");
  const slugMatches = fieldValues("slug");
  const titleMatches = fieldValues("title");

  for (const c of catMatches) byCategory.set(c, (byCategory.get(c) || 0) + 1);
  for (const l of lvlMatches) byLevel.set(l, (byLevel.get(l) || 0) + 1);
  for (const id of idMatches) ids.set(id, (ids.get(id) || 0) + 1);
  for (const s of slugMatches) slugs.set(s, (slugs.get(s) || 0) + 1);
  for (const t of titleMatches) titles.set(t, (titles.get(t) || 0) + 1);
}

const dups = (map) => [...map.entries()].filter(([, n]) => n > 1);
console.log("FILES:", files.join(", "));
console.log("TOTAL_CATALOG_ARTICLES:", [...byCategory.values()].reduce((a, b) => a + b, 0));
console.log("BY_CATEGORY:");
for (const [k, v] of [...byCategory.entries()].sort()) {
  console.log(`  ${k}: ${v}`);
}
console.log("BY_LEVEL:");
for (const [k, v] of [...byLevel.entries()].sort()) {
  console.log(`  ${k}: ${v}`);
}
console.log("DUP_IDS:", dups(ids));
console.log("DUP_SLUGS:", dups(slugs));
console.log("DUP_TITLES:", dups(titles));
console.log("MDN_FILES:", mdnHits);
