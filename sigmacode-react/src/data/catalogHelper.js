const f = "```";

export function buildDoc({
  id,
  slug,
  title,
  excerpt,
  category,
  tags,
  date,
  readTime,
  lang,
  concept,
  syntax,
  code,
  explanation,
  usage,
  mistake,
  bestPractice
}) {
  const parts = [
    "## Konsep",
    concept,
    "## Sintaks Dasar",
    f + (lang || "text") + "\n" + syntax + "\n" + f,
    "## Contoh Kode",
    f + (lang || "text") + "\n" + code + "\n" + f,
    "## Penjelasan Kode",
    explanation,
    "## Penerapan",
    usage,
    "## Kesalahan Umum",
    mistake,
    "## Best Practices",
    bestPractice
  ];

  return {
    id,
    kind: "article",
    slug,
    legacyFile: "catalog",
    title,
    excerpt,
    category,
    tags,
    date,
    readTime,
    author: "SabilSigma",
    body: parts.join("\n\n")
  };
}
