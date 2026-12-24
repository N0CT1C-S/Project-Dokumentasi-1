import { LANGUAGE_DOCS_URL } from "./languageMeta";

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
  bestPractice,
  officialUrl,
  youtubeQuery,
  relatedTopics = []
}) {
  const docUrl = officialUrl || LANGUAGE_DOCS_URL[category] || "https://developer.mozilla.org/";
  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    youtubeQuery || `${category} ${title} tutorial`
  )}`;

  const furtherLines = [
    `- [Official Documentation (${category})](${docUrl})`,
    `- [Recommended YouTube Tutorial](${ytUrl})`
  ];

  if (relatedTopics.length > 0) {
    furtherLines.push(`- Related Topics: ${relatedTopics.join(", ")}`);
  }

  const parts = [
    "## Concept",
    concept,
    "## Basic Syntax",
    f + (lang || "text") + "\n" + syntax + "\n" + f,
    "## Code Example",
    f + (lang || "text") + "\n" + code + "\n" + f,
    "## Code Explanation",
    explanation,
    "## Real-World Usage",
    usage,
    "## Common Mistakes",
    mistake,
    "## Best Practices",
    bestPractice,
    "## Further Learning",
    furtherLines.join("\n")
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
