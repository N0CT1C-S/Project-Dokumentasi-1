import fs from "node:fs";
import path from "node:path";

const emojiRegex = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2B50}\u{2B55}\u{203C}\u{2049}\u{2139}\u{2194}-\u{21AA}\u{25AA}\u{25AB}\u{25B6}\u{25C0}\u{25FB}-\u{25FE}\u{2934}\u{2935}\u{3030}\u{303D}\u{3297}\u{3299}\u{FE0E}\u{FE0F}\u{200D}\u{20E3}]/gu;
const entityRegex = /&#x20;|&#x(?:1[fF]|2[67])[0-9a-fA-F]+;|&#(?:12[789]\d{3}|9\d{3}|10\d{3});/g;

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(md|js|jsx|css|html)$/i.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

const files = [...walk("src"), "index.html"].filter((f) => fs.existsSync(f));
let cleanedFiles = 0;

for (const file of files) {
  const before = fs.readFileSync(file, "utf8");
  let after = before.replace(entityRegex, (m) => (m === "&#x20;" ? " " : ""));
  after = after.replace(emojiRegex, "");
  if (file.endsWith(".md")) {
    after = after
      .replace(/^(#{1,6})\s{2,}/gm, "$1 ")
      .replace(/^([-*])\s{2,}/gm, "$1 ")
      .replace(/^(\d+\.)\s{2,}/gm, "$1 ");
  }
  if (after !== before) {
    fs.writeFileSync(file, after, "utf8");
    cleanedFiles += 1;
    console.log("dibersihkan:", file);
  }
}

let remaining = 0;
for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  const hits = (text.match(emojiRegex) || []).length + (text.match(entityRegex) || []).length;
  if (hits > 0) {
    remaining += hits;
    console.log("sisa:", file, hits);
  }
}

console.log(`selesai: ${cleanedFiles} file dibersihkan, ${remaining} sisa emoji/entity`);
