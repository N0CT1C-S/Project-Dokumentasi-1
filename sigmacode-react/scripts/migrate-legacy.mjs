import fs from "node:fs";
import path from "node:path";

const legacyDir = path.resolve(process.cwd(), "../project-2");
const outDir = path.resolve(process.cwd(), "src/data/docs");

const targets = [
  { file: "margin.html", slug: "margin", title: "Margin - Mengatur Ruang di Sekitar Elemen" },
  { file: "2.html", slug: "grid", title: "CSS Grid Layout - Panduan Lengkap untuk Pemula" },
  { file: "3.html", slug: "flexbox", title: "Flexbox CSS - Mengatur Layout dengan Mudah" },
  { file: "animation.html", slug: "animation", title: "CSS Animation - Membuat Animasi Web yang Menarik" },
  { file: "selector.html", slug: "selector", title: "CSS Selectors - Memilih Element dengan Tepat" },
  { file: "responsive.html", slug: "responsive", title: "Responsive Web Design dengan CSS Media Queries" },
  { file: "variables.html", slug: "variables", title: "CSS Variables - Menggunakan Custom Properties" },
  { file: "portofolio.html", slug: "portofolio", title: "Portofolio - Website" }
];

const entities = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&nbsp;": " "
};

function decodeEntities(input) {
  return input
    .replace(/&(?:amp|lt|gt|quot|apos|nbsp|#39);/g, (m) => entities[m] ?? m)
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)));
}

function stripTags(input) {
  return input.replace(/<[^>]+>/g, "");
}

function detectLanguage(code, hint) {
  if (hint) {
    const clean = hint.toLowerCase();
    if (clean.includes("css")) return "css";
    if (clean.includes("html") || clean.includes("xml")) return "html";
    if (clean.includes("js") || clean.includes("javascript")) return "js";
    if (clean.includes("bash") || clean.includes("sh")) return "bash";
    return clean;
  }
  if (/^\s*(?:const|let|var|function|import|export|document\.)/m.test(code)) return "js";
  if (/<\/?[a-z][\w-]*[\s>]/i.test(code)) return "html";
  if (/[a-z-]+\s*:\s*[^;]+;/i.test(code)) return "css";
  return "";
}

function convertTable(tableHtml) {
  const rows = [];
  const trMatches = tableHtml.match(/<tr[^>]*>[\s\S]*?<\/tr>/gi) || [];
  for (const tr of trMatches) {
    const cells = [];
    const cellMatches = tr.match(/<t[hd][^>]*>[\s\S]*?<\/t[hd]>/gi) || [];
    for (const cell of cellMatches) {
      const inner = decodeEntities(stripTags(cell)).replace(/\s+/g, " ").trim().replace(/\|/g, "\\|");
      cells.push(inner);
    }
    if (cells.length > 0) rows.push(cells);
  }
  if (rows.length === 0) return "";
  const width = Math.max(...rows.map((r) => r.length));
  const normalize = (r) => {
    const filled = [...r];
    while (filled.length < width) filled.push("");
    return `| ${filled.join(" | ")} |`;
  };
  const sep = `| ${Array(width).fill("---").join(" | ")} |`;
  return `\n\n${normalize(rows[0])}\n${sep}\n${rows.slice(1).map(normalize).join("\n")}\n\n`;
}

