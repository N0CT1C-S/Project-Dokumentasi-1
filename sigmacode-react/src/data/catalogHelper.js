import { catalogDetails } from "./catalogDetails";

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
  const extra = catalogDetails[slug] || {};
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
    extra.concept ? `${concept}\n\n${extra.concept}` : concept,
    "## Sintaks Dasar",
    f + (lang || "text") + "\n" + syntax + "\n" + f
  ];

  if (extra.points && extra.points.length > 0) {
    parts.push("## Poin Penting");
    parts.push(extra.points.map((p) => `- ${p}`).join("\n"));
  }

  parts.push("## Contoh Kode");
  parts.push(f + (lang || "text") + "\n" + (extra.code || code) + "\n" + f);

  parts.push("## Penjelasan Kode");
  parts.push(extra.explanation ? `${explanation}\n\n${extra.explanation}` : explanation);

  if (extra.scenarios && extra.scenarios.length > 0) {
    parts.push("## Skenario Penerapan");
    parts.push(extra.scenarios.map((s) => `- ${s}`).join("\n"));
  } else {
    parts.push("## Penerapan");
    parts.push(usage);
  }

  parts.push("## Kesalahan Umum");
  parts.push(extra.mistake ? `${mistake}\n\n${extra.mistake}` : mistake);

  parts.push("## Best Practices");
  parts.push(extra.bestPractice ? `${bestPractice}\n\n${extra.bestPractice}` : bestPractice);

  if (extra.checklist && extra.checklist.length > 0) {
    parts.push("## Checklist Cepat");
    parts.push(extra.checklist.map((c) => `- [ ] ${c}`).join("\n"));
  }

  parts.push("## Referensi Belajar");
  parts.push(refLines.join("\n"));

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
    readTime: extra.readTime || readTime,
    author: "SabilSigma",
    video,
    body: parts.join("\n\n")
  };
}
