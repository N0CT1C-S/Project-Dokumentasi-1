export default [
  {
    id: "article:noctflow-1",
    kind: "article",
    slug: "noctflow-overview",
    title: "NoctFlow: Arsitektur & Konsep Utama",
    excerpt: "Gambaran umum platform otomasi workflow visual self-hosted berbasis Go, Svelte 5, SQLite, dan enkripsi AES-256-GCM.",
    content: "NoctFlow adalah platform otomasi workflow visual self-hosted (github.com/N0CT1C-S/NoctFlow) yang dibangun dengan backend Go, frontend Svelte 5, database SQLite, dan enkripsi AES-256-GCM. Di environment development lokal, NO_AUTH default bernilai true untuk mempermudah akses; sedangkan untuk VPS atau produksi wajib diset NO_AUTH=false.",
    category: "NoctFlow",
    tags: ["NoctFlow", "Go", "Svelte 5", "SQLite"],
    date: "2026-12-29",
    readTime: "4 mnt",
    author: "SabilSigma"
  },
  {
    id: "article:noctflow-2",
    kind: "article",
    slug: "noctflow-ai-agent",
    title: "NoctFlow: Node AI Agent & Max Tokens",
    excerpt: "Integrasi provider OpenAI-compatible, sinkronisasi base_url, max_tokens dinamis, dan parsing error.message.",
    content: "Node AI Agent di NoctFlow mendukung berbagai provider OpenAI-compatible (Groq, OpenAI, DeepSeek, OpenRouter, Gemini, DashScope/Qwen, Ollama) dengan sinkronisasi otomatis preset ke base_url. Nilai max_tokens bisa diatur dinamis dari 1 sampai 4096 (default 512, dan workflow generator memakai 2048). Respons error HTTP dari provider otomatis diparsing untuk menampilkan error.message yang ringkas, bukan JSON mentah.",
    category: "NoctFlow",
    tags: ["NoctFlow", "AI Agent", "API"],
    date: "2026-12-29",
    readTime: "5 mnt",
    author: "SabilSigma"
  },
  {
    id: "article:noctflow-3",
    kind: "article",
    slug: "noctflow-scheduler",
    title: "NoctFlow: Scheduler & Rate Limit 10 Detik",
    excerpt: "Mekanisme cron UTC, interval detik, dan batas minimal 10 detik untuk mencegah limit API gratis.",
    content: "Fungsi startScheduler() di backend Go berjalan menggunakan goroutine dan time.NewTicker tiap detik dengan sync.Mutex agar satu workflow tidak berjalan dobel. Untuk mencegah spam request ke API gratis seperti Groq (10 RPM), interval minimal dan mode continuous dibatasi minimal 10 detik.",
    category: "NoctFlow",
    tags: ["NoctFlow", "Scheduler", "Go"],
    date: "2026-12-29",
    readTime: "3 mnt",
    author: "SabilSigma"
  }
];
