export const posts = [
  {
    id: 1,
    slug: "/grid",
    legacyFile: "2.html",
    title: "CSS Grid Layout - Panduan Lengkap untuk Pemula",
    excerpt: "Pelajari cara menggunakan CSS Grid Layout untuk membuat tata letak web yang responsif dan modern. Tutorial lengkap dengan contoh praktis.",
    content: "CSS Grid Layout adalah sistem tata letak dua dimensi yang powerful untuk mengatur baris dan kolom secara presisi.",
    category: "CSS",
    tags: ["CSS", "Grid", "Layout", "Responsive"],
    date: "2024-01-15",
    readTime: "8 mnt",
    author: "SabilSigma"
  },
  {
    id: 2,
    slug: "/flexbox",
    legacyFile: "3.html",
    title: "Flexbox CSS - Mengatur Layout dengan Mudah",
    excerpt: "Menguasai CSS Flexbox untuk membuat layout yang fleksibel dan responsif. Dari dasar hingga teknik advanced.",
    content: "CSS Flexbox adalah metode layout satu dimensi yang sangat berguna untuk perataan item di dalam container.",
    category: "CSS",
    tags: ["CSS", "Flexbox", "Layout"],
    date: "2024-01-14",
    readTime: "6 mnt",
    author: "SabilSigma"
  },
  {
    id: 3,
    slug: "/animation",
    legacyFile: "animation.html",
    title: "CSS Animation - Membuat Animasi Web yang Menarik",
    excerpt: "Tutorial lengkap CSS Animation dan Transition untuk membuat website yang interaktif dan menarik.",
    content: "CSS Animation memungkinkan kita membuat efek transisi dan keyframe halus tanpa JavaScript berat.",
    category: "CSS",
    tags: ["CSS", "Animation", "Transition"],
    date: "2024-01-13",
    readTime: "7 mnt",
    author: "SabilSigma"
  },
  {
    id: 4,
    slug: "/selector",
    legacyFile: "selector.html",
    title: "CSS Selectors - Memilih Element dengan Tepat",
    excerpt: "Panduan lengkap CSS Selectors dari basic hingga advanced. Pelajari cara memilih element HTML dengan efisien.",
    content: "CSS Selectors adalah cara kita menargetkan element HTML spesifik menggunakan kombinasi class, id, atribut, dan pseudo-class.",
    category: "CSS",
    tags: ["CSS", "Selectors", "HTML"],
    date: "2024-01-12",
    readTime: "5 mnt",
    author: "SabilSigma"
  },
  {
    id: 5,
    slug: "/responsive",
    legacyFile: "responsive.html",
    title: "Responsive Web Design dengan CSS Media Queries",
    excerpt: "Belajar membuat website yang responsif menggunakan CSS Media Queries. Teknik dan best practices.",
    content: "Media Queries memungkinkan kita menerapkan aturan CSS berbeda berdasarkan ukuran layar dan orientasi perangkat.",
    category: "CSS",
    tags: ["CSS", "Responsive", "Media Queries"],
    date: "2024-01-11",
    readTime: "6 mnt",
    author: "SabilSigma"
  },
  {
    id: 6,
    slug: "/variables",
    legacyFile: "variables.html",
    title: "CSS Variables - Menggunakan Custom Properties",
    excerpt: "Pelajari cara menggunakan CSS Variables atau Custom Properties untuk menulis CSS yang lebih maintainable.",
    content: "CSS Variables menyimpan nilai yang bisa dipakai ulang di seluruh stylesheet, sangat ideal untuk dark/light theme.",
    category: "CSS",
    tags: ["CSS", "Variables", "Custom Properties"],
    date: "2024-01-10",
    readTime: "4 mnt",
    author: "SabilSigma"
  },
  {
    id: 7,
    slug: "/portofolio",
    legacyFile: "portofolio.html",
    title: "Portofolio - Website",
    excerpt: "Membuat portofolio online yang menarik dengan HTML, CSS, dan JavaScript. Contoh dan tips untuk menampilkan karya Anda.",
    content: "Dalam tutorial ini, kita membahas struktur dan desain portofolio modern untuk menampilkan proyek dan keahlian teknis.",
    category: "Web Development",
    tags: ["HTML", "CSS", "JavaScript", "Portofolio"],
    date: "2025-06-21",
    readTime: "10 mnt",
    author: "SabilSigma"
  },
  {
    id: 8,
    slug: "/margin",
    legacyFile: "margin.html",
    title: "Margin - Mengatur Ruang di Sekitar Elemen",
    excerpt: "Pelajari cara menggunakan margin dalam CSS untuk mengatur ruang di sekitar elemen.",
    content: "Margin mengatur jarak di luar batas elemen sehingga komposisi antarmuka terlihat lega dan terstruktur.",
    category: "CSS",
    tags: ["CSS", "Margin"],
    date: "2025-09-03",
    readTime: "4 mnt",
    author: "SabilSigma"
  }
];

export const categories = ["Semua", "CSS", "Web Development", "HTML", "JavaScript"];

export const allTags = [...new Set(posts.flatMap((p) => p.tags))];
