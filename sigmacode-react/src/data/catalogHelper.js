const f = "\x60\x60\x60";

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
  bestPractice,
  youtubeUrl,
  youtubeQuery,
  youtubeChannel,
  relatedTopics = [],
  video = null
}) {
  const ytUrl =
    youtubeUrl ||
    `https://www.youtube.com/results?search_query=${encodeURIComponent(
      youtubeQuery || `${category} ${title} tutorial`
    )}`;
  const ytLabel = youtubeChannel
    ? `YouTube Tutorial (${youtubeChannel}, English)`
    : "YouTube Tutorial (English)";

  const refLines = [`- [${ytLabel}](${ytUrl})`];

  if (relatedTopics.length > 0) {
    refLines.push(`- Topik Terkait: ${relatedTopics.join(", ")}`);
  }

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
    bestPractice,
    "## Referensi Belajar",
    refLines.join("\n")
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
    video,
    body: parts.join("\n\n")
  };
}
