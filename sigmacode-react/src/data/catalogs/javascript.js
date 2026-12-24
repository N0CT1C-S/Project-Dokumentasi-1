import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:js-1",
    "slug": "js-intro",
    "title": "Pengenalan JavaScript dan Runtime",
    "excerpt": "Peran JavaScript di browser dan Node.js serta cara kerja pemuatan script modern.",
    "category": "JavaScript",
    "level": "Beginner",
    "tags": [
      "JavaScript",
      "Dasar",
      "Runtime"
    ],
    "date": "2026-12-01",
    "readTime": "5 mnt",
    "lang": "js",
    "objectives": [
      "Memahami peran JavaScript sebagai bahasa interaktivitas web dan runtime server.",
      "Mengetahui fungsi defer dan type=\"module\" pada tag script HTML.",
      "Menjalankan kode JavaScript di Console browser dan Node.js."
    ],
    "concept": "JavaScript membuat halaman web statis menjadi dinamis dengan merespons aksi pengguna, mengubah DOM, dan berkomunikasi dengan server. Di luar browser, runtime seperti Node.js memungkinkan JavaScript menjalankan skrip build, CLI, hingga API backend.",
    "syntax": "<script type=\"module\" src=\"./app.js\"></script>",
    "code": "const app = \"SigmaCode\";\nconst totalKategori = 14;\nconsole.log(`${app} memuat ${totalKategori} kategori`);",
    "explanation": "Template literal memakai backtick memudahkan penggabungan variabel ke dalam teks tanpa operator + berulang.",
    "output": "SigmaCode memuat 14 kategori",
    "usage": "Frontend interaktif (React/Vite), tooling CLI, otomasi build, dan API Node.js.",
    "mistake": "Memuat script biasa di dalam <head> tanpa defer sehingga kode DOM berjalan sebelum elemen HTML terbentuk.",
    "bestPractice": "Gunakan type=\"module\" atau atribut defer pada semua script eksternal.",
    "exercise": "Jalankan script di atas dengan perintah node app.js di terminal lalu ubah nilainya sesuai jumlah artikel milikmu.",
    "officialUrl": "https://javascript.info/intro",
    "officialLabel": "javascript.info: Introduction",
    "youtubeUrl": "https://www.youtube.com/watch?v=PkZNo7MFNFg",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Variables dan Scope",
      "Data Types",
      "ES Modules"
    ]
  }),
  buildDoc({
    "id": "article:js-2",
    "slug": "js-variables-scope",
    "title": "Variables dan Scope (const, let, var)",
    "excerpt": "Perbedaan deklarasi variabel modern, block scope, dan hoisting.",
    "category": "JavaScript",
    "level": "Beginner",
    "tags": [
      "JavaScript",
      "Variables",
      "Scope"
    ],
    "date": "2026-12-02",
    "readTime": "6 mnt",
    "lang": "js",
    "objectives": [
      "Membedakan perilaku const, let, dan var.",
      "Memahami block scope dan temporal dead zone.",
      "Menghindari kebocoran variabel global tak sengaja."
    ],
    "concept": "JavaScript modern memakai const untuk ikatan variabel yang tidak di-reassign dan let untuk nilai yang berubah. var bersifat function-scoped sehingga sering memicu bug saat dipakai di dalam blok if atau loop.",
    "syntax": "const nama = nilai;\nlet hitung = 0;",
    "code": "const site = \"SigmaCode\";\nlet page = 1;\nif (true) {\n  const page = 99;\n  console.log(\"Dalam blok:\", page);\n}\npage += 1;\nconsole.log(site, \"halaman:\", page);",
    "explanation": "Variabel page di dalam blok if hanya berlaku lokal dan tidak menimpa variabel page di luar blok.",
    "output": "Dalam blok: 99\nSigmaCode halaman: 2",
    "points": [
      "const mengunci referensi variabel, namun properti di dalam objek const masih bisa diubah.",
      "let dan const hanya hidup di dalam pasangan kurung kurawal tempat ia dideklarasikan.",
      "Hindari var pada kode baru kecuali menjaga kompatibilitas skrip lama."
    ],
    "usage": "Menyimpan konfigurasi tetap, counter state, dan hasil perhitungan sementara.",
    "mistake": "Memakai var di loop for sehingga seluruh callback asynchronous membaca nilai akhir yang sama.",
    "bestPractice": "Gunakan const secara default dan ganti ke let hanya bila variabel benar-benar di-reassign.",
    "exercise": "Tulis contoh kode yang membuktikan bahwa variabel const objek masih bisa diubah propertinya tetapi tidak bisa di-reassign ke objek baru.",
    "officialUrl": "https://javascript.info/variables",
    "officialLabel": "javascript.info: Variables",
    "youtubeUrl": "https://www.youtube.com/watch?v=jS4aFq5-91M",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Data Types",
      "Functions dan Closures",
      "Conditionals"
    ]
  }),
  buildDoc({
    "id": "article:js-3",
    "slug": "js-data-types",
    "title": "Data Types (Primitif vs Referensi)",
    "excerpt": "Memahami string, number, boolean, null, undefined, serta sifat referensi object dan array.",
    "category": "JavaScript",
    "level": "Beginner",
    "tags": [
      "JavaScript",
      "Types",
      "Dasar"
    ],
    "date": "2026-12-03",
    "readTime": "6 mnt",
    "lang": "js",
    "objectives": [
      "Membedakan 7 tipe primitif dari tipe referensi.",
      "Memahami perbedaan null dan undefined.",
      "Mengetahui efek penyalinan referensi pada objek dan array."
    ],
    "concept": "Tipe primitif disalin berdasarkan nilainya (by value), sedangkan object dan array disalin berdasarkan alamat referensinya (by reference). Inilah alasan mengapa mengubah salinan langsung sebuah objek bisa ikut mengubah objek asli.",
    "syntax": "typeof nilai\nArray.isArray(data)",
    "code": "const title = \"Docs\";\nconst count = 110;\nconst active = true;\nlet pending;\nconst empty = null;\nconst a = { view: 1 };\nconst b = { ...a, view: 2 };\nconsole.log(typeof title, typeof count, typeof active, pending, empty);\nconsole.log(a.view, b.view);",
    "explanation": "Spread operator { ...a } membuat objek salinan baru sehingga mengubah b.view tidak merusak a.view.",
    "output": "string number boolean undefined null\n1 2",
    "usage": "Validasi form, immutability state React, dan parsing JSON.",
    "mistake": "Mengandalkan typeof null yang mengembalikan \"object\" akibat quirk historis JavaScript.",
    "bestPractice": "Cek array dengan Array.isArray() dan bandingkan nilai dengan ===.",
    "exercise": "Buat fungsi describeValue(x) yang mengembalikan label \"array\", \"null\", atau hasil typeof x secara akurat.",
    "officialUrl": "https://javascript.info/types",
    "officialLabel": "javascript.info: Data Types",
    "youtubeUrl": "https://www.youtube.com/watch?v=JR9wsVYp8RQ",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Operators dan Perbandingan",
      "Objects dan Destructuring",
      "Arrays dan Methods"
    ]
  }),
  buildDoc({
    "id": "article:js-4",
    "slug": "js-operators",
    "title": "Operators dan Coercion",
    "excerpt": "Operator aritmatika, perbandingan ketat (===), logika, ??, dan optional chaining.",
    "category": "JavaScript",
    "level": "Beginner",
    "tags": [
      "JavaScript",
      "Operators",
      "ES6"
    ],
    "date": "2026-12-04",
    "readTime": "5 mnt",
    "lang": "js",
    "objectives": [
      "Menghindari bug konversi tipe dengan strict equality (===).",
      "Membedakan || dan nullish coalescing (??).",
      "Mengakses properti bersarang aman dengan ?. (optional chaining)."
    ],
    "concept": "Operator || menganggap 0, string kosong, dan false sebagai falsy sehingga bisa menimpa nilai valid 0. Operator ?? hanya memicu nilai fallback ketika sisi kiri bernilai null atau undefined.",
    "syntax": "a === b\nval ?? defaultVal\nobj?.prop?.sub",
    "code": "const views = 0;\nconst withOr = views || 10;\nconst withNullish = views ?? 10;\nconst user = { profile: null };\nconst bio = user.profile?.bio ?? \"Belum diisi\";\nconsole.log(withOr, withNullish, bio);",
    "explanation": "views || 10 salah mengembalikan 10 karena 0 bersifat falsy, sedangkan views ?? 10 mempertahankan angka 0 yang valid.",
    "output": "10 0 Belum diisi",
    "usage": "Penanganan angka counter, pembacaan payload API, dan default konfigurasi.",
    "mistake": "Memakai == yang membuat \"0\" == false bernilai true.",
    "bestPractice": "Selalu gunakan ===, !==, ??, dan ?. untuk kode yang dapat diprediksi.",
    "exercise": "Tulis ekspresi yang mengambil user.settings.theme dengan fallback \"dark\" tanpa melempar error bila settings undefined.",
    "officialUrl": "https://javascript.info/operators",
    "officialLabel": "javascript.info: Operators",
    "youtubeUrl": "https://www.youtube.com/results?search_query=JavaScript%20Nullish%20Coalescing%20Optional%20Chaining%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Data Types",
      "Conditionals",
      "Objects dan Destructuring"
    ]
  }),
  buildDoc({
    "id": "article:js-5",
    "slug": "js-conditionals",
    "title": "Conditionals (if, switch, ternary, early return)",
    "excerpt": "Menulis percabangan logika yang bersih, datar, dan mudah dibaca.",
    "category": "JavaScript",
    "level": "Beginner",
    "tags": [
      "JavaScript",
      "Control Flow",
      "Conditionals"
    ],
    "date": "2026-12-05",
    "readTime": "5 mnt",
    "lang": "js",
    "objectives": [
      "Memilih if/else, switch, atau ternary sesuai kompleksitas cabang.",
      "Mengurangi nesting dalam dengan pola early return.",
      "Memakai lookup object untuk pemetaan nilai sederhana."
    ],
    "concept": "Percabangan yang bersarang terlalu dalam menyulitkan pelacakan alur error. Early return memeriksa kondisi tidak valid di awal fungsi lalu langsung keluar sehingga alur utama tetap lurus.",
    "syntax": "if (!valid) return null;\nconst label = ok ? \"Ya\" : \"Tidak\";",
    "code": "function labelStatus(code) {\n  const map = { 200: \"OK\", 404: \"Tidak Ditemukan\", 500: \"Error Server\" };\n  return map[code] ?? \"Status Lain\";\n}\nfunction cekAkses(user) {\n  if (!user) return \"Harus login\";\n  if (!user.aktif) return \"Akun nonaktif\";\n  return \"Diizinkan\";\n}\nconsole.log(labelStatus(404), cekAkses({ aktif: true }));",
    "explanation": "Lookup object menggantikan rantai switch panjang untuk pemetaan langsung key ke label.",
    "output": "Tidak Ditemukan Diizinkan",
    "usage": "Routing status HTTP, filter izin akses, dan conditional rendering React.",
    "mistake": "Menumpuk ternary bersarang tiga tingkat yang sangat sulit dibaca ulang.",
    "bestPractice": "Gunakan ternary hanya untuk satu keputusan biner pendek dan gunakan early return di fungsi validasi.",
    "exercise": "Ubah fungsi if/else bertingkat penilaian huruf (A sampai D) menjadi versi early return yang ringkas.",
    "officialUrl": "https://javascript.info/ifelse",
    "officialLabel": "javascript.info: Conditional branching",
    "youtubeUrl": "https://www.youtube.com/watch?v=PkZNo7MFNFg",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Operators dan Coercion",
      "Loops",
      "Functions dan Closures"
    ]
  }),
  buildDoc({
    "id": "article:js-6",
    "slug": "js-loops",
    "title": "Loops (for, while, for...of, Object.entries)",
    "excerpt": "Melakukan iterasi array, objek, dan rentang nilai secara aman tanpa infinite loop.",
    "category": "JavaScript",
    "level": "Beginner",
    "tags": [
      "JavaScript",
      "Loops",
      "Iteration"
    ],
    "date": "2026-12-06",
    "readTime": "5 mnt",
    "lang": "js",
    "objectives": [
      "Memilih for...of dibanding for klasik untuk iterable.",
      "Mengiterasi objek dengan Object.entries().",
      "Menghentikan atau melewati iterasi dengan break dan continue."
    ],
    "concept": "for...of dipakai untuk array, string, Set, dan Map. Untuk objek biasa, ubah dulu ke pasangan [key, value] menggunakan Object.entries() agar tidak ikut membaca properti prototype.",
    "syntax": "for (const item of list) {}\nfor (const [k, v] of Object.entries(obj)) {}",
    "code": "const counts = { HTML: 16, CSS: 19, JS: 16 };\nlet total = 0;\nfor (const [lang, num] of Object.entries(counts)) {\n  total += num;\n  console.log(`${lang}: ${num}`);\n}\nconsole.log(\"Total:\", total);",
    "explanation": "Destructuring [lang, num] langsung memisahkan nama bahasa dan jumlah artikel di setiap iterasi.",
    "output": "HTML: 16\nCSS: 19\nJS: 16\nTotal: 51",
    "usage": "Memproses statistik per kategori, membaca hasil pencarian, dan otomasi batch.",
    "mistake": "Memakai for...in pada array yang mengiterasi index sebagai string.",
    "bestPractice": "Gunakan for...of untuk efek samping/break dini, dan map/filter/reduce untuk transformasi data.",
    "exercise": "Tulis loop while yang menggandakan angka mulai dari 1 hingga melebihi 100 lalu cetak jumlah langkahnya.",
    "officialUrl": "https://javascript.info/while-for",
    "officialLabel": "javascript.info: Loops",
    "youtubeUrl": "https://www.youtube.com/results?search_query=JavaScript%20Loops%20for%20of%20while%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Arrays dan Methods",
      "Conditionals",
      "Objects dan Destructuring"
    ]
  }),
  buildDoc({
    "id": "article:js-7",
    "slug": "js-functions",
    "title": "Functions, Arrow Functions, dan Closures",
    "excerpt": "Membungkus logika, default parameter, return implisit, dan konsep lexical closure.",
    "category": "JavaScript",
    "level": "Intermediate",
    "tags": [
      "JavaScript",
      "Functions",
      "Closures"
    ],
    "date": "2026-12-07",
    "readTime": "7 mnt",
    "lang": "js",
    "objectives": [
      "Membedakan function declaration, expression, dan arrow function.",
      "Menggunakan default parameter dan rest parameter (...args).",
      "Memahami cara kerja closure untuk menyimpan state privat."
    ],
    "concept": "Closure terbentuk ketika fungsi dalam tetap mengingat variabel dari scope fungsi luar walaupun fungsi luar sudah selesai dieksekusi. Pola ini menjadi dasar hook React, debounce, dan factory function.",
    "syntax": "const add = (a, b = 0) => a + b;",
    "code": "function buatCounter(awal = 0) {\n  let nilai = awal;\n  return {\n    tambah: () => ++nilai,\n    baca: () => nilai\n  };\n}\nconst hitung = buatCounter(5);\nhitung.tambah();\nconsole.log(hitung.baca());",
    "explanation": "Variabel nilai tidak bisa diubah sembarangan dari luar; hanya method tambah dan baca yang menyimpan closure ke nilai tersebut.",
    "output": "6",
    "usage": "Membuat debounce search bar, helper counter, dan state enkapsulasi tanpa class.",
    "mistake": "Memakai kurung kurawal di arrow function lalu lupa menulis kata kunci return sehingga hasilnya undefined.",
    "bestPractice": "Buat fungsi fokus pada satu tugas (single responsibility) dan beri nama kata kerja jelas.",
    "exercise": "Buat fungsi makeMultiplier(factor) menggunakan closure sehingga double = makeMultiplier(2) dan double(7) menghasilkan 14.",
    "officialUrl": "https://javascript.info/closure",
    "officialLabel": "javascript.info: Closures",
    "youtubeUrl": "https://www.youtube.com/results?search_query=JavaScript%20Closures%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Variables dan Scope",
      "Arrays dan Methods",
      "Promises dan Async/Await"
    ]
  }),
  buildDoc({
    "id": "article:js-8",
    "slug": "js-arrays",
    "title": "Arrays dan Methods (map, filter, reduce)",
    "excerpt": "Transformasi kumpulan data secara deklaratif dan immutable untuk UI modern.",
    "category": "JavaScript",
    "level": "Intermediate",
    "tags": [
      "JavaScript",
      "Arrays",
      "Data"
    ],
    "date": "2026-12-08",
    "readTime": "7 mnt",
    "lang": "js",
    "objectives": [
      "Menggunakan map, filter, reduce, find, dan some tanpa mutasi.",
      "Merangkai (chaining) operasi array untuk pencarian dan agregasi.",
      "Mencegah bug mutasi state langsung pada React."
    ],
    "concept": "Method deklaratif membuat maksud kode langsung terlihat tanpa mengelola indeks manual. Ketiganya mengembalikan nilai baru sehingga aman dipakai saat mengolah state UI atau data analitik.",
    "syntax": "arr.filter(fn).map(fn)\narr.reduce(fn, 0)",
    "code": "const docs = [\n  { title: \"Box Model\", cat: \"CSS\", min: 6 },\n  { title: \"Ownership\", cat: \"Rust\", min: 8 },\n  { title: \"Grid\", cat: \"CSS\", min: 8 }\n];\nconst cssTitles = docs.filter((d) => d.cat === \"CSS\").map((d) => d.title);\nconst totalMin = docs.reduce((sum, d) => sum + d.min, 0);\nconsole.log(cssTitles, totalMin);",
    "explanation": "filter mengambil hanya objek CSS lalu map mengekstrak judulnya. reduce menjumlahkan estimasi menit mulai dari nilai awal 0.",
    "output": "[ 'Box Model', 'Grid' ] 22",
    "usage": "Filtering kategori, search bar dokumentasi, perhitungan chart analytics.",
    "mistake": "Lupa memberi nilai awal 0 pada reduce sehingga melempar error saat array kosong.",
    "bestPractice": "Gunakan toSorted() atau [...arr].sort() daripada sort() langsung agar array asli tidak berubah.",
    "exercise": "Dari array docs, hitung total estimasi menit khusus kategori CSS menggunakan filter dan reduce.",
    "officialUrl": "https://javascript.info/array-methods",
    "officialLabel": "javascript.info: Array Methods",
    "youtubeUrl": "https://www.youtube.com/watch?v=JR9wsVYp8RQ",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Loops",
      "Objects dan Destructuring",
      "Functions dan Closures"
    ]
  }),
  buildDoc({
    "id": "article:js-9",
    "slug": "js-objects",
    "title": "Objects, Destructuring, dan Spread",
    "excerpt": "Mengelola struktur key-value, ekstraksi ringkas, dan pembaruan objek immutable.",
    "category": "JavaScript",
    "level": "Intermediate",
    "tags": [
      "JavaScript",
      "Objects",
      "ES6"
    ],
    "date": "2026-12-09",
    "readTime": "6 mnt",
    "lang": "js",
    "objectives": [
      "Mengekstrak field objek memakai destructuring dan alias.",
      "Memperbarui field tertentu dengan spread operator tanpa mutasi.",
      "Mengubah struktur Map/Object sesuai kebutuhan performa lookup."
    ],
    "concept": "Destructuring memangkas penulisan obj.properti berulang, sementara spread (...) membuat salinan dangkal (shallow copy) untuk memperbarui state dengan aman.",
    "syntax": "const { name, role = \"user\" } = obj;\nconst next = { ...obj, role: \"admin\" };",
    "code": "const doc = { id: 1, title: \"Rust\", level: \"Beginner\" };\nconst { title, level: tingkat } = doc;\nconst updated = { ...doc, level: \"Intermediate\" };\nconsole.log(title, tingkat, updated.level, doc.level);",
    "explanation": "level: tingkat mengekstrak field level ke variabel bernama tingkat. doc.level asli tetap bernilai Beginner.",
    "output": "Rust Beginner Intermediate Beginner",
    "usage": "Props komponen React, payload REST API, dan konfigurasi opsi fungsi.",
    "mistake": "Mengira spread operator melakukan deep clone pada objek bersarang.",
    "bestPractice": "Gunakan structuredClone() apabila benar-benar membutuhkan salinan mendalam (deep copy).",
    "exercise": "Buat salinan objek config bertingkat tanpa mengubah nilai asli pada objek sumber.",
    "officialUrl": "https://javascript.info/destructuring-assignment",
    "officialLabel": "javascript.info: Destructuring",
    "youtubeUrl": "https://www.youtube.com/results?search_query=JavaScript%20Destructuring%20Spread%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Data Types",
      "Arrays dan Methods",
      "ES Modules"
    ]
  }),
  buildDoc({
    "id": "article:js-10",
    "slug": "js-modules",
    "title": "ES Modules (import dan export)",
    "excerpt": "Memecah kode besar menjadi modul terpisah yang reusable dan mudah diuji.",
    "category": "JavaScript",
    "level": "Intermediate",
    "tags": [
      "JavaScript",
      "Modules",
      "Architecture"
    ],
    "date": "2026-12-10",
    "readTime": "5 mnt",
    "lang": "js",
    "objectives": [
      "Membedakan named export dan default export.",
      "Mengorganisasi folder data, helpers, dan components secara rapi.",
      "Memahami code splitting memakai dynamic import()."
    ],
    "concept": "ES Modules menjaga scope tiap file terisolasi sehingga tidak terjadi bentrok nama variabel global. Bundler seperti Vite juga dapat melakukan tree-shaking untuk membuang ekspor yang tidak dipakai.",
    "syntax": "export function add(a, b) { return a + b; }\nimport { add } from \"./math.js\";",
    "code": "export const formatReadTime = (min) => `${min} mnt`;\nexport default function sumMinutes(list) {\n  return list.reduce((acc, item) => acc + item.min, 0);\n}",
    "explanation": "Satu file dapat memiliki banyak named export dan maksimal satu default export.",
    "output": "Modul berhasil diekspor: formatReadTime(7) mengembalikan '7 mnt' dan sumMinutes([{ min: 5 }, { min: 7 }]) mengembalikan 12.",
    "usage": "Modularisasi katalog dokumentasi, komponen React, dan utility API.",
    "mistake": "Membuat circular import (file A mengimpor B lalu B mengimpor A) yang menyebabkan nilai undefined saat runtime.",
    "bestPractice": "Gunakan dynamic import() untuk chunk besar seperti halaman grafik agar bundle awal tetap ringan.",
    "exercise": "Pecah satu file utilitas menjadi math.js dan format.js lalu impor keduanya di file index.js.",
    "officialUrl": "https://javascript.info/modules-intro",
    "officialLabel": "javascript.info: Modules",
    "youtubeUrl": "https://www.youtube.com/results?search_query=JavaScript%20ES6%20Modules%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Pengenalan JavaScript",
      "Functions dan Closures",
      "Membuat App React dengan Vite"
    ]
  }),
  buildDoc({
    "id": "article:js-11",
    "slug": "js-dom",
    "title": "DOM Manipulation",
    "excerpt": "Memilih elemen, mengubah teks dan class, serta membuat node baru secara aman.",
    "category": "JavaScript",
    "level": "Intermediate",
    "tags": [
      "JavaScript",
      "DOM",
      "Browser"
    ],
    "date": "2026-12-11",
    "readTime": "7 mnt",
    "lang": "js",
    "objectives": [
      "Mencari elemen menggunakan querySelector dan querySelectorAll.",
      "Membedakan textContent dan innerHTML dari sisi keamanan XSS.",
      "Mengubah state tampilan memakai classList."
    ],
    "concept": "Browser mem-parsing dokumen HTML menjadi pohon objek (DOM). JavaScript berinteraksi dengan node tersebut untuk memperbarui UI tanpa reload halaman.",
    "syntax": "const el = document.querySelector(\".card\");\nel.classList.add(\"active\");",
    "code": "const heading = document.querySelector(\"#judul\");\nconst badge = document.createElement(\"span\");\nif (heading) {\n  heading.textContent = \"Dokumentasi Aktif\";\n  badge.textContent = \" Baru\";\n  badge.classList.add(\"badge\");\n  heading.appendChild(badge);\n}",
    "explanation": "Pengecekan if (heading) mencegah TypeError apabila elemen tidak ditemukan. textContent mencegah string HTML dieksekusi sebagai script.",
    "output": "Judul #judul berubah menjadi 'Dokumentasi Aktif' diikuti badge 'Baru' bergaya class badge.",
    "usage": "Membuat toast notifikasi, toggle menu mobile, dan tombol salin kode.",
    "mistake": "Memasukkan input pengguna langsung lewat innerHTML sehingga membuka celah Cross-Site Scripting (XSS).",
    "bestPractice": "Selalu gunakan textContent atau createElement untuk data dinamis.",
    "exercise": "Buat tombol yang menambahkan elemen li baru ke dalam ul setiap kali diklik tanpa memakai innerHTML.",
    "officialUrl": "https://javascript.info/dom-nodes",
    "officialLabel": "javascript.info: DOM Nodes",
    "youtubeUrl": "https://www.youtube.com/watch?v=y17RuWkWdn8",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Events dan Event Delegation",
      "Storage dan Security",
      "CSS Architecture dan Performance"
    ]
  }),
  buildDoc({
    "id": "article:js-12",
    "slug": "js-events",
    "title": "Events dan Event Delegation",
    "excerpt": "Menangani klik, submit form, pintasan keyboard, bubbling, dan delegation.",
    "category": "JavaScript",
    "level": "Intermediate",
    "tags": [
      "JavaScript",
      "Events",
      "Interaktif"
    ],
    "date": "2026-12-12",
    "readTime": "7 mnt",
    "lang": "js",
    "objectives": [
      "Memahami fase capturing, target, dan bubbling pada event DOM.",
      "Menggunakan preventDefault() pada form dan pintasan keyboard.",
      "Menghemat listener memori memakai event delegation."
    ],
    "concept": "Event bubbling membuat klik pada tombol anak juga terdeteksi oleh container induk. Event delegation memanfaatkan hal ini dengan memasang satu listener di parent untuk melayani banyak item dinamis.",
    "diagram": "User klik <button> di dalam <ul>\n  Target: <button>\n  Bubble -> <li> -> <ul> (listener delegation) -> document",
    "syntax": "parent.addEventListener(\"click\", (e) => {\n  const btn = e.target.closest(\"button\");\n});",
    "code": "const list = document.querySelector(\"#tag-list\");\nlist?.addEventListener(\"click\", (event) => {\n  const btn = event.target.closest(\"button[data-tag]\");\n  if (!btn) return;\n  console.log(\"Tag dipilih:\", btn.dataset.tag);\n});",
    "explanation": "closest() memastikan klik pada ikon di dalam tombol tetap mengenali tombol induknya.",
    "output": "Saat tombol dengan data-tag diklik, console menampilkan 'Tag dipilih: css' (atau nilai data-tag tombol tersebut).",
    "usage": "Daftar tag dinamis, shortcut pencarian Ctrl+K, dan form filter tanpa reload.",
    "mistake": "Memasang addEventListener baru di dalam fungsi render ulang tanpa melepas listener lama.",
    "bestPractice": "Gunakan event delegation untuk daftar item panjang dan selalu bersihkan listener global saat unmount.",
    "exercise": "Tangkap shortcut keyboard Ctrl+K atau Cmd+K untuk memfokuskan input pencarian lalu panggil preventDefault().",
    "officialUrl": "https://javascript.info/event-delegation",
    "officialLabel": "javascript.info: Event Delegation",
    "youtubeUrl": "https://www.youtube.com/watch?v=5fb2aPlgoys",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "DOM Manipulation",
      "Functions dan Closures",
      "Error Handling"
    ]
  }),
  buildDoc({
    "id": "article:js-13",
    "slug": "js-async-await",
    "title": "Event Loop, Promises, dan Async/Await",
    "excerpt": "Memahami eksekusi asynchronous non-blocking, microtask queue, dan Promise.all.",
    "category": "JavaScript",
    "level": "Advanced",
    "tags": [
      "JavaScript",
      "Async",
      "Promises"
    ],
    "date": "2026-12-13",
    "readTime": "8 mnt",
    "lang": "js",
    "objectives": [
      "Memahami peran call stack, microtask queue, dan macrotask queue.",
      "Menulis alur asynchronous bersih memakai async/await.",
      "Menjalankan request independen secara paralel dengan Promise.all."
    ],
    "concept": "JavaScript berjalan single-threaded di main thread UI. Operasi tunggu seperti jaringan atau timer diproses di luar call stack, lalu callback Promise dimasukkan ke microtask queue agar aplikasi tidak membeku.",
    "diagram": "Call Stack -> Web APIs (fetch/timer)\n  Promise resolved -> Microtask Queue (prioritas)\n  setTimeout       -> Task Queue",
    "syntax": "const [a, b] = await Promise.all([taskA(), taskB()]);",
    "code": "const delay = (ms, label) => new Promise((r) => setTimeout(() => r(label), ms));\nasync function run() {\n  const hasil = await Promise.all([\n    delay(100, \"docs\"),\n    delay(100, \"stats\")\n  ]);\n  console.log(\"Selesai:\", hasil);\n}\nrun();",
    "explanation": "Promise.all menjalankan kedua timer bersamaan sehingga total waktu sekitar 100ms, bukan 200ms berurutan.",
    "output": "Selesai: [ 'docs', 'stats' ]",
    "usage": "Memuat beberapa endpoint dashboard sekaligus dan mengatur animasi berurutan.",
    "mistake": "Memakai await berurutan di dalam loop for untuk request yang sebenarnya tidak saling bergantung.",
    "bestPractice": "Gunakan Promise.allSettled jika salah satu request gagal tetapi hasil lainnya tetap dibutuhkan.",
    "exercise": "Bandingkan waktu eksekusi dua delay 200ms saat dijalankan berurutan vs paralel dengan Promise.all.",
    "officialUrl": "https://javascript.info/async-await",
    "officialLabel": "javascript.info: Async/await",
    "youtubeUrl": "https://www.youtube.com/results?search_query=JavaScript%20Event%20Loop%20Async%20Await%20Fireship",
    "youtubeChannel": "Fireship",
    "relatedTopics": [
      "Fetch API dan AbortController",
      "Error Handling",
      "Functions dan Closures"
    ]
  }),
  buildDoc({
    "id": "article:js-14",
    "slug": "js-fetch-api",
    "title": "Fetch API dan AbortController",
    "excerpt": "Mengambil dan mengirim JSON ke REST API dengan cek res.ok dan pembatalan request.",
    "category": "JavaScript",
    "level": "Advanced",
    "tags": [
      "JavaScript",
      "Fetch",
      "API"
    ],
    "date": "2026-12-14",
    "readTime": "7 mnt",
    "lang": "js",
    "objectives": [
      "Menangani status HTTP 4xx/5xx dengan tepat lewat pemeriksaan res.ok.",
      "Mengirim request POST JSON dengan header Content-Type yang benar.",
      "Membatalkan request usang memakai AbortController."
    ],
    "concept": "fetch() hanya melempar rejection pada kegagalan jaringan (offline/DNS). Respons HTTP 404 atau 500 tetap dianggap sukses oleh Promise sehingga wajib memeriksa res.ok sebelum membaca JSON.",
    "syntax": "const res = await fetch(url, { signal: controller.signal });",
    "code": "async function fetchJson(url, signal) {\n  const res = await fetch(url, { signal });\n  if (!res.ok) {\n    throw new Error(`HTTP ${res.status}`);\n  }\n  return res.json();\n}\nasync function createItem(url, payload) {\n  const res = await fetch(url, {\n    method: \"POST\",\n    headers: { \"Content-Type\": \"application/json\" },\n    body: JSON.stringify(payload)\n  });\n  if (!res.ok) throw new Error(`Gagal simpan: ${res.status}`);\n  return res.json();\n}",
    "explanation": "Parameter signal memungkinkan caller memanggil controller.abort() ketika pengguna berpindah halaman atau mengetik ulang kata kunci pencarian.",
    "output": "fetchJson mengembalikan data JSON saat status 2xx dan melempar Error 'HTTP 404' untuk respons gagal; createItem mengirim POST JSON.",
    "usage": "Komunikasi frontend React dengan backend Rust Axum atau REST API eksternal.",
    "mistake": "Lupa mengirim header Content-Type: application/json pada request POST.",
    "bestPractice": "Tangani state loading, error, dan pembatalan AbortError secara terpisah di UI.",
    "exercise": "Buat fungsi fetchWithTimeout(url, ms) yang otomatis membatalkan request menggunakan AbortController bila melewati batas waktu.",
    "officialUrl": "https://javascript.info/fetch",
    "officialLabel": "javascript.info: Fetch",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Fetch%20API%20Async%20Await%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Event Loop, Promises, dan Async/Await",
      "Error Handling",
      "HTTP Methods dan Status Codes"
    ]
  }),
  buildDoc({
    "id": "article:js-15",
    "slug": "js-error-handling",
    "title": "Error Handling dan Debugging",
    "excerpt": "Menangani exception terstruktur dengan try/catch/finally dan custom Error.",
    "category": "JavaScript",
    "level": "Intermediate",
    "tags": [
      "JavaScript",
      "Error",
      "Debugging"
    ],
    "date": "2026-12-15",
    "readTime": "6 mnt",
    "lang": "js",
    "objectives": [
      "Menggunakan try/catch/finally secara tepat tanpa menyembunyikan bug.",
      "Membuat pesan error kontekstual untuk pengguna dan log debug.",
      "Memanfaatkan DevTools breakpoint dan console.error."
    ],
    "concept": "Blok catch tidak boleh kosong. Error runtime seperti JSON rusak dari localStorage atau timeout API harus ditangkap, dicatat konteksnya, lalu diberi nilai fallback yang aman agar seluruh halaman tidak crash.",
    "syntax": "try {\n  aksi();\n} catch (err) {\n  tangani(err);\n} finally {\n  bersihkan();\n}",
    "code": "function safeParse(raw, fallback = null) {\n  try {\n    return JSON.parse(raw);\n  } catch (err) {\n    console.error(\"JSON rusak:\", err.message);\n    return fallback;\n  }\n}\nconsole.log(safeParse(\"{rusak\", []));",
    "explanation": "Meskipun string JSON tidak valid, fungsi tetap mengembalikan fallback array kosong [] sehingga fitur bookmark atau tema tidak berhenti bekerja.",
    "output": "JSON rusak: Expected property name or '}' in JSON at position 1\n[]",
    "usage": "Parsing storage lokal, validasi respons jaringan, dan cleanup loading spinner di finally.",
    "mistake": "Menelan error secara diam-diam (catch (e) {}) sehingga sumber bug sulit dilacak.",
    "bestPractice": "Tangkap error di batas modul (API/storage) dan tampilkan pesan yang dapat ditindaklanjuti pengguna.",
    "exercise": "Buat fungsi parseConfig(str) yang melempar Error spesifik bila field port bukan angka.",
    "officialUrl": "https://javascript.info/try-catch",
    "officialLabel": "javascript.info: Error handling",
    "youtubeUrl": "https://www.youtube.com/results?search_query=JavaScript%20Try%20Catch%20Debugging%20Traversy%20Media",
    "youtubeChannel": "Traversy Media",
    "relatedTopics": [
      "Fetch API dan AbortController",
      "Storage dan Security",
      "Promises dan Async/Await"
    ]
  }),
  buildDoc({
    "id": "article:js-16",
    "slug": "js-storage-security",
    "title": "LocalStorage, Performance, dan Keamanan Frontend",
    "excerpt": "Menyimpan preferensi pengguna secara aman serta mencegah XSS dan kebocoran data.",
    "category": "JavaScript",
    "level": "Advanced",
    "tags": [
      "JavaScript",
      "Storage",
      "Security"
    ],
    "date": "2026-12-16",
    "readTime": "6 mnt",
    "lang": "js",
    "objectives": [
      "Menyimpan dan membaca data terstruktur di localStorage dengan aman.",
      "Mengetahui data apa yang tidak boleh ditaruh di browser storage.",
      "Menerapkan debounce sederhana untuk mengurangi eksekusi berlebih."
    ],
    "concept": "localStorage cocok untuk tema, bookmark, dan riwayat bacaan ringan. Karena bisa dibaca oleh semua script di origin yang sama, token sensitif dan kredensial tidak boleh disimpan di dalamnya tanpa proteksi cookie HttpOnly.",
    "syntax": "localStorage.setItem(\"k\", JSON.stringify(v));",
    "code": "function debounce(fn, ms = 200) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\nfunction savePrefs(prefs) {\n  try {\n    localStorage.setItem(\"sigmacode_prefs\", JSON.stringify(prefs));\n  } catch (err) {\n    console.error(\"Storage penuh:\", err.message);\n  }\n}",
    "explanation": "debounce menunda eksekusi pencarian sampai pengguna berhenti mengetik selama 200ms sehingga filtering ratusan artikel tetap ringan.",
    "output": "Preferensi tersimpan di localStorage key sigmacode_prefs; bila penyimpanan penuh, console menampilkan 'Storage penuh: ...'.",
    "usage": "Pencarian langsung, penyimpanan bookmark offline, dan tema dark/light.",
    "mistake": "Menaruh password, API key privat, atau token admin di localStorage atau file bundle frontend.",
    "bestPractice": "Bungkus akses localStorage dengan try/catch (mode private kadang menolak) dan jangan pernah render HTML mentah dari user.",
    "exercise": "Terapkan debounce 150ms pada input pencarian sederhana dan hitung berapa kali callback terpanggil saat mengetik 10 huruf cepat.",
    "officialUrl": "https://javascript.info/localstorage",
    "officialLabel": "javascript.info: LocalStorage",
    "youtubeUrl": "https://www.youtube.com/results?search_query=LocalStorage%20Security%20XSS%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Error Handling dan Debugging",
      "DOM Manipulation",
      "OWASP Web Security"
    ]
  }),
];
