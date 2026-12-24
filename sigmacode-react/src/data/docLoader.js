const docModules = import.meta.glob("./docs/*.md", {
  query: "?raw",
  import: "default"
});

export async function loadDocContent(slug) {
  const loader = docModules[`./docs/${slug}.md`];
  if (!loader) return { status: "missing", content: "" };
  const content = await loader();
  return { status: "ok", content };
}
