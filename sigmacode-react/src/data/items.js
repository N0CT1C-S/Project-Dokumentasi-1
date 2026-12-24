const catalogModules = import.meta.glob("./catalogs/*.js", { eager: true });

export const projects = [
  {
    id: "project:7",
    kind: "project",
    slug: "portofolio",
    legacyFile: "portofolio.html",
    title: "Portofolio - Website",
    excerpt: "Membuat portofolio online yang menarik dengan HTML, CSS, dan JavaScript. Contoh dan tips untuk menampilkan karya Anda.",
    content: "Dalam dokumentasi ini dibahas struktur dan desain website portofolio untuk menampilkan proyek serta keahlian teknis secara rapi dan responsif.",
    category: "Web Development",
    tags: ["HTML", "CSS", "JavaScript", "Portofolio"],
    date: "2025-06-21",
    readTime: "10 mnt",
    author: "SabilSigma"
  }
];

const legacyArticles = [
  {
    id: "article:8",
    kind: "article",
    slug: "margin",
    legacyFile: "margin.html",
    title: "Margin - Mengatur Ruang di Sekitar Elemen",
    excerpt: "Pelajari cara menggunakan margin dalam CSS untuk mengatur ruang di sekitar elemen.",
    content: "Margin adalah ruang di luar batas elemen untuk menciptakan komposisi tata letak yang lega dan terstruktur.",
    category: "CSS",
    tags: ["CSS", "Margin"],
    date: "2025-09-03",
    readTime: "4 mnt",
    author: "SabilSigma"
  },
  {
    id: "article:1",
    kind: "article",
    slug: "grid",
    legacyFile: "2.html",
    title: "CSS Grid Layout - Panduan Lengkap untuk Pemula",
    excerpt: "Pelajari cara menggunakan CSS Grid Layout untuk membuat tata letak web yang responsif dan modern. Tutorial lengkap dengan contoh praktis.",
    content: "CSS Grid Layout adalah sistem tata letak dua dimensi untuk mengatur baris dan kolom secara presisi.",
    category: "CSS",
    tags: ["CSS", "Grid", "Layout", "Responsive"],
    date: "2024-01-15",
    readTime: "8 mnt",
    author: "SabilSigma"
  },
  {
    id: "article:2",
    kind: "article",
    slug: "flexbox",
    legacyFile: "3.html",
    title: "Flexbox CSS - Mengatur Layout dengan Mudah",
    excerpt: "Menguasai CSS Flexbox untuk membuat layout yang fleksibel dan responsif. Dari dasar hingga teknik advanced.",
    content: "CSS Flexbox adalah metode layout satu dimensi untuk perataan dan distribusi ruang item di dalam container.",
    category: "CSS",
    tags: ["CSS", "Flexbox", "Layout"],
    date: "2024-01-14",
    readTime: "6 mnt",
    author: "SabilSigma"
  },
  {
    id: "article:3",
    kind: "article",
    slug: "animation",
    legacyFile: "animation.html",
    title: "CSS Animation - Membuat Animasi Web yang Menarik",
    excerpt: "Tutorial lengkap CSS Animation dan Transition untuk membuat website yang interaktif dan menarik.",
    content: "CSS Animation memungkinkan pembuatan transisi dan keyframe halus tanpa JavaScript berat.",
    category: "CSS",
    tags: ["CSS", "Animation", "Transition"],
    date: "2024-01-13",
    readTime: "7 mnt",
    author: "SabilSigma"
  },
  {
    id: "article:4",
    kind: "article",
    slug: "selector",
    video: {
      id: "l1mER1bV0N0",
      url: "https://www.youtube.com/watch?v=l1mER1bV0N0",
      title: "Learn Every CSS Selector In 20 Minutes",
      channel: "Web Dev Simplified",
      language: "English",
      duration: "19:38"
    },
    legacyFile: "selector.html",
    title: "CSS Selectors - Memilih Element dengan Tepat",
    excerpt: "Panduan lengkap CSS Selectors dari basic hingga advanced. Pelajari cara memilih element HTML dengan efisien.",
    content: "CSS Selectors menargetkan elemen HTML spesifik lewat kombinasi class, id, atribut, dan pseudo-class.",
    category: "CSS",
    tags: ["CSS", "Selectors", "HTML"],
    date: "2024-01-12",
    readTime: "5 mnt",
    author: "SabilSigma"
  },
  {
    id: "article:5",
    kind: "article",
    slug: "responsive",
    legacyFile: "responsive.html",
    title: "Responsive Web Design dengan CSS Media Queries",
    excerpt: "Belajar membuat website yang responsif menggunakan CSS Media Queries. Teknik dan best practices.",
    content: "Media Queries menerapkan aturan CSS berbeda berdasarkan ukuran layar dan orientasi perangkat.",
    category: "CSS",
    tags: ["CSS", "Responsive", "Media Queries"],
    date: "2024-01-11",
    readTime: "6 mnt",
    author: "SabilSigma"
  },
  {
    id: "article:6",
    kind: "article",
    slug: "variables",
    legacyFile: "variables.html",
    title: "CSS Variables - Menggunakan Custom Properties",
    excerpt: "Pelajari cara menggunakan CSS Variables atau Custom Properties untuk menulis CSS yang lebih maintainable.",
    content: "CSS Variables menyimpan nilai yang dapat dipakai ulang di seluruh stylesheet, ideal untuk dual theme.",
    category: "CSS",
    tags: ["CSS", "Variables", "Custom Properties"],
    date: "2024-01-10",
    readTime: "4 mnt",
    author: "SabilSigma"
  }
];

const seen = new Set(legacyArticles.map((item) => item.slug));
const catalogArticles = Object.values(catalogModules)
  .flatMap((mod) => (Array.isArray(mod.default) ? mod.default : []))
  .filter((item) => {
    if (!item || seen.has(item.slug)) return false;
    seen.add(item.slug);
    return true;
  });

export const articles = [...legacyArticles, ...catalogArticles];
export const allItems = [...projects, ...articles];