function htmlToMarkdown(rawHtml, title) {
  const bodyMatch = rawHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let html = bodyMatch ? bodyMatch[1] : rawHtml;

  html = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<nav[\s\S]*?<\/nav>/gi, "")
    .replace(/<button[\s\S]*?<\/button>/gi, "");

  const blocks = [];
  html = html.replace(/<pre([^>]*)>([\s\S]*?)<\/pre>/gi, (_, attrs, inner) => {
    const codeTagMatch = inner.match(/<code([^>]*)>([\s\S]*?)<\/code>/i);
    const classSource = `${attrs} ${codeTagMatch ? codeTagMatch[1] : ""}`;
    const langMatch = classSource.match(/(?:language-|lang-)([a-z0-9]+)/i);
    const rawCode = codeTagMatch ? codeTagMatch[2] : inner;
    const cleaned = decodeEntities(stripTags(rawCode))
      .replace(/\r\n/g, "\n")
      .replace(/^\n+|\n+$/g, "");
    const lang = detectLanguage(cleaned, langMatch ? langMatch[1] : "");
    const fence = cleaned.includes("```") ? "````" : "```";
    const token = `@@BLOCK_${blocks.length}@@`;
    blocks.push(`\n\n${fence}${lang}\n${cleaned}\n${fence}\n\n`);
    return token;
  });

  const inlines = [];
  html = html.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => {
    const cleaned = decodeEntities(stripTags(inner)).replace(/\s+/g, " ").trim();
    if (!cleaned) return "";
    const wrap = cleaned.includes("`") ? "``" : "`";
    const token = `@@INLINE_${inlines.length}@@`;
    inlines.push(`${wrap}${cleaned}${wrap}`);
    return token;
  });

  html = html.replace(/<table[^>]*>[\s\S]*?<\/table>/gi, (t) => convertTable(t));

  html = html.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, inner) => {
    let idx = 0;
    const list = inner.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (__, item) => {
      idx += 1;
      const text = stripTags(item).replace(/\s+/g, " ").trim();
      return text ? `\n${idx}. ${text}` : "";
    });
    return `\n\n${list.trim()}\n\n`;
  });

  html = html.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, item) => {
    const text = stripTags(item).replace(/\s+/g, " ").trim();
    return text ? `\n- ${text}` : "";
  });

  html = html.replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, levelRaw, inner) => {
    const level = Number(levelRaw);
    const text = decodeEntities(stripTags(inner)).replace(/\s+/g, " ").trim();
    if (!text) return "";
    if (level === 1 && text.toLowerCase() === title.toLowerCase()) return "";
    const mdLevel = Math.min(4, Math.max(2, level === 1 ? 2 : level));
    return `\n\n${"#".repeat(mdLevel)} ${text}\n\n`;
  });

  html = html.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => {
    const lines = stripTags(inner)
      .split(/\n+/)
      .map((l) => l.replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .map((l) => `> ${l}`);
    return lines.length ? `\n\n${lines.join("\n")}\n\n` : "";
  });

  html = html.replace(/<img[^>]*>/gi, (tag) => {
    const src = (tag.match(/src=["']([^"']+)["']/i) || [])[1] || "";
    const alt = (tag.match(/alt=["']([^"']*)["']/i) || [])[1] || "";
    return src ? `\n\n![${alt.trim()}](${src.trim()})\n\n` : "";
  });

  html = html.replace(/<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
    const label = stripTags(inner).replace(/\s+/g, " ").trim();
    if (!label) return "";
    if (href.startsWith("http") || href.startsWith("#")) return `[${label}](${href})`;
    return label;
  });

  html = html
    .replace(/<(?:strong|b)(?:\s[^>]*)?>([\s\S]*?)<\/(?:strong|b)>/gi, (_, t) => {
      const clean = t.trim();
      return clean ? `**${clean}**` : "";
    })
    .replace(/<(?:em|i)(?:\s[^>]*)?>([\s\S]*?)<\/(?:em|i)>/gi, (_, t) => {
      const clean = t.trim();
      return clean ? `*${clean}*` : "";
    })
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<hr\s*\/?>/gi, "\n\n---\n\n")
    .replace(/<\/?(?:p|div|section|article|main|aside|ul|ol|header|footer|figure|figcaption)[^>]*>/gi, "\n\n")
    .replace(/<[^>]+>/g, "");

  html = decodeEntities(html);

  inlines.forEach((val, idx) => {
    html = html.replace(`@@INLINE_${idx}@@`, () => val);
  });

  blocks.forEach((val, idx) => {
    html = html.replace(`@@BLOCK_${idx}@@`, () => val);
  });

  return html
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

fs.mkdirSync(outDir, { recursive: true });

for (const item of targets) {
  const srcPath = path.join(legacyDir, item.file);
  if (!fs.existsSync(srcPath)) {
    console.log(`lewat: ${item.file} tidak ditemukan`);
    continue;
  }
  const raw = fs.readFileSync(srcPath, "utf8");
  const md = htmlToMarkdown(raw, item.title);
  const destPath = path.join(outDir, `${item.slug}.md`);
  fs.writeFileSync(destPath, md + "\n", "utf8");
  const headingCount = (md.match(/^#{2,4}\s+/gm) || []).length;
  console.log(`ok: ${item.file} -> src/data/docs/${item.slug}.md (${md.length} karakter, ${headingCount} heading)`);
}
