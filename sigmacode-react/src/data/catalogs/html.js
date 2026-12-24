import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:html-1",
    slug: "html-pengenalan",
    title: "Pengenalan HTML",
    excerpt: "Memahami peran HTML sebagai kerangka struktur setiap halaman web.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Dasar", "Web"],
    date: "2026-12-01",
    readTime: "4 mnt",
    lang: "html",
    objectives: [
      "Menjelaskan peran HTML sebagai bahasa markup struktur halaman.",
      "Mengenali elemen, tag pembuka, tag penutup, dan isi elemen.",
      "Membedakan tugas struktur HTML dan presentasi visual CSS."
    ],
    concept: "HTML (HyperText Markup Language) adalah bahasa markup untuk menyusun elemen halaman web seperti judul, paragraf, tautan, gambar, dan forms.",
    syntax: "<namatag>Isi konten</namatag>",
    code: `<article>
  <h1>Catatan Jaringan</h1>
  <p>HTML menyusun struktur informasi.</p>
</article>`,
    explanation: "Tag pembuka <article> dan penutup </article> membungkus satu unit konten mandiri berisi judul utama dan paragraf.",
    output: "Browser menampilkan judul 'Catatan Jaringan' diikuti paragraf 'HTML menyusun struktur informasi.'",
    usage: "Dipakai sebagai fondasi antarmuka aplikasi web, dokumentasi teknis, dan landing page sebelum diberi style CSS dan logika JavaScript.",
    mistake: "Menggunakan HTML untuk mengatur jarak atau warna visual menggunakan atribut lama seperti align atau bgcolor.",
    bestPractice: "Fokuskan HTML hanya pada makna dan struktur konten; serahkan tampilan ke CSS.",
    exercise: "Buat halaman artikel berisi satu h1, dua paragraf, dan satu tautan ke situs referensi lalu buka di browser.",
    officialUrl: "https://web.dev/learn/html/overview/",
    officialLabel: "web.dev Learn HTML: Overview",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Full+Course+freeCodeCamp",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Struktur Dasar Dokumen HTML", "HTML Elements dan Attributes", "Semantic HTML"]
  }),
  buildDoc({
    id: "article:html-2",
    slug: "html-struktur-dasar",
    title: "Struktur Dasar Dokumen HTML",
    excerpt: "Susunan minimal dokumen HTML5 lengkap dengan deklarasi doctype dan metadata viewport.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Struktur", "Meta"],
    date: "2026-12-02",
    readTime: "4 mnt",
    lang: "html",
    objectives: [
      "Menulis kerangka dokumen HTML5 dari doctype hingga penutup html.",
      "Mengatur charset, viewport, dan title di dalam head.",
      "Menempatkan konten utama di dalam body."
    ],
    concept: "Setiap file HTML5 dimulai dari deklarasi doctype agar browser merender dalam standards mode, lalu elemen html, head, dan body.",
    syntax: `<!doctype html>
<html lang="id">
  <head></head>
  <body></body>
</html>`,
    code: `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SigmaCode</title>
</head>
<body>
  <main>Konten utama</main>
</body>
</html>`,
    explanation: "Meta charset UTF-8 mendukung karakter internasional, viewport menyesuaikan lebar layar perangkat mobile, dan title tampil pada tab browser.",
    output: "Tab browser berjudul 'SigmaCode' dan halaman menampilkan teks 'Konten utama'.",
    usage: "Menjadi template awal setiap halaman statis maupun entry point SPA seperti index.html pada Vite.",
    mistake: "Melupakan tag meta viewport sehingga halaman tampak mengecil saat dibuka di ponsel.",
    bestPractice: "Selalu isi atribut lang pada tag html sesuai bahasa konten agar screen reader membaca dengan pelafalan tepat.",
    exercise: "Salin kerangka di atas, ubah title dan isi main, lalu pastikan tampilan mobile tidak perlu zoom.",
    officialUrl: "https://web.dev/learn/html/document-structure/",
    officialLabel: "web.dev Learn HTML: Document Structure",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Crash+Course+Traversy+Media",
    youtubeChannel: "Traversy Media",
    relatedTopics: ["Pengenalan HTML", "SEO Dasar HTML", "HTML Elements dan Attributes"]
  }),
  buildDoc({
    id: "article:html-3",
    slug: "html-elements-attributes",
    title: "HTML Elements dan Attributes",
    excerpt: "Perbedaan elemen berpasangan, void element, dan penulisan atribut standar.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Elements", "Attributes"],
    date: "2026-12-03",
    readTime: "4 mnt",
    lang: "html",
    objectives: [
      "Membedakan elemen berpasangan dan void element.",
      "Menulis atribut dengan nilai dalam tanda kutip ganda.",
      "Menggunakan atribut rel dan target pada tautan eksternal secara aman."
    ],
    concept: "Elemen terdiri dari tag pembuka, isi, dan penutup. Void elements seperti img, input, dan br tidak memiliki tag penutup. Attributes memberi informasi tambahan.",
    syntax: '<tag atribut="nilai">Isi</tag>',
    code: `<a href="https://web.dev/learn/html/" target="_blank" rel="noopener noreferrer" id="doc-link">
  Buka Referensi
</a>
<br>
<input type="email" name="email" required>`,
    explanation: "Atribut href menentukan tujuan tautan, rel=\"noopener noreferrer\" menjaga keamanan tab baru, dan required mengaktifkan validasi forms bawaan browser.",
    output: "Tautan 'Buka Referensi' membuka web.dev di tab baru; input email wajib diisi sebelum submit.",
    usage: "Digunakan di seluruh elemen interaktif, seleksi CSS, serta manipulasi DOM dengan JavaScript.",
    mistake: "Menggunakan nilai id yang sama pada lebih dari satu elemen dalam satu halaman.",
    bestPractice: "Tulis nama tag dan atribut dengan huruf kecil dan selalu apit nilai atribut dengan tanda kutip ganda.",
    exercise: "Buat tautan eksternal dengan target dan rel yang aman, lalu tambahkan input teks berlabel dengan atribut name.",
    officialUrl: "https://web.dev/learn/html/attributes/",
    officialLabel: "web.dev Learn HTML: Attributes",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Elements+and+Attributes+Bro+Code",
    youtubeChannel: "Bro Code",
    relatedTopics: ["Pengenalan HTML", "Links dan Images", "Forms dan Input Types"]
  }),
  buildDoc({
    id: "article:html-4",
    slug: "html-heading-paragraph",
    title: "Heading dan Paragraph",
    excerpt: "Membangun hierarki bacaan yang jelas menggunakan h1 sampai h6 dan p.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Typography", "Struktur"],
    date: "2026-12-04",
    readTime: "3 mnt",
    lang: "html",
    objectives: [
      "Menyusun hierarki heading dari h1 hingga h2 secara berurutan.",
      "Membagi teks menjadi paragraf yang mudah dibaca.",
      "Memahami heading sebagai struktur dokumen, bukan sekadar ukuran huruf."
    ],
    concept: "Heading membentuk kerangka dokumen bertingkat dari h1 (tertinggi) hingga h6 (terendah), sedangkan p membungkus teks paragraf.",
    syntax: "<h1>Judul</h1>\n<h2>Subjudul</h2>\n<p>Isi paragraf.</p>",
    code: `<section>
  <h1>Panduan Linux</h1>
  <p>Dasar penggunaan terminal untuk administrasi harian.</p>
  <h2>Manajemen File</h2>
  <p>Gunakan perintah ls, cd, dan mkdir secara bertahap.</p>
</section>`,
    explanation: "Mesin pencari dan pembaca layar memakai urutan heading untuk memahami hubungan antarbagian dokumen.",
    output: "Judul 'Panduan Linux' diikuti paragraf dan subjudul 'Manajemen File' beserta penjelasannya.",
    usage: "Sangat krusial untuk halaman artikel, dokumentasi, dan pembuatan Table of Contents otomatis.",
    mistake: "Memilih h4 hanya karena ukuran hurufnya terasa pas, padahal melompati h2 dan h3.",
    bestPractice: "Gunakan satu h1 untuk topik utama halaman dan atur ukuran visualnya menggunakan CSS.",
    exercise: "Buat outline artikel tiga bagian memakai satu h1, tiga h2, dan satu paragraf di setiap bagian.",
    officialUrl: "https://www.w3.org/WAI/tutorials/page-structure/headings/",
    officialLabel: "W3C WAI: Headings",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Tutorial+for+Beginners+Programming+with+Mosh",
    youtubeChannel: "Programming with Mosh",
    relatedTopics: ["Text Formatting", "Semantic HTML", "SEO Dasar HTML"]
  }),
  buildDoc({
    id: "article:html-5",
    slug: "html-text-formatting",
    title: "Text Formatting",
    excerpt: "Membedakan elemen penekanan makna semantik seperti strong, em, code, dan mark.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Text", "Semantic"],
    date: "2026-12-05",
    readTime: "4 mnt",
    lang: "html",
    objectives: [
      "Memilih strong dan em untuk penekanan makna, bukan b atau i.",
      "Membungkus kode inline dan kutipan memakai code serta blockquote.",
      "Memakai mark untuk menyorot bagian penting tanpa mengubah makna."
    ],
    concept: "HTML menyediakan elemen formatting yang membawa makna semantik, bukan sekadar tebal atau miring secara visual.",
    syntax: "<strong>penting</strong> <em>penekanan</em> <code>perintah</code>",
    code: `<p>
  Pastikan menjalankan <code>npm run build</code> sebelum deploy.
  <strong>Jangan</strong> unggah file <mark>.env</mark> ke repository.
</p>
<blockquote cite="https://web.dev/learn/html/">
  Dokumentasi yang baik mengurangi kesalahan konfigurasi.
</blockquote>`,
    explanation: "strong menandai tingkat kepentingan tinggi, mark menyoroti kata kunci, code membungkus potongan perintah inline, dan blockquote menandai kutipan.",
    output: "Kata 'Jangan' tampil tebal, '.env' disorot, perintah tampil monospace, dan kutipan menjorok.",
    usage: "Dipakai dalam panduan teknis, artikel blog, dan referensi CLI.",
    mistake: "Memakai b atau i untuk pesan peringatan penting yang seharusnya memakai strong atau em.",
    bestPractice: "Gunakan pre digabung code untuk blok kode multi-baris agar indentasi tetap terjaga.",
    exercise: "Tulis paragraf peringatan yang memuat satu strong, satu mark, dan satu code lalu bandingkan tampilannya.",
    officialUrl: "https://web.dev/learn/html/text-basics/",
    officialLabel: "web.dev Learn HTML: Text Basics",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Text+Formatting+Bro+Code",
    youtubeChannel: "Bro Code",
    relatedTopics: ["Heading dan Paragraph", "HTML Entities", "Semantic HTML"]
  }),
  buildDoc({
    id: "article:html-6",
    slug: "html-links-images",
    title: "Links dan Images",
    excerpt: "Mengelola tautan internal, eksternal, anchor, dan gambar responsif.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Links", "Images"],
    date: "2026-12-06",
    readTime: "5 mnt",
    lang: "html",
    objectives: [
      "Membuat tautan internal, eksternal, dan anchor ke bagian halaman.",
      "Menulis atribut alt deskriptif pada gambar informatif.",
      "Mencegah layout shift dengan width, height, dan loading lazy."
    ],
    concept: "Elemen a menghubungkan antarhalaman atau bagian dokumen, sementara img menampilkan aset visual beserta teks alternatif alt.",
    syntax: `<a href="url">Teks</a>
<img src="file.webp" alt="Deskripsi">`,
    code: `<a href="#topologi">Lihat Topologi</a>
<figure>
  <img src="/diagram-vlan.webp" alt="Diagram pembagian VLAN 10 dan VLAN 20" width="800" height="450" loading="lazy">
  <figcaption>Topologi jaringan lab</figcaption>
</figure>`,
    explanation: "Atribut width dan height mencegah layout shift saat gambar dimuat, sedangkan loading=\"lazy\" menunda pemuatan gambar di luar layar.",
    output: "Tautan melompat ke bagian #topologi dan gambar diagram tampil dengan caption 'Topologi jaringan lab'.",
    usage: "Menghubungkan navigasi menu, tautan unduhan, galeri project, dan diagram dokumentasi.",
    mistake: "Membiarkan atribut alt kosong atau berisi nama file seperti img123.png pada gambar informatif.",
    bestPractice: "Gunakan format modern seperti WebP dan berikan alt deskriptif untuk gambar konten.",
    exercise: "Buat figure berisi gambar dengan alt, width, height, dan figcaption lalu tambahkan anchor ke elemen ber-id.",
    officialUrl: "https://html.spec.whatwg.org/multipage/images.html",
    officialLabel: "WHATWG HTML: Images",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Links+and+Images+Net+Ninja",
    youtubeChannel: "The Net Ninja",
    relatedTopics: ["HTML Elements dan Attributes", "HTML Accessibility", "HTML Best Practices"]
  }),
  buildDoc({
    id: "article:html-7",
    slug: "html-lists",
    title: "Lists",
    excerpt: "Menyusun daftar tidak berurutan, berurutan, dan daftar definisi.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Lists", "Struktur"],
    date: "2026-12-07",
    readTime: "3 mnt",
    lang: "html",
    objectives: [
      "Memilih ul, ol, atau dl sesuai jenis informasi.",
      "Membungkus setiap item daftar dengan li.",
      "Menyusun pasangan istilah dan definisi memakai dt serta dd."
    ],
    concept: "HTML memiliki tiga jenis lists: ul (poin tanpa urutan), ol (langkah berurutan), dan dl (pasangan istilah serta penjelasan).",
    syntax: "<ul><li>Item</li></ul>\n<ol><li>Langkah</li></ol>",
    code: `<ol>
  <li>Clone repository</li>
  <li>Jalankan npm install</li>
  <li>Jalankan npm run dev</li>
</ol>
<dl>
  <dt>DNS</dt>
  <dd>Menerjemahkan domain ke alamat IP.</dd>
</dl>`,
    explanation: "ol menegaskan urutan eksekusi langkah yang tidak boleh tertukar, sedangkan dl cocok untuk glosarium istilah teknis.",
    output: "Daftar langkah bernomor 1 sampai 3 diikuti istilah DNS dengan penjelasannya.",
    usage: "Dipakai untuk daftar fitur, menu navigasi, instruksi instalasi, dan pasangan key-value metadata.",
    mistake: "Menaruh elemen div atau p langsung sebagai anak ul tanpa membungkusnya dalam li.",
    bestPractice: "Gunakan ul untuk menu navigasi di dalam tag nav agar struktur terbaca rapi oleh screen reader.",
    exercise: "Buat daftar langkah instalasi memakai ol dan glosarium tiga istilah jaringan memakai dl.",
    officialUrl: "https://web.dev/learn/html/lists/",
    officialLabel: "web.dev Learn HTML: Lists",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Lists+Bro+Code",
    youtubeChannel: "Bro Code",
    relatedTopics: ["Semantic HTML", "Tables", "HTML Best Practices"]
  }),
  buildDoc({
    id: "article:html-8",
    slug: "html-tables",
    title: "Tables",
    excerpt: "Menampilkan data tabular secara semantik dengan thead, tbody, dan scope.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Tables", "Data"],
    date: "2026-12-08",
    readTime: "5 mnt",
    lang: "html",
    objectives: [
      "Menyusun tabel data memakai caption, thead, tbody, dan tfoot.",
      "Menulis th dengan scope yang tepat untuk aksesibilitas.",
      "Membedakan kegunaan tabel data dan tabel layout."
    ],
    concept: "Elemen table dirancang khusus untuk data baris dan kolom dengan pemisahan header (thead), isi (tbody), dan footer (tfoot).",
    syntax: "<table><thead><tr><th>Kolom</th></tr></thead><tbody><tr><td>Data</td></tr></tbody></table>",
    code: `<table>
  <caption>Daftar Port Umum</caption>
  <thead>
    <tr>
      <th scope="col">Layanan</th>
      <th scope="col">Port</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>SSH</td><td>22</td></tr>
    <tr><td>HTTPS</td><td>443</td></tr>
  </tbody>
</table>`,
    explanation: "Atribut scope=\"col\" mengaitkan setiap sel header dengan kolom di bawahnya sehingga navigasi tabel mudah dipahami alat bantu.",
    output: "Tabel berjudul 'Daftar Port Umum' menampilkan header Layanan dan Port serta baris SSH 22 dan HTTPS 443.",
    usage: "Menyajikan tabel referensi port, perbandingan spesifikasi, atau jadwal kegiatan.",
    mistake: "Menggunakan table untuk menyusun layout halaman website.",
    bestPractice: "Bungkus tabel lebar di dalam container dengan overflow-x: auto agar tetap rapi di layar mobile.",
    exercise: "Buat tabel dua kolom berisi tiga layanan dan portnya lengkap dengan caption serta scope pada header.",
    officialUrl: "https://web.dev/learn/html/tables/",
    officialLabel: "web.dev Learn HTML: Tables",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Tables+Tutorial+Web+Dev+Simplified",
    youtubeChannel: "Web Dev Simplified",
    relatedTopics: ["Lists", "HTML Accessibility", "HTML Best Practices"]
  }),
  buildDoc({
    id: "article:html-9",
    slug: "html-forms-input",
    title: "Forms dan Input Types",
    excerpt: "Membangun formulir interaktif lengkap dengan label dan validasi bawaan.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Forms", "Inputs"],
    date: "2026-12-09",
    readTime: "6 mnt",
    lang: "html",
    objectives: [
      "Menghubungkan label dan input memakai atribut for serta id.",
      "Memilih type input yang sesuai untuk email, teks, dan tombol submit.",
      "Memanfaatkan validasi required serta minlength bawaan browser."
    ],
    concept: "Elemen form mengumpulkan masukan pengguna melalui input, select, dan textarea yang terhubung dengan label eksplisit.",
    syntax: `<form action="/kirim" method="post">
  <label for="u">Nama</label>
  <input id="u" type="text">
</form>`,
    code: `<form action="/kontak" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required autocomplete="email">
  <label for="pesan">Pesan</label>
  <textarea id="pesan" name="pesan" rows="3" minlength="10" required></textarea>
  <button type="submit">Kirim</button>
</form>`,
    explanation: "Hubungan atribut for dan id membuat klik pada label langsung memfokuskan input. Atribut type=\"email\" memunculkan keyboard khusus di ponsel.",
    output: "Form menampilkan field Email dan Pesan dengan validasi required serta batas minimal 10 karakter.",
    usage: "Dipakai pada form login, registrasi, pencarian, dan pengiriman tiket dukungan.",
    mistake: "Menghilangkan label dan hanya mengandalkan placeholder sebagai petunjuk kolom.",
    bestPractice: "Tetap lakukan validasi di sisi server karena validasi HTML hanya bekerja di browser.",
    exercise: "Tambahkan field nama dengan autocomplete=\"name\" dan tombol submit pada form kontak di atas.",
    officialUrl: "https://web.dev/learn/forms/",
    officialLabel: "web.dev Learn Forms",
    youtubeUrl: "https://www.youtube.com/results?search_query=Learn+HTML+Forms+Web+Dev+Simplified",
    youtubeChannel: "Web Dev Simplified",
    relatedTopics: ["HTML Accessibility", "HTML Elements dan Attributes", "HTML5 API"]
  }),
  buildDoc({
    id: "article:html-10",
    slug: "html-semantic",
    title: "Semantic HTML",
    excerpt: "Mengganti tumpukan div dengan landmark header, nav, main, article, dan footer.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Semantic", "Accessibility"],
    date: "2026-12-10",
    readTime: "5 mnt",
    lang: "html",
    objectives: [
      "Mengidentifikasi landmark utama HTML5 dan kegunaannya.",
      "Menyusun halaman dengan satu main serta article dan aside.",
      "Mengurangi penggunaan div tanpa makna."
    ],
    concept: "Semantic HTML memberi arti struktural pada setiap blok halaman sehingga mesin pencari dan assistive technology dapat melompat langsung ke bagian yang tepat.",
    syntax: "<header></header>\n<nav></nav>\n<main><article></article></main>\n<footer></footer>",
    code: `<header>SigmaCode</header>
<nav aria-label="Utama">
  <a href="/docs">Dokumentasi</a>
</nav>
<main>
  <article>
    <h1>Ownership di Rust</h1>
    <p>Ringkasan pengelolaan memori tanpa garbage collector.</p>
  </article>
  <aside>Daftar Isi</aside>
</main>
<footer>Hak cipta 2026</footer>`,
    explanation: "Landmark main menandai isi inti, aside memuat info pendukung seperti TOC, dan nav mengelompokkan tautan navigasi.",
    output: "Halaman tersusun dari header, nav, main berisi article dan aside, lalu footer.",
    usage: "Menjadi standar wajib pada platform dokumentasi, dashboard, dan aplikasi web modern.",
    mistake: "Menaruh lebih dari satu elemen main yang terlihat bersamaan dalam satu halaman.",
    bestPractice: "Gunakan div hanya untuk kebutuhan pembungkus tata letak CSS tanpa makna konten.",
    exercise: "Ubah halaman portofolio berbasis div menjadi struktur header, nav, main, section, article, dan footer.",
    officialUrl: "https://web.dev/learn/html/landmarks/",
    officialLabel: "web.dev Learn HTML: Landmarks",
    youtubeUrl: "https://www.youtube.com/results?search_query=Semantic+HTML+Net+Ninja",
    youtubeChannel: "The Net Ninja",
    relatedTopics: ["HTML Accessibility", "SEO Dasar HTML", "Heading dan Paragraph"]
  }),
  buildDoc({
    id: "article:html-11",
    slug: "html-audio-video",
    title: "Audio dan Video",
    excerpt: "Menyematkan media native HTML5 lengkap dengan controls, fallback, dan caption.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Media", "HTML5"],
    date: "2026-12-11",
    readTime: "4 mnt",
    lang: "html",
    objectives: [
      "Menyematkan audio dan video dengan atribut controls.",
      "Menyediakan beberapa source dan teks fallback untuk browser lama.",
      "Menambahkan track caption pada video agar dapat diakses."
    ],
    concept: "Tag audio dan video memutar media langsung di browser tanpa plugin tambahan serta mendukung banyak format sumber.",
    syntax: '<video controls><source src="file.mp4" type="video/mp4"></video>',
    code: `<audio controls preload="metadata">
  <source src="/audio/demo.mp3" type="audio/mpeg">
  Browser tidak mendukung audio HTML5.
</audio>
<video controls width="640" poster="/cover.webp">
  <source src="/video/lab.mp4" type="video/mp4">
  <track kind="captions" src="/video/lab-id.vtt" srclang="id" label="Indonesia">
</video>`,
    explanation: "preload=\"metadata\" menghemat kuota karena hanya memuat durasi dan info awal; tag track menambahkan subtitle terstruktur.",
    output: "Kontrol pemutar audio dan video muncul; video menampilkan poster serta caption berbahasa Indonesia.",
    usage: "Menampilkan demo rekaman layar project, pratinjau suara, dan materi tutorial interaktif.",
    mistake: "Mengaktifkan autoplay dengan suara karena hampir semua browser modern memblokirnya.",
    bestPractice: "Sediakan poster dan subtitle agar media tetap jelas sebelum diputar maupun saat tanpa suara.",
    exercise: "Tambahkan video dengan dua source berbeda format dan track caption, lalu uji kontrol play serta mute.",
    officialUrl: "https://html.spec.whatwg.org/multipage/media.html",
    officialLabel: "WHATWG HTML: Media",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Audio+and+Video+Bro+Code",
    youtubeChannel: "Bro Code",
    relatedTopics: ["HTML5 API", "HTML Accessibility", "HTML Best Practices"]
  }),
  buildDoc({
    id: "article:html-12",
    slug: "html-entities",
    title: "HTML Entities",
    excerpt: "Menulis karakter khusus yang bentrok dengan sintaks tag HTML secara aman.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "Entities", "Syntax"],
    date: "2026-12-12",
    readTime: "3 mnt",
    lang: "html",
    objectives: [
      "Menggunakan &lt; dan &gt; untuk menampilkan tanda kurung sudut sebagai teks.",
      "Menulis ampersand sebagai &amp; agar tidak memulai entitas baru.",
      "Memakai named entity seperti &copy; dan &mdash; dengan tepat."
    ],
    concept: "HTML Entities mewakili karakter terlarang atau khusus seperti tanda kurung sudut dan ampersand agar browser menampilkannya sebagai teks, bukan tag.",
    syntax: "&nama; atau &#kode;",
    code: `<pre><code>&lt;div class=&quot;box&quot;&gt;A &amp; B&lt;/div&gt;</code></pre>
<p>&copy; 2026 SigmaCode &mdash; Dokumentasi Teknis</p>`,
    explanation: "&lt; menghasilkan <, &gt; menghasilkan >, &amp; menghasilkan &, dan &copy; menampilkan simbol hak cipta standar.",
    output: "Teks contoh menampilkan <div class=\"box\">A & B</div> serta baris hak cipta dengan simbol &copy; dan em dash.",
    usage: "Penting saat menampilkan contoh kode HTML di halaman dokumentasi atau menghindari bug karakter khusus.",
    mistake: "Menulis tag mentah di dalam pre tanpa escaping sehingga browser langsung mengeksekusinya sebagai elemen.",
    bestPractice: "Gunakan named entity yang mudah dibaca dan hindari menyisipkan kode entitas spasi mentah seperti &#x20;.",
    exercise: "Tampilkan potongan kode <a href=\"#\">Tautan</a> di dalam elemen code tanpa dieksekusi browser.",
    officialUrl: "https://html.spec.whatwg.org/multipage/syntax.html#character-references",
    officialLabel: "WHATWG HTML: Character References",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Entities+Programming+with+Mosh",
    youtubeChannel: "Programming with Mosh",
    relatedTopics: ["Text Formatting", "HTML Elements dan Attributes", "HTML Best Practices"]
  }),
  buildDoc({
    id: "article:html-13",
    slug: "html-accessibility",
    title: "HTML Accessibility",
    excerpt: "Prinsip dasar aksesibilitas web dengan navigasi keyboard, label, dan ARIA seperlunya.",
    category: "HTML",
    level: "Intermediate",
    tags: ["HTML", "Accessibility", "ARIA"],
    date: "2026-12-13",
    readTime: "5 mnt",
    lang: "html",
    objectives: [
      "Memastikan seluruh kontrol dapat dioperasikan dengan keyboard.",
      "Mengaitkan label dengan input serta memberi nama pada tombol ikon.",
      "Memakai atribut ARIA hanya saat elemen native belum mencukupi."
    ],
    concept: "Accessibility (a11y) memastikan situs tetap bisa dipakai pengguna keyboard, pembaca layar, maupun kondisi kontras terbatas.",
    syntax: '<button type="button" aria-label="Tutup">X</button>',
    code: `<a href="#konten" class="skip-link">Lewati ke konten</a>
<button type="button" aria-expanded="false" aria-controls="panel-menu">
  Buka Menu
</button>
<div id="panel-menu" role="region" aria-label="Daftar menu" hidden></div>`,
    explanation: "aria-expanded menyampaikan status buka atau tutup kepada screen reader, sementara skip-link menghemat tabbing di halaman penuh navigasi.",
    output: "Skip link terlihat saat menerima fokus Tab; tombol menu mengumumkan status tertutup dan mengendalikan panel-menu.",
    usage: "Diterapkan pada modal, command palette, drawer mobile, forms, dan tombol ikon tanpa teks.",
    mistake: "Membuat div dengan event onClick sebagai pengganti button sehingga tidak bisa diakses dengan tombol Tab dan Enter.",
    bestPractice: "Dahulukan elemen HTML native sebelum menambah atribut ARIA tambahan.",
    exercise: "Perbaiki tombol ikon hapus berbasis div menjadi button dengan aria-label dan pastikan fokus terlihat jelas.",
    officialUrl: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
    officialLabel: "W3C WAI: Accessibility Introduction",
    youtubeUrl: "https://www.youtube.com/results?search_query=Web+Accessibility+Crash+Course+freeCodeCamp",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Semantic HTML", "Forms dan Input Types", "Tables"]
  }),
  buildDoc({
    id: "article:html-14",
    slug: "html-seo-dasar",
    title: "SEO Dasar HTML",
    excerpt: "Menyiapkan metadata head, canonical, dan struktur URL agar mudah diindeks.",
    category: "HTML",
    level: "Beginner",
    tags: ["HTML", "SEO", "Meta"],
    date: "2026-12-14",
    readTime: "4 mnt",
    lang: "html",
    objectives: [
      "Menulis title dan meta description yang unik untuk setiap halaman.",
      "Memasang tautan canonical untuk mencegah konten duplikat.",
      "Menambahkan tag Open Graph dasar untuk pratinjau tautan."
    ],
    concept: "SEO on-page di HTML berfokus pada keterbacaan struktur dokumen oleh mesin pencari melalui title unik, meta description, canonical, dan heading yang jelas.",
    syntax: '<meta name="description" content="Ringkasan halaman">',
    code: `<title>Panduan Flexbox CSS | SigmaCode</title>
<meta name="description" content="Penjelasan lengkap properti container dan item pada CSS Flexbox.">
<link rel="canonical" href="https://example.com/docs/flexbox">
<meta property="og:title" content="Panduan Flexbox CSS">
<meta property="og:type" content="article">`,
    explanation: "Tag description menjadi ringkasan di hasil pencarian, canonical mencegah isu konten duplikat, dan Open Graph merapikan pratinjau tautan.",
    output: "Tab browser menampilkan judul 'Panduan Flexbox CSS | SigmaCode'; crawler membaca description, canonical, dan metadata Open Graph.",
    usage: "Wajib diterapkan pada dokumentasi publik, artikel blog, dan halaman portofolio.",
    mistake: "Memakai judul halaman yang sama persis di seluruh halaman website.",
    bestPractice: "Buat title singkat di bawah 60 karakter dan meta description deskriptif sekitar 140 sampai 160 karakter.",
    exercise: "Tulis head SEO untuk halaman artikel baru lengkap dengan title, description, canonical, dan og:title.",
    officialUrl: "https://developers.google.com/search/docs/appearance/title-link",
    officialLabel: "Google Search Central: Title Links",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+SEO+Meta+Tags+Fireship",
    youtubeChannel: "Fireship",
    relatedTopics: ["Struktur Dasar Dokumen HTML", "Heading dan Paragraph", "Semantic HTML"]
  }),
  buildDoc({
    id: "article:html-15",
    slug: "html-5-api",
    title: "HTML5 API",
    excerpt: "Penggunaan API bawaan browser seperti dialog native, details, dan controls.",
    category: "HTML",
    level: "Intermediate",
    tags: ["HTML", "HTML5", "API"],
    date: "2026-12-15",
    readTime: "5 mnt",
    lang: "html",
    objectives: [
      "Membuat akordeon tanpa JavaScript memakai details dan summary.",
      "Menggunakan elemen dialog untuk modal native dengan tombol Esc.",
      "Mengetahui kapan API browser perlu fallback."
    ],
    concept: "HTML5 melengkapi elemen statis dengan API bawaan seperti dialog, details, dan Web Storage tanpa library berat.",
    syntax: "<details><summary>Judul</summary>Isi</details>",
    code: `<details>
  <summary>Lihat konfigurasi Nginx</summary>
  <pre><code>server_name example.com;</code></pre>
</details>
<dialog id="info">
  <p>Tersimpan di browser lokal.</p>
  <form method="dialog"><button>Tutup</button></form>
</dialog>`,
    explanation: "details bekerja sebagai akordeon native tanpa JavaScript, sedangkan dialog menangani fokus dan tombol Esc secara otomatis.",
    output: "Ringkasan dapat dibuka untuk melihat blok konfigurasi; saat dialog ditampilkan, tombol Tutup menutupnya.",
    usage: "Cocok untuk FAQ dokumentasi, panel detail tambahan, dan penyimpanan preferensi lokal.",
    mistake: "Membangun ulang perilaku modal dan accordion yang rumit tanpa memanfaatkan fitur native browser.",
    bestPractice: "Cek dukungan browser dan sediakan fallback aman jika memakai API sensitif seperti Clipboard atau Notifications.",
    exercise: "Buat dua elemen details untuk FAQ dan satu dialog dengan form method=\"dialog\" yang dapat ditutup.",
    officialUrl: "https://html.spec.whatwg.org/multipage/interactive-elements.html",
    officialLabel: "WHATWG HTML: Interactive Elements",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+Dialog+Element+Web+Dev+Simplified",
    youtubeChannel: "Web Dev Simplified",
    relatedTopics: ["Forms dan Input Types", "Audio dan Video", "HTML Best Practices"]
  }),
  buildDoc({
    id: "article:html-16",
    slug: "html-best-practices",
    title: "HTML Best Practices",
    excerpt: "Daftar standar penulisan HTML bersih, terawat, aman, dan ramah performa.",
    category: "HTML",
    level: "Intermediate",
    tags: ["HTML", "Best Practices", "Clean Code"],
    date: "2026-12-16",
    readTime: "4 mnt",
    lang: "html",
    objectives: [
      "Menjaga struktur HTML semantik dan indentasi yang konsisten.",
      "Mencegah tombol tanpa type memicu submit form secara tidak sengaja.",
      "Melakukan validasi berkala terhadap markup yang ditulis."
    ],
    concept: "Kode HTML yang konsisten mempercepat kolaborasi, mempermudah debugging CSS, dan menekan bug aksesibilitas maupun performa.",
    syntax: `<main>
  <section aria-labelledby="judul">
    <h2 id="judul">Ringkasan</h2>
  </section>
</main>`,
    code: `<header>
  <a href="/">SigmaCode</a>
</header>
<main>
  <section aria-labelledby="s1">
    <h1 id="s1">Dokumentasi</h1>
    <button type="button">Mulai Baca</button>
  </section>
</main>`,
    explanation: "aria-labelledby mengaitkan section dengan heading aslinya dan type=\"button\" mencegah tombol memicu submit form tanpa sengaja.",
    output: "Header dengan tautan beranda, main berisi section berlabel 'Dokumentasi', dan tombol biasa yang tidak men-submit form.",
    usage: "Menjadi standar pengecekan sebelum commit pada proyek web statis maupun Components JSX di React.",
    mistake: "Menulis struktur HTML bersarang terlalu dalam (div soup) hingga sulit dirawat.",
    bestPractice: "Validasi berkala dengan validator W3C, pastikan semua gambar punya alt, dan jaga indentasi konsisten 2 spasi.",
    exercise: "Audit satu halaman HTML milikmu: cek heading, alt gambar, type tombol, dan validasi lewat W3C Markup Validation Service.",
    officialUrl: "https://web.dev/learn/html/",
    officialLabel: "web.dev Learn HTML",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTML+in+100+Seconds+Fireship",
    youtubeChannel: "Fireship",
    relatedTopics: ["Semantic HTML", "HTML Accessibility", "SEO Dasar HTML"]
  })
];
