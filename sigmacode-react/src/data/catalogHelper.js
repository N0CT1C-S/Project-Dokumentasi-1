import { catalogDetails } from "./catalogDetails";

const f = "\x60\x60\x60";

export function buildDoc({
  id,
  slug,
  title,
  excerpt,
  category,
  level,
  tags = [],
  date,
  readTime,
  lang,
  objectives = [],
  concept,
  points = [],
  syntax,
  code,
  explanation,
  output,
  diagram,
  usage,
  scenarios = [],
  mistake,
  bestPractice,
  exercise,
  checklist = [],
  officialUrl,
  officialLabel,
  youtubeUrl,
  youtubeQuery,
  youtubeChannel,
  relatedTopics = [],
  video = null
}) {
  const extra = catalogDetails[slug] || {};
  const resolvedLevel = extra.level || level || null;
  const mergedTags =
    resolvedLevel && !tags.includes(resolvedLevel)
      ? [...tags, resolvedLevel]
      : [...tags];

  const ytUrl =
    youtubeUrl ||
    `https://www.youtube.com/results?search_query=${encodeURIComponent(
      youtubeQuery || `${category} ${title} tutorial`
    )}`;
  const ytLabel = youtubeChannel
    ? `YouTube Tutorial (${youtubeChannel}, English)`
    : "YouTube Tutorial (English)";

  const refLines = [];
  if (officialUrl) {
    refLines.push(`- [${officialLabel || "Dokumentasi Resmi"}](${officialUrl})`);
  }
  refLines.push(`- [${ytLabel}](${ytUrl})`);
  if (relatedTopics.length > 0) {
    refLines.push(`- Topik Terkait: ${relatedTopics.join(", ")}`);
  }

  const parts = [];

  if (resolvedLevel) {
    parts.push(`**Tingkat:** ${resolvedLevel} | **Estimasi:** ${extra.readTime || readTime}`);
  }

  const allObjectives = extra.objectives || objectives;
  if (allObjectives.length > 0) {
    parts.push("## Tujuan Pembelajaran");
    parts.push(allObjectives.map((item) => `- ${item}`).join("\n"));
  }

  parts.push("## Konsep Inti");
  parts.push(extra.concept ? `${concept}\n\n${extra.concept}` : concept);

  if (diagram) {
    parts.push("## Diagram Alur");
    parts.push(f + "text\n" + diagram + "\n" + f);
  }

  parts.push("## Sintaks Dasar");
  parts.push(f + (lang || "text") + "\n" + syntax + "\n" + f);

  const allPoints = extra.points || points;
  if (allPoints.length > 0) {
    parts.push("## Poin Penting");
    parts.push(allPoints.map((item) => `- ${item}`).join("\n"));
  }

  parts.push("## Contoh Kode");
  parts.push(f + (lang || "text") + "\n" + (extra.code || code) + "\n" + f);

  parts.push("## Penjelasan Kode");
  parts.push(extra.explanation ? `${explanation}\n\n${extra.explanation}` : explanation);

  if (output) {
    parts.push("## Contoh Output");
    parts.push(f + "text\n" + output + "\n" + f);
  }

  const allScenarios = extra.scenarios || scenarios;
  if (allScenarios.length > 0) {
    parts.push("## Penerapan Praktis");
    parts.push(allScenarios.map((item) => `- ${item}`).join("\n"));
  } else if (usage) {
    parts.push("## Penerapan Praktis");
    parts.push(usage);
  }

  parts.push("## Kesalahan Umum");
  parts.push(extra.mistake ? `${mistake}\n\n${extra.mistake}` : mistake);

  parts.push("## Best Practices");
  parts.push(extra.bestPractice ? `${bestPractice}\n\n${extra.bestPractice}` : bestPractice);

  const resolvedExercise = extra.exercise || exercise;
  if (resolvedExercise) {
    parts.push("## Latihan Praktik");
    parts.push(resolvedExercise);
  }

  const allChecklist = extra.checklist || checklist;
  if (allChecklist.length > 0) {
    parts.push("## Checklist Cepat");
    parts.push(allChecklist.map((item) => `- [ ] ${item}`).join("\n"));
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
    level: resolvedLevel,
    tags: mergedTags,
    date,
    readTime: extra.readTime || readTime,
    author: "SabilSigma",
    video,
    body: parts.join("\n\n")
  };
}
