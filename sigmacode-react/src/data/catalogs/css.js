import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:css-1",
    "slug": "css-box-model",
    "title": "CSS Box Model",
    "excerpt": "Memahami content, padding, border, margin, dan box-sizing agar ukuran elemen akurat.",
    "category": "CSS",
    "level": "Beginner",
    "tags": [
      "CSS",
      "Layout",
      "Box Model"
    ],
    "date": "2026-12-01",
    "readTime": "6 mnt",
    "lang": "css",
    "objectives": [
      "Membedakan peran content, padding, border, dan margin pada elemen.",
      "Memahami perbedaan content-box dan border-box saat menghitung lebar total.",
      "Mengetahui penyebab margin collapse pada elemen block."
    ],
    "concept": "Setiap elemen HTML dirender browser sebagai kotak berlapis: content di tengah, padding sebagai ruang dalam, border sebagai garis pembatas, dan margin sebagai jarak luar. Secara bawaan browser memakai content-box sehingga padding dan border ikut menambah lebar elemen; menggantinya ke border-box membuat perhitungan ukuran jauh lebih konsisten.",
    "diagram": "[ margin (jarak luar) ]\n  [ border (garis tepi) ]\n    [ padding (ruang dalam) ]\n      [ content (teks / media) ]",
    "syntax": "* {\n  box-sizing: border-box;\n}\n.box {\n  padding: 16px;\n  border: 1px solid #333333;\n  margin: 12px;\n}",
    "code": ".card {\n  box-sizing: border-box;\n  width: 300px;\n  padding: 20px;\n  border: 2px solid #1572B6;\n  margin: 16px auto;\n  background: #141414;\n  color: #f2f2f2;\n}",
    "explanation": "Dengan box-sizing: border-box, lebar total .card di layar tetap tepat 300px meskipun memiliki padding kiri-kanan 40px dan border 4px. Nilai margin: 16px auto memusatkan kartu secara horizontal.",
    "output": "Lebar tampil di layar: 300px (256px area teks + 40px padding + 4px border).",
    "points": [
      "Padding mewarisi warna background elemen, margin selalu transparan.",
      "Margin vertikal dua elemen block bertetangga bisa menyatu (margin collapse).",
      "Gunakan gap pada Flexbox atau Grid untuk menghindari perhitungan margin rumit."
    ],
    "usage": "Dipakai sebagai dasar semua komponen kartu, form, sidebar, dan layout grid agar lebar elemen mudah diprediksi.",
    "scenarios": [
      "Menjaga kartu dalam grid multi-kolom tetap sejajar tanpa overflow horizontal.",
      "Memberi ruang klik nyaman pada tombol dan input formulir.",
      "Menempatkan wrapper artikel tepat di tengah layar desktop."
    ],
    "mistake": "Lupa menyetel box-sizing: border-box sehingga kolom width: 50% ditambah padding melebar melebihi 100% dan turun ke baris baru.",
    "bestPractice": "Pasang *, *::before, *::after { box-sizing: border-box; } di bagian paling atas stylesheet utama.",
    "exercise": "Buat tiga kartu selebar 33.33% dalam satu baris dengan padding 16px dan border 1px, lalu bandingkan hasilnya saat menggunakan content-box dan border-box.",
    "officialUrl": "https://web.dev/learn/css/box-model",
    "officialLabel": "web.dev Learn CSS: Box Model",
    "youtubeUrl": "https://www.youtube.com/watch?v=a_iQb1lnAEQ",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Display dan Position",
      "CSS Units",
      "CSS Grid Patterns"
    ]
  }),
  buildDoc({
    "id": "article:css-2",
    "slug": "css-display-position",
    "title": "Display dan Position",
    "excerpt": "Mengatur alur tata letak block, inline, relative, absolute, fixed, dan sticky.",
    "category": "CSS",
    "level": "Beginner",
    "tags": [
      "CSS",
      "Display",
      "Position"
    ],
    "date": "2026-12-02",
    "readTime": "7 mnt",
    "lang": "css",
    "objectives": [
      "Membedakan perilaku block, inline, dan inline-block.",
      "Memilih static, relative, absolute, fixed, atau sticky sesuai kasus UI.",
      "Mencegah elemen absolute keluar dari container yang dimaksud."
    ],
    "concept": "Properti display menentukan bagaimana kotak berinteraksi dalam aliran dokumen (flow), sedangkan position mengontrol penggeseran elemen terhadap posisi normal, parent terdekat, atau viewport browser.",
    "syntax": ".el {\n  display: inline-block;\n  position: relative;\n  top: 0;\n  left: 0;\n}",
    "code": ".navbar {\n  position: sticky;\n  top: 0;\n  z-index: 20;\n  background: #0f0f0f;\n}\n.icon-wrap {\n  position: relative;\n  display: inline-block;\n}\n.badge {\n  position: absolute;\n  top: -6px;\n  right: -6px;\n}",
    "explanation": "Navbar menempel di atas layar saat halaman digulir, sementara .badge mengacu tepat ke sudut kanan atas .icon-wrap karena induknya diberi position: relative.",
    "output": "Navbar menempel di atas saat halaman digulir; badge tampil di pojok kanan atas ikon tanpa menggeser teks di sekitarnya.",
    "points": [
      "Elemen inline seperti span mengabaikan width, height, dan margin vertikal.",
      "absolute mengacu ke ancestor terdekat yang memiliki position selain static.",
      "sticky membutuhkan offset (misal top: 0) dan berhenti bekerja bila ancestor memakai overflow: hidden."
    ],
    "usage": "Dipakai pada navbar sticky, badge notifikasi, dropdown, tooltip, dan modal overlay.",
    "scenarios": [
      "Header navigasi sticky pada halaman dokumentasi panjang.",
      "Indikator angka notifikasi di sudut tombol atau ikon.",
      "Modal overlay dan tombol scroll-to-top menggunakan fixed."
    ],
    "mistake": "Memakai position: absolute untuk menyusun seluruh halaman sehingga layout hancur di layar berbeda.",
    "bestPractice": "Gunakan Flexbox dan Grid untuk struktur halaman; pakai position hanya untuk elemen overlay atau penempatan presisi kecil.",
    "exercise": "Buat tombol ikon lonceng dengan titik merah 8px di pojok kanan atas tanpa menggeser tata letak teks di sampingnya.",
    "officialUrl": "https://web.dev/learn/css/layout",
    "officialLabel": "web.dev Learn CSS: Layout",
    "youtubeUrl": "https://www.youtube.com/watch?v=mU6anWqZJcc",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "CSS Box Model",
      "Z-Index dan Stacking Context",
      "CSS Overflow"
    ]
  }),
  buildDoc({
    "id": "article:css-3",
    "slug": "css-units",
    "title": "CSS Units (px, rem, em, vh, vw, ch)",
    "excerpt": "Memilih satuan ukuran responsif untuk tipografi, spacing, dan container.",
    "category": "CSS",
    "level": "Beginner",
    "tags": [
      "CSS",
      "Units",
      "Responsive"
    ],
    "date": "2026-12-03",
    "readTime": "6 mnt",
    "lang": "css",
    "objectives": [
      "Memahami perbedaan satuan absolut (px) dan relatif (rem, em, %, vw, vh, ch).",
      "Menerapkan ukuran teks ramah aksesibilitas browser.",
      "Menghindari bug tinggi terpotong di layar mobile."
    ],
    "concept": "Satuan absolut seperti px bernilai tetap tanpa peduli preferensi font browser. Satuan relatif menyesuaikan ukuran root font (rem), font elemen itu sendiri (em), lebar karakter 0 (ch), atau ukuran layar (vw/vh).",
    "syntax": "h1 { font-size: clamp(1.5rem, 3vw, 2.25rem); }\n.prose { max-width: 68ch; }",
    "code": "html {\n  font-size: 16px;\n}\n.title {\n  font-size: 1.75rem;\n  margin-bottom: 0.75em;\n}\n.hero {\n  min-height: 75vh;\n  width: 100%;\n}\n.article-body {\n  max-width: 68ch;\n}",
    "explanation": "1.75rem sama dengan 28px saat root 16px. Fungsi max-width: 68ch menjaga panjang baris tetap ideal di monitor ultrawide.",
    "output": "Judul memakai ukuran relatif terhadap root, hero minimal setinggi 75% viewport, dan paragraf dibatasi sekitar 68 karakter per baris.",
    "usage": "Dipakai untuk ukuran judul responsif, lebar baris artikel yang nyaman dibaca, dan tinggi minimum hero di berbagai perangkat.",
    "points": [
      "Gunakan rem untuk ukuran teks agar menghormati pengaturan zoom pengguna.",
      "Gunakan em untuk padding tombol agar ruang dalam proporsional terhadap label.",
      "Gunakan dvh atau min-height untuk section penuh di perangkat mobile."
    ],
    "scenarios": [
      "Tipografi fluid menggunakan clamp() tanpa banyak media query.",
      "Batas lebar baca pada dokumentasi teknis dan blog.",
      "Komponen tombol yang proporsional saat ukuran teks diubah."
    ],
    "mistake": "Mengunci tinggi section dengan height: 100vh sehingga tombol bawah terpotong saat layar HP pendek atau keyboard virtual muncul.",
    "bestPractice": "Gunakan min-height, rem untuk teks, px hanya untuk border tipis dan radius kecil.",
    "exercise": "Ubah ukuran judul utama memakai clamp(1.4rem, 2.5vw, 2.5rem) dan uji tampilan saat layar disempitkan dari 1440px ke 360px.",
    "officialUrl": "https://web.dev/learn/css/sizing",
    "officialLabel": "web.dev Learn CSS: Sizing",
    "youtubeUrl": "https://www.youtube.com/results?search_query=CSS%20Units%20rem%20em%20vh%20vw%20Kevin%20Powell",
    "youtubeChannel": "Kevin Powell",
    "relatedTopics": [
      "Typography CSS",
      "CSS Grid Patterns",
      "CSS Architecture dan Performance"
    ]
  }),
  buildDoc({
    "id": "article:css-4",
    "slug": "css-typography",
    "title": "Typography CSS",
    "excerpt": "Mengatur font stack, ukuran, line-height, tracking, dan keterbacaan paragraf.",
    "category": "CSS",
    "level": "Beginner",
    "tags": [
      "CSS",
      "Typography",
      "UI"
    ],
    "date": "2026-12-04",
    "readTime": "5 mnt",
    "lang": "css",
    "objectives": [
      "Membuat hirarki visual jelas antara heading, subheading, dan isi teks.",
      "Memilih line-height dan letter-spacing yang nyaman dibaca.",
      "Menggunakan font-family fallback system yang cepat dimuat."
    ],
    "concept": "Dokumentasi yang baik bertumpu pada keterbacaan. Kombinasi font stack cepat, jarak baris lega, dan kontras tinggi menentukan apakah pembaca betah membaca artikel panjang.",
    "syntax": "body {\n  font-family: Inter, system-ui, sans-serif;\n  line-height: 1.6;\n}",
    "code": ".doc-title {\n  font-size: 2rem;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  line-height: 1.2;\n}\n.doc-text {\n  font-size: 0.95rem;\n  line-height: 1.7;\n  max-width: 66ch;\n}\n.doc-code {\n  font-family: ui-monospace, SFMono-Regular, monospace;\n}",
    "explanation": "Heading besar terlihat lebih rapi dengan line-height rapat (1.2) dan tracking sedikit negatif (-0.02em), sementara paragraf membutuhkan line-height 1.6 sampai 1.7.",
    "output": "Judul tampil tebal 2rem dengan jarak baris rapat, paragraf berjarak 1.7 dan lebar maksimal 66ch, serta blok kode memakai font monospace.",
    "usage": "Digunakan pada artikel dokumentasi, dashboard analitik, dan halaman baca mode gelap maupun terang.",
    "mistake": "Memakai line-height: 1 pada paragraf panjang atau lebar teks 100% di monitor 1920px.",
    "bestPractice": "Siapkan fallback font sistem agar teks tetap terbaca instan sebelum webfont selesai diunduh.",
    "exercise": "Buat skala tipografi tiga tingkat (h1, h2, p) dengan kontras ukuran, weight, dan line-height yang nyaman di dark mode.",
    "officialUrl": "https://web.dev/learn/css/typography",
    "officialLabel": "web.dev Learn CSS: Typography",
    "youtubeUrl": "https://www.youtube.com/results?search_query=CSS%20Typography%20Best%20Practices%20Kevin%20Powell",
    "youtubeChannel": "Kevin Powell",
    "relatedTopics": [
      "CSS Units",
      "Colors dan Theme Variables",
      "CSS Architecture dan Performance"
    ]
  }),
  buildDoc({
    "id": "article:css-5",
    "slug": "css-colors-themes",
    "title": "Colors dan Theme Variables",
    "excerpt": "Penggunaan hex, rgb, hsl, serta token warna CSS Variables untuk dark dan light mode.",
    "category": "CSS",
    "level": "Intermediate",
    "tags": [
      "CSS",
      "Colors",
      "Variables"
    ],
    "date": "2026-12-05",
    "readTime": "6 mnt",
    "lang": "css",
    "objectives": [
      "Memilih format warna hex, rgba, dan hsl sesuai kebutuhan.",
      "Membangun sistem tema monochrome dark/light memakai custom properties.",
      "Menjaga rasio kontras teks terhadap latar belakang."
    ],
    "concept": "CSS custom properties (--var) memungkinkan seluruh permukaan, teks, border, dan warna aksen bahasa dikelola dari satu lokasi pusat sehingga pergantian dark mode dan light mode terjadi tanpa duplikasi rule.",
    "syntax": ":root {\n  --bg: #0f0f0f;\n  --fg: #f0f0f0;\n}",
    "code": ":root {\n  --bg: #0c0c0c;\n  --surface: #161616;\n  --border: #2a2a2a;\n  --fg: #f2f2f2;\n  --accent-css: #1572B6;\n}\n[data-theme=\"light\"] {\n  --bg: #fafafa;\n  --surface: #ffffff;\n  --border: #e5e5e5;\n  --fg: #141414;\n}\n.panel {\n  background: var(--surface);\n  color: var(--fg);\n  border: 1px solid var(--border);\n}",
    "explanation": "Cukup mengganti atribut data-theme pada elemen html, seluruh komponen yang memakai var(--surface) dan var(--fg) langsung berganti warna tanpa mengubah CSS komponen satu per satu.",
    "output": "Saat atribut data-theme bernilai light pada html, background dan teks panel berubah menjadi terang; tanpa atribut itu panel memakai tema gelap.",
    "usage": "Dipakai untuk sistem tema dark/light, token warna brand, dan konsistensi warna di seluruh komponen.",
    "scenarios": [
      "Tema monochrome dengan aksen identitas per bahasa hanya pada badge atau grafik.",
      "Transparansi backdrop modal memakai rgba tanpa memudarkan teks di dalamnya.",
      "Hover state yang konsisten di seluruh tombol dan kartu."
    ],
    "mistake": "Menurunkan opacity container saat hanya ingin membuat background transparan sehingga isi teks ikut pudar.",
    "bestPractice": "Beri nama variabel berdasarkan peran (--surface, --border, --fg-muted), bukan nama warna literal (--gray-900).",
    "exercise": "Buat toggle tema dark dan light berbasis atribut data-theme=\"light\" dengan 4 variabel warna utama.",
    "officialUrl": "https://web.dev/learn/css/color",
    "officialLabel": "web.dev Learn CSS: Color",
    "youtubeUrl": "https://www.youtube.com/results?search_query=CSS%20Variables%20Dark%20Mode%20Kevin%20Powell",
    "youtubeChannel": "Kevin Powell",
    "relatedTopics": [
      "Typography CSS",
      "Specificity dan Cascade",
      "CSS Architecture dan Performance"
    ]
  }),
  buildDoc({
    "id": "article:css-6",
    "slug": "css-specificity",
    "title": "Specificity dan Cascade",
    "excerpt": "Aturan prioritas ketika beberapa selector menargetkan elemen yang sama.",
    "category": "CSS",
    "level": "Intermediate",
    "tags": [
      "CSS",
      "Specificity",
      "Cascade"
    ],
    "date": "2026-12-06",
    "readTime": "7 mnt",
    "lang": "css",
    "objectives": [
      "Menghitung skor specificity (inline, ID, class, element).",
      "Memahami urutan cascade dan lapisan @layer.",
      "Menghindari penggunaan !important yang menyulitkan perawatan."
    ],
    "concept": "Saat dua aturan CSS bertentangan pada properti yang sama, browser membandingkan asal aturan, bobot specificity, lalu urutan penulisan paling akhir. Memahami mekanisme ini mencegah bug style yang tidak mau berubah.",
    "diagram": "Rendah  -> element / pseudo-element (0,0,1)\nSedang  -> class / attribute / pseudo-class (0,1,0)\nTinggi  -> ID selector (1,0,0)\nTertinggi -> inline style & !important",
    "syntax": ".btn { background: #222; }\n.btn.primary { background: #1572B6; }",
    "code": "button {\n  background: #1f1f1f;\n}\n.btn {\n  background: #2b2b2b;\n}\n.btn.is-active {\n  background: #1572B6;\n  color: #ffffff;\n}\n.btn.is-active:hover {\n  background: #1c85d1;\n}",
    "explanation": ".btn.is-active memiliki bobot (0,2,0) sehingga selalu mengalahkan .btn (0,1,0) dan button (0,0,1) tanpa memerlukan !important.",
    "output": "Tombol dengan class btn dan is-active tampil biru (#1572B6) dengan teks putih; saat hover warna berubah ke #1c85d1.",
    "usage": "Digunakan saat menata state aktif pada sidebar, tab filter, tombol, dan override komponen pihak ketiga.",
    "mistake": "Mengandalkan !important setiap kali style tidak teraplikasikan sehingga tim harus terus menumpuk !important baru.",
    "bestPractice": "Pertahankan selector berbasis class tetap datar dan manfaatkan @layer pada stylesheet besar.",
    "exercise": "Tulis tiga aturan yang menargetkan tautan menu aktif menggunakan element, class, dan ID lalu verifikasi mana yang menang di DevTools.",
    "officialUrl": "https://web.dev/learn/css/specificity",
    "officialLabel": "web.dev Learn CSS: Specificity",
    "youtubeUrl": "https://www.youtube.com/watch?v=Oh0TplG4nYw",
    "youtubeChannel": "Kevin Powell",
    "relatedTopics": [
      "CSS Box Model",
      "Colors dan Theme Variables",
      "CSS Architecture dan Performance"
    ]
  }),
  buildDoc({
    "id": "article:css-7",
    "slug": "css-flexbox-patterns",
    "title": "CSS Flexbox Patterns",
    "excerpt": "Pola tata letak satu dimensi untuk navbar, kartu sejajar, toolbar, dan centering.",
    "category": "CSS",
    "level": "Intermediate",
    "tags": [
      "CSS",
      "Flexbox",
      "Layout"
    ],
    "date": "2026-12-07",
    "readTime": "7 mnt",
    "lang": "css",
    "objectives": [
      "Menguasai main axis dan cross axis pada Flexbox.",
      "Menggunakan flex: 1, flex-wrap, dan gap tanpa margin hack.",
      "Memilih kapan Flexbox lebih tepat dibanding CSS Grid."
    ],
    "concept": "Flexbox dirancang untuk tata letak satu dimensi (baris atau kolom). Kontrol distribusi ruang dilakukan lewat justify-content (sumbu utama), align-items (sumbu silang), serta properti flex-grow/shrink/basis pada item anak.",
    "syntax": ".row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}",
    "code": ".toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n}\n.search-wrap {\n  flex: 1 1 240px;\n  min-width: 0;\n}\n.actions {\n  display: flex;\n  gap: 8px;\n}",
    "explanation": "min-width: 0 pada anak flex mencegah teks panjang atau input melebihi lebar parent di layar sempit. flex: 1 1 240px membuat kolom pencarian elastis tetapi otomatis turun baris di bawah 240px.",
    "output": "Toolbar menyusun input pencarian elastis di kiri dan tombol aksi di kanan; saat ruang kurang dari 240px, input turun baris tanpa menimpa tombol.",
    "usage": "Dipakai untuk toolbar pencarian, baris tombol aksi, kartu statistik, dan header responsif.",
    "scenarios": [
      "Baris header berisi logo, search input fleksibel, dan tombol tema.",
      "Daftar tag filter yang otomatis wrap rapi di layar HP.",
      "Centering teks atau ikon di tengah kartu."
    ],
    "mistake": "Lupa menambahkan min-width: 0 pada anak flex yang memuat teks panjang dengan ellipsis atau blok kode.",
    "bestPractice": "Gunakan gap daripada margin-right pada setiap item agar tepi ujung selalu rata.",
    "exercise": "Buat toolbar filter responsif dengan search input di kiri yang melebar otomatis dan dua tombol toggle view di kanan.",
    "officialUrl": "https://web.dev/learn/css/flexbox",
    "officialLabel": "web.dev Learn CSS: Flexbox",
    "youtubeUrl": "https://www.youtube.com/watch?v=fYq5PXgSsbE",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "CSS Grid Patterns",
      "Display dan Position",
      "CSS Overflow"
    ]
  }),
  buildDoc({
    "id": "article:css-8",
    "slug": "css-grid-patterns",
    "title": "CSS Grid Patterns",
    "excerpt": "Menyusun layout dua dimensi responsif menggunakan auto-fit, minmax, dan grid-template-areas.",
    "category": "CSS",
    "level": "Intermediate",
    "tags": [
      "CSS",
      "Grid",
      "Responsive"
    ],
    "date": "2026-12-08",
    "readTime": "8 mnt",
    "lang": "css",
    "objectives": [
      "Memahami perbedaan peran Grid (2D) dan Flexbox (1D).",
      "Membuat grid kartu responsif otomatis tanpa media query berlebihan.",
      "Menyusun layout sidebar dan konten utama memakai grid-template-columns."
    ],
    "concept": "CSS Grid mengontrol baris dan kolom secara bersamaan dari container induk. Satuan fr membagi sisa ruang tersedia secara proporsional, sementara kombinasi repeat(auto-fit, minmax(...)) menyesuaikan jumlah kolom otomatis mengikuti lebar layar.",
    "syntax": ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 16px;\n}",
    "code": ".shell {\n  display: grid;\n  grid-template-columns: 260px minmax(0, 1fr);\n  min-height: 100vh;\n}\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 16px;\n}",
    "explanation": "minmax(0, 1fr) pada area konten utama mencegah elemen lebar seperti tabel atau blok kode memaksa grid melampaui ukuran layar.",
    "output": "Halaman terbagi menjadi sidebar 260px dan area konten fleksibel; katalog kartu otomatis mengisi kolom kosong sesuai lebar layar.",
    "usage": "Dipakai untuk shell dashboard, galeri kartu katalog, dan layout dua kolom.",
    "scenarios": [
      "Kerangka utama website dokumentasi (sidebar tetap + area baca fleksibel).",
      "Grid katalog kartu artikel yang turun dari 3 ke 2 ke 1 kolom secara mulus.",
      "Dashboard statistik dengan beberapa kartu grafik berbeda lebar."
    ],
    "mistake": "Memakai 1fr tanpa minmax(0, 1fr) saat isi kolom berisi pre/code sehingga halaman memiliki scrollbar horizontal tak terduga.",
    "bestPractice": "Gunakan auto-fill untuk katalog artikel agar satu kartu tersisa tidak melar memenuhi seluruh layar.",
    "exercise": "Ubah grid kartu menjadi 1 kolom di bawah 640px, 2 kolom di tablet, dan otomatis penuh di desktop memakai repeat(auto-fill, minmax(240px, 1fr)).",
    "officialUrl": "https://web.dev/learn/css/grid",
    "officialLabel": "web.dev Learn CSS: Grid",
    "youtubeUrl": "https://www.youtube.com/watch?v=rg7Fvvl3taU",
    "youtubeChannel": "Kevin Powell",
    "relatedTopics": [
      "CSS Flexbox Patterns",
      "CSS Box Model",
      "CSS Overflow"
    ]
  }),
  buildDoc({
    "id": "article:css-9",
    "slug": "css-transitions",
    "title": "CSS Transitions dan Motion Aman",
    "excerpt": "Membuat transisi state halus sambil tetap ringan dan menghormati prefers-reduced-motion.",
    "category": "CSS",
    "level": "Intermediate",
    "tags": [
      "CSS",
      "Transition",
      "Animation"
    ],
    "date": "2026-12-09",
    "readTime": "6 mnt",
    "lang": "css",
    "objectives": [
      "Memilih properti CSS yang murah dianimasikan oleh GPU.",
      "Menulis transition spesifik dan durasi mikro yang responsif.",
      "Menonaktifkan animasi bagi pengguna dengan prefers-reduced-motion."
    ],
    "concept": "Transisi CSS menginterpolasi perubahan properti ketika state seperti :hover, :focus-visible, atau class aktif berubah. Menganimasikan transform dan opacity hanya memengaruhi tahap compositor GPU sehingga tidak memicu layout reflow mahal.",
    "syntax": ".btn {\n  transition: background-color 160ms ease, transform 160ms ease;\n}",
    "code": ".card {\n  border: 1px solid #262626;\n  transition: border-color 160ms ease, transform 160ms ease;\n}\n.card:hover {\n  border-color: #1572B6;\n  transform: translateY(-2px);\n}\n@media (prefers-reduced-motion: reduce) {\n  .card {\n    transition: none;\n  }\n}",
    "explanation": "Durasi 140ms sampai 200ms terasa gesit dan natural. Media query prefers-reduced-motion menjaga kenyamanan pengguna yang sensitif terhadap gerak.",
    "output": "Kartu terangkat 2px dan border berubah biru saat hover; pengguna dengan prefers-reduced-motion melihat perubahan tanpa animasi.",
    "usage": "Hover kartu katalog, fokus tombol, transisi drawer sidebar, dan fade-in modal.",
    "mistake": "Memakai transition: all 0.5s yang terasa lambat dan bisa memicu jitter ketika ukuran elemen berubah.",
    "bestPractice": "Selalu sebutkan properti spesifik dan prioritaskan transform serta opacity.",
    "exercise": "Tambahkan transisi fokus yang jelas pada input pencarian memakai :focus-visible dan hormati prefers-reduced-motion.",
    "officialUrl": "https://web.dev/learn/css/transitions",
    "officialLabel": "web.dev Learn CSS: Transitions",
    "youtubeUrl": "https://www.youtube.com/results?search_query=CSS%20Transitions%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "CSS Architecture dan Performance",
      "CSS Grid Patterns",
      "Specificity dan Cascade"
    ]
  }),
  buildDoc({
    "id": "article:css-10",
    "slug": "css-z-index",
    "title": "Z-Index dan Stacking Context",
    "excerpt": "Mengontrol lapisan depan-belakang elemen overlay tanpa angka z-index acak.",
    "category": "CSS",
    "level": "Advanced",
    "tags": [
      "CSS",
      "Z-Index",
      "Layout"
    ],
    "date": "2026-12-10",
    "readTime": "6 mnt",
    "lang": "css",
    "objectives": [
      "Memahami pemicu terciptanya stacking context baru.",
      "Mendiagnosis kenapa elemen z-index tinggi tetap tertutup elemen lain.",
      "Merancang skala z-index terstruktur menggunakan CSS variables."
    ],
    "concept": "z-index tidak membandingkan semua elemen di halaman secara global, melainkan hanya antar elemen dalam stacking context yang sama. Properti seperti transform, opacity kurang dari 1, filter, atau isolation: isolate otomatis membentuk stacking context baru.",
    "syntax": ":root {\n  --z-header: 20;\n  --z-dropdown: 30;\n  --z-modal: 50;\n}",
    "code": ":root {\n  --z-sticky: 20;\n  --z-popover: 30;\n  --z-modal: 50;\n}\n.page-header {\n  position: sticky;\n  top: 0;\n  z-index: var(--z-sticky);\n}\n.modal-overlay {\n  position: fixed;\n  inset: 0;\n  z-index: var(--z-modal);\n}\n.card-layer {\n  isolation: isolate;\n}",
    "explanation": "isolation: isolate mengurung z-index internal kartu agar tidak pernah bocor keluar dan menutupi navbar atau modal.",
    "output": "Header tetap di lapisan teratas saat sticky, overlay modal menutupi seluruh viewport, dan z-index di dalam kartu tidak bocor memengaruhi header.",
    "usage": "Memastikan command palette, dropdown menu, tooltip, dan modal dialog selalu berada pada lapisan yang benar.",
    "mistake": "Menulis z-index: 999999 tanpa memeriksa apakah parent memiliki transform atau opacity yang mengurung layer.",
    "bestPractice": "Simpan skala z-index di :root dan render modal pada level root dokumen (portal).",
    "exercise": "Buat komponen kartu dengan label overlay memakai isolation: isolate, lalu pastikan dropdown header tetap muncul di atas kartu.",
    "officialUrl": "https://web.dev/learn/css/z-index",
    "officialLabel": "web.dev Learn CSS: Z-Index",
    "youtubeUrl": "https://www.youtube.com/results?search_query=CSS%20Stacking%20Context%20Z-Index%20Kevin%20Powell",
    "youtubeChannel": "Kevin Powell",
    "relatedTopics": [
      "Display dan Position",
      "CSS Overflow",
      "CSS Architecture dan Performance"
    ]
  }),
  buildDoc({
    "id": "article:css-11",
    "slug": "css-overflow",
    "title": "CSS Overflow dan Scroll Containment",
    "excerpt": "Menangani blok kode panjang, tabel lebar, dan scrollbar horizontal secara bersih.",
    "category": "CSS",
    "level": "Intermediate",
    "tags": [
      "CSS",
      "Overflow",
      "Scroll"
    ],
    "date": "2026-12-11",
    "readTime": "5 mnt",
    "lang": "css",
    "objectives": [
      "Membedakan visible, hidden, clip, scroll, dan auto.",
      "Mempertahankan position: sticky tetap aktif saat memotong overflow.",
      "Mencegah halaman mobile bergeser ke samping akibat blok kode lebar."
    ],
    "concept": "Overflow mengatur apa yang terjadi saat isi melebihi kotak container. Nilai overflow: clip memotong konten tanpa membuat scroll container baru sehingga tidak merusak sticky positioning.",
    "syntax": ".code-scroll {\n  overflow-x: auto;\n  max-width: 100%;\n}",
    "code": ".doc-shell {\n  overflow-x: clip;\n}\n.table-wrap {\n  width: 100%;\n  overflow-x: auto;\n}\n.sidebar {\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}",
    "explanation": "overscroll-behavior: contain mencegah scroll sidebar menerus menggulir halaman utama ketika sudah sampai bawah.",
    "output": "Halaman tidak bergeser horizontal; blok kode dan tabel lebar menggulir di dalam wadahnya sendiri sementara sidebar menggulir vertikal tanpa merambat ke halaman.",
    "usage": "Pembungkus blok kode, tabel referensi port, dan panel sidebar panjang.",
    "mistake": "Memasang overflow: hidden di body atau html yang langsung mematikan navbar sticky di dalam halaman.",
    "bestPractice": "Perbaiki elemen penyebab melebar (misal min-width: 0) dan bungkus tabel atau blok kode dengan overflow-x: auto.",
    "exercise": "Uji blok kode panjang 120 karakter di layar 360px dan pastikan hanya blok kode yang bisa digeser horizontal, bukan seluruh halaman.",
    "officialUrl": "https://web.dev/learn/css/overflow",
    "officialLabel": "web.dev Learn CSS: Overflow",
    "youtubeUrl": "https://www.youtube.com/results?search_query=CSS%20Overflow%20Clip%20Hidden%20Auto%20Kevin%20Powell",
    "youtubeChannel": "Kevin Powell",
    "relatedTopics": [
      "CSS Grid Patterns",
      "Display dan Position",
      "CSS Flexbox Patterns"
    ]
  }),
  buildDoc({
    "id": "article:css-12",
    "slug": "css-architecture-perf",
    "title": "CSS Architecture dan Performance",
    "excerpt": "Menjaga CSS tetap ramping, terstruktur, cepat dirender, dan mudah dirawat dalam skala besar.",
    "category": "CSS",
    "level": "Advanced",
    "tags": [
      "CSS",
      "Architecture",
      "Performance"
    ],
    "date": "2026-12-12",
    "readTime": "7 mnt",
    "lang": "css",
    "objectives": [
      "Menggunakan @layer untuk mengatur urutan prioritas tanpa konflik specificity.",
      "Mengurangi ukuran CSS dan biaya paint/layout di perangkat berspesifikasi rendah.",
      "Memanfaatkan content-visibility untuk artikel panjang."
    ],
    "concept": "Arsitektur CSS modern memisahkan token, reset, layout, dan komponen ke dalam lapisan @layer. Untuk halaman dokumentasi panjang, properti content-visibility: auto menunda rendering blok di luar viewport sehingga waktu muat awal lebih cepat.",
    "syntax": "@layer reset, tokens, layout, components;",
    "code": "@layer reset, tokens, components;\n@layer reset {\n  *, *::before, *::after { box-sizing: border-box; }\n}\n@layer tokens {\n  :root { --bg: #0c0c0c; --fg: #f0f0f0; }\n}\n@layer components {\n  .doc-section {\n    content-visibility: auto;\n    contain-intrinsic-size: 400px;\n  }\n}",
    "explanation": "Aturan di layer components selalu mengalahkan reset meskipun specificity selector di reset lebih tinggi. content-visibility: auto menghemat pekerjaan browser saat merender banyak kartu.",
    "output": "Urutan layer menjadi reset, tokens, lalu components; kartu panjang dirender bertahap saat mendekati viewport tanpa menunggu seluruh halaman selesai dihitung.",
    "usage": "Dipakai pada proyek CSS berskala besar, design system, dan halaman dokumentasi dengan banyak kartu.",
    "scenarios": [
      "Skalabilitas website dokumentasi dengan ratusan artikel dan dashboard analitik.",
      "Optimasi performa scroll pada laptop hemat daya atau ponsel kelas menengah.",
      "Mengurangi konflik style ketika memakai library CSS utilitas dan CSS kustom bersama."
    ],
    "mistake": "Membuat selector bersarang 5 tingkat (.page .wrap .card ul li a) yang memperlambat pembacaan dan menyulitkan override.",
    "bestPractice": "Gunakan selector datar berbasis class, audit CSS tak terpakai saat build, dan jaga kontras aksesibilitas WCAG AA.",
    "exercise": "Kelompokkan file CSS utama Anda ke tiga layer (@layer reset, tokens, components) dan periksa di DevTools urutan cascade yang aktif.",
    "officialUrl": "https://web.dev/learn/css/conclusion",
    "officialLabel": "web.dev Learn CSS Guide",
    "youtubeUrl": "https://www.youtube.com/watch?v=aEj6k-gi9-s",
    "youtubeChannel": "Coding2GO",
    "relatedTopics": [
      "Specificity dan Cascade",
      "Colors dan Theme Variables",
      "CSS Transitions dan Motion Aman"
    ]
  }),
];
