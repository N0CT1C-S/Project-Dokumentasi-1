import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:python-1",
    "slug": "python-sesi-1-dasar",
    "title": "Sesi 1: Dasar & Tipe Data Python",
    "excerpt": "Sintaks ringkas berbasis indentasi, variabel, dan f-string.",
    "category": "Python",
    "level": "Beginner",
    "tags": [
      "Python",
      "Dasar",
      "Sesi 1"
    ],
    "date": "2026-12-24",
    "readTime": "4 mnt",
    "lang": "python",
    "objectives": [
      "Membuat variabel dasar Python.",
      "Memformat output dengan f-string."
    ],
    "concept": "Python populer untuk otomasi, backend, keamanan siber, dan machine learning.",
    "syntax": "python3 main.py",
    "code": "nama = \"Sabil\"\numur = 16\naktif = True\nprint(f\"{nama} - {umur} - {aktif}\")",
    "explanation": "f-string menyisipkan ekspresi langsung di dalam kurung kurawal.",
    "output": "Sabil - 16 - True",
    "usage": "Scripting Linux, scanner keamanan, dan backend Flask/FastAPI.",
    "mistake": "Mencampur tab dan spasi untuk indentasi.",
    "bestPractice": "Gunakan 4 spasi secara konsisten.",
    "exercise": "Buat script untuk menampilkan info sistem sederhana.",
    "officialUrl": "https://docs.python.org/3/tutorial/",
    "officialLabel": "Python Tutorial",
    "youtubeUrl": "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
    "youtubeChannel": "Programming with Mosh",
    "relatedTopics": [
      "Sesi 2: Struktur Data & Loop Python"
    ]
  }),
  buildDoc({
    "id": "article:python-2",
    "slug": "python-sesi-2-struktur",
    "title": "Sesi 2: Struktur Data & Loop Python",
    "excerpt": "List, dict, tuple, dan list comprehension.",
    "category": "Python",
    "level": "Beginner",
    "tags": [
      "Python",
      "Struktur Data",
      "Sesi 2"
    ],
    "date": "2026-12-24",
    "readTime": "5 mnt",
    "lang": "python",
    "objectives": [
      "Mengakses nilai dict dan list.",
      "Membuat list comprehension."
    ],
    "concept": "List menyimpan urutan data, dict menyimpan pasangan key-value.",
    "syntax": "[x * 2 for x in range(1, 5)]",
    "code": "user = {\"nama\": \"Sabil\", \"role\": \"tkj\"}\nangka = [i * 2 for i in range(1, 5)]\nprint(user[\"nama\"], angka)",
    "explanation": "List comprehension menggantikan loop pendek untuk membuat list baru.",
    "output": "Sabil [2, 4, 6, 8]",
    "usage": "Pengolahan JSON dan parsing log.",
    "mistake": "KeyError karena mengakses key dict yang tidak ada.",
    "bestPractice": "Gunakan user.get('key') jika key bersifat opsional.",
    "exercise": "Buat dict port service lalu cetak semua isinya.",
    "officialUrl": "https://docs.python.org/3/tutorial/datastructures.html",
    "officialLabel": "Python Data Structures",
    "youtubeUrl": "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
    "youtubeChannel": "Programming with Mosh",
    "relatedTopics": [
      "Sesi 3: Fungsi & Lambda Python"
    ]
  }),
  buildDoc({
    "id": "article:python-3",
    "slug": "python-sesi-3-fungsi",
    "title": "Sesi 3: Fungsi & Lambda Python",
    "excerpt": "Definisi fungsi def, parameter default, dan lambda.",
    "category": "Python",
    "level": "Beginner",
    "tags": [
      "Python",
      "Fungsi",
      "Sesi 3"
    ],
    "date": "2026-12-24",
    "readTime": "5 mnt",
    "lang": "python",
    "objectives": [
      "Membuat fungsi dengan default argument.",
      "Memahami fungsi lambda."
    ],
    "concept": "Fungsi membuat kode modular, lambda cocok untuk operasi anonim satu baris.",
    "syntax": "def nama(arg=default): return nilai",
    "code": "def hitung_luas(p, l=1):\n    return p * l\n\nkuadrat = lambda x: x * x\nprint(hitung_luas(5, 3), kuadrat(4))",
    "explanation": "Jika parameter l tidak diisi, Python memakai nilai default 1.",
    "output": "15 16",
    "usage": "Callback sorting atau helper script.",
    "mistake": "Memakai list/dict kosong sebagai default argument.",
    "bestPractice": "Gunakan None sebagai default lalu inisialisasi di dalam fungsi.",
    "exercise": "Buat fungsi konversi suhu Celsius ke Fahrenheit.",
    "officialUrl": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
    "officialLabel": "Python Functions",
    "youtubeUrl": "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
    "youtubeChannel": "Programming with Mosh",
    "relatedTopics": [
      "Sesi 4: OOP & File Handling Python"
    ]
  }),
  buildDoc({
    "id": "article:python-4",
    "slug": "python-sesi-4-oop-file",
    "title": "Sesi 4: OOP & File Handling Python",
    "excerpt": "Class, constructor __init__, dan context manager with open().",
    "category": "Python",
    "level": "Intermediate",
    "tags": [
      "Python",
      "OOP",
      "File",
      "Sesi 4"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "python",
    "objectives": [
      "Membuat class dengan method.",
      "Membaca/menulis file secara aman."
    ],
    "concept": "with open(...) otomatis menutup file meskipun terjadi exception.",
    "syntax": "with open(\"log.txt\", \"w\") as f:\n    f.write(\"data\")",
    "code": "class Server:\n    def __init__(self, host, port=22):\n        self.host = host\n        self.port = port\n\n    def info(self):\n        return f\"{self.host}:{self.port}\"\n\nwith open(\"log.txt\", \"w\") as f:\n    f.write(Server(\"127.0.0.1\", 8080).info())",
    "explanation": "Objek Server menyimpan host dan port lalu menuliskannya ke log.txt.",
    "output": "(File log.txt berisi 127.0.0.1:8080)",
    "usage": "Logging dan manajemen konfigurasi.",
    "mistake": "Lupa menutup file saat tidak memakai with.",
    "bestPractice": "Selalu gunakan context manager with untuk I/O file.",
    "exercise": "Baca kembali log.txt dan cetak isinya.",
    "officialUrl": "https://docs.python.org/3/tutorial/inputoutput.html",
    "officialLabel": "Python I/O",
    "youtubeUrl": "https://www.youtube.com/watch?v=Ej_02ICOIgs",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 5: Error Handling & Async Python"
    ]
  }),
  buildDoc({
    "id": "article:python-5",
    "slug": "python-sesi-5-async",
    "title": "Sesi 5: Error Handling & Async Python",
    "excerpt": "Blok try/except dan eksekusi konkuren dengan asyncio.",
    "category": "Python",
    "level": "Intermediate",
    "tags": [
      "Python",
      "Async",
      "Sesi 5"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "python",
    "objectives": [
      "Menangkap error spesifik dengan try/except.",
      "Menjalankan coroutine paralel."
    ],
    "concept": "asyncio.gather menjalankan beberapa tugas I/O secara bersamaan.",
    "syntax": "await asyncio.gather(t1(), t2())",
    "code": "import asyncio\n\nasync def tugas(nama):\n    await asyncio.sleep(0.5)\n    return f\"{nama} selesai\"\n\nasync def main():\n    try:\n        hasil = await asyncio.gather(tugas(\"scan\"), tugas(\"log\"))\n        print(hasil)\n    except Exception as e:\n        print(e)\n\nasyncio.run(main())",
    "explanation": "Kedua tugas berjalan bersamaan sehingga total waktu ~0.5 detik.",
    "output": "['scan selesai', 'log selesai']",
    "usage": "Bot Telegram/Discord, HTTP scraper, dan monitoring.",
    "mistake": "Memanggil time.sleep() di dalam fungsi async.",
    "bestPractice": "Gunakan asyncio.sleep() dan tangkap exception spesifik.",
    "exercise": "Tambahkan tugas ketiga dan ukur waktu eksekusinya.",
    "officialUrl": "https://docs.python.org/3/library/asyncio.html",
    "officialLabel": "Python asyncio",
    "youtubeUrl": "https://www.youtube.com/watch?v=t5Bo1Je9EmE",
    "youtubeChannel": "Tech With Tim",
    "relatedTopics": [
      "Sesi 1: Dasar & Tipe Data Python"
    ]
  })
];
