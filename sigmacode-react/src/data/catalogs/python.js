import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:python-1",
    slug: "python-sesi-1-dasar",
    title: "Sesi 1: Dasar & Tipe Data Python",
    excerpt: "Sintaks ringkas berbasis indentasi, variabel, tipe data dasar, dan f-string.",
    category: "Python",
    level: "Beginner",
    tags: ["Python", "Dasar", "Tipe Data", "Sesi 1"],
    date: "2026-12-15",
    readTime: "4 mnt",
    lang: "python",
    objectives: [
      "Menulis script Python dengan indentasi 4 spasi yang konsisten.",
      "Menggunakan tipe data dasar string, int, float, dan bool.",
      "Memformat output memakai f-string."
    ],
    concept: "Python adalah bahasa interpretasi serbaguna yang menekankan keterbacaan. Blok kode ditandai indentasi, bukan kurung kurawal, sehingga struktur program terlihat langsung dari formatnya. Python populer untuk otomasi, backend, keamanan, dan machine learning.",
    syntax: "python3 main.py",
    code: `nama = "Sabil"
umur = 16
aktif = True
print(f"{nama} - {umur} - {aktif}")`,
    explanation: "Variabel tidak memerlukan deklarasi tipe eksplisit. f-string menyisipkan nilai variabel langsung ke dalam string memakai kurung kurawal.",
    output: "Sabil - 16 - True",
    usage: "Scripting Linux, otomasi berkas, scanner keamanan, dan backend Flask atau FastAPI.",
    mistake: "Mencampur tab dan spasi dalam satu blok kode yang memicu IndentationError.",
    bestPractice: "Gunakan 4 spasi secara konsisten, aktifkan virtual environment, dan beri nama variabel dengan snake_case.",
    exercise: "Buat script yang menyimpan nama host, jumlah core, dan status server lalu mencetak semuanya dengan f-string.",
    officialUrl: "https://docs.python.org/3/tutorial/",
    officialLabel: "Python Tutorial",
    youtubeUrl: "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
    youtubeChannel: "Programming with Mosh",
    relatedTopics: ["Sesi 2: Struktur Data & Loop Python", "Sesi 3: Fungsi & Lambda Python", "Sesi 7: Modules, Package & Virtual Environment"]
  }),
  buildDoc({
    id: "article:python-2",
    slug: "python-sesi-2-struktur",
    title: "Sesi 2: Struktur Data & Loop Python",
    excerpt: "List, dict, tuple, slicing, dan list comprehension untuk mengolah data.",
    category: "Python",
    level: "Beginner",
    tags: ["Python", "Struktur Data", "Loop", "Sesi 2"],
    date: "2026-12-16",
    readTime: "5 mnt",
    lang: "python",
    objectives: [
      "Mengakses dan memperbarui nilai list serta dict.",
      "Membedakan list mutable dan tuple immutable.",
      "Membuat list baru secara ringkas dengan list comprehension."
    ],
    concept: "List menyimpan urutan data yang bisa diubah, dict menyimpan pasangan key-value dengan lookup cepat, dan tuple dipakai untuk kumpulan nilai tetap. List comprehension menggantikan loop pendek untuk membangun list baru.",
    syntax: "[x * 2 for x in range(1, 5)]\nuser.get(\"role\", \"tamu\")",
    code: `user = {"nama": "Sabil", "role": "tkj"}
angka = [i * 2 for i in range(1, 5)]
print(user["nama"], angka)`,
    explanation: "List comprehension menjalankan range 1 sampai 4 lalu menggandakan tiap nilai. Dict diakses langsung dengan key nama.",
    output: "Sabil [2, 4, 6, 8]",
    usage: "Pengolahan JSON, parsing log, rekap data CSV, dan representasi state aplikasi.",
    mistake: "Mengakses key dict yang belum ada sehingga melempar KeyError.",
    bestPractice: "Gunakan dict.get() atau setdefault() untuk key opsional dan pahami kapan tuple lebih aman daripada list.",
    exercise: "Buat dict berisi tiga layanan dan portnya, lalu cetak setiap pasangan memakai loop for key, value in data.items().",
    officialUrl: "https://docs.python.org/3/tutorial/datastructures.html",
    officialLabel: "Python Data Structures",
    youtubeUrl: "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
    youtubeChannel: "Programming with Mosh",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data Python", "Sesi 3: Fungsi & Lambda Python", "Sesi 6: String, Comprehension & Generator Python"]
  }),
  buildDoc({
    id: "article:python-3",
    slug: "python-sesi-3-fungsi",
    title: "Sesi 3: Fungsi & Lambda Python",
    excerpt: "Definisi fungsi, parameter default, keyword argument, dan lambda.",
    category: "Python",
    level: "Beginner",
    tags: ["Python", "Fungsi", "Lambda", "Sesi 3"],
    date: "2026-12-17",
    readTime: "5 mnt",
    lang: "python",
    objectives: [
      "Membuat fungsi dengan parameter default dan keyword argument.",
      "Mengembalikan nilai dari fungsi memakai return.",
      "Memakai lambda untuk operasi anonim satu baris."
    ],
    concept: "Fungsi membungkus logika agar dapat dipakai ulang dan diuji terpisah. Nilai default sebaiknya berupa tipe immutable seperti None, angka, atau string untuk menghindari state yang terbawa antar pemanggilan.",
    syntax: "def nama(arg=default):\n    return nilai",
    code: `def hitung_luas(p, l=1):
    return p * l

kuadrat = lambda x: x * x
print(hitung_luas(5, 3), kuadrat(4))`,
    explanation: "Jika parameter l tidak diisi, Python memakai nilai default 1. kuadrat adalah fungsi anonim yang mengembalikan hasil perkalian x dengan dirinya sendiri.",
    output: "15 16",
    usage: "Helper script, callback sorting, transformasi data pandas, dan validasi input.",
    mistake: "Memakai list atau dict kosong sebagai default argument sehingga nilai yang sama termutasi di semua pemanggilan.",
    bestPractice: "Gunakan None sebagai default untuk objek mutable lalu inisialisasi di dalam fungsi.",
    exercise: "Buat fungsi konversi_suhu(celsius, satuan=\"F\") yang mendukung Fahrenheit dan Kelvin.",
    officialUrl: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
    officialLabel: "Python Defining Functions",
    youtubeUrl: "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
    youtubeChannel: "Programming with Mosh",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data Python", "Sesi 4: OOP & File Handling Python", "Sesi 8: Decorator, Closure & Context Manager Python"]
  }),
  buildDoc({
    id: "article:python-4",
    slug: "python-sesi-4-oop-file",
    title: "Sesi 4: OOP & File Handling Python",
    excerpt: "Class, constructor __init__, method, dan context manager with open().",
    category: "Python",
    level: "Intermediate",
    tags: ["Python", "OOP", "File", "Sesi 4"],
    date: "2026-12-18",
    readTime: "6 mnt",
    lang: "python",
    objectives: [
      "Membuat class dengan __init__ dan method instance.",
      "Menulis lalu membaca file teks memakai context manager with.",
      "Memisahkan data dan perilaku dalam objek yang jelas."
    ],
    concept: "Class adalah cetak biru objek dengan atribut dan method. Context manager with open() memastikan file selalu ditutup otomatis, termasuk saat terjadi exception di dalam blok.",
    syntax: "with open(\"log.txt\", \"w\", encoding=\"utf-8\") as f:\n    f.write(\"data\")",
    code: `class Server:
    def __init__(self, host, port=22):
        self.host = host
        self.port = port

    def info(self):
        return f"{self.host}:{self.port}"

def main():
    data = Server("127.0.0.1", 8080).info()
    with open("log.txt", "w", encoding="utf-8") as f:
        f.write(data)
    with open("log.txt", encoding="utf-8") as f:
        print(f.read())

main()`,
    explanation: "Objek Server menyimpan host dan port lalu mengembalikan alamat dalam format host:port. File ditulis dan dibaca kembali di dalam blok with sehingga ditutup otomatis.",
    output: "127.0.0.1:8080",
    usage: "Logging aplikasi, penyimpanan konfigurasi, dan pembacaan data laporan.",
    mistake: "Membuka file tanpa with lalu lupa menutupnya saat terjadi exception sehingga file terkunci atau data tidak ter-flush.",
    bestPractice: "Selalu gunakan with dan tentukan encoding=\"utf-8\" untuk file teks agar konsisten lintas sistem operasi.",
    exercise: "Buat class Catatan dengan method simpan(path) dan baca(path) yang menulis serta membaca kembali satu baris teks.",
    officialUrl: "https://docs.python.org/3/tutorial/inputoutput.html",
    officialLabel: "Python Input and Output",
    youtubeUrl: "https://www.youtube.com/watch?v=Ej_02ICOIgs",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 3: Fungsi & Lambda Python", "Sesi 5: Error Handling & Async Python", "Sesi 9: JSON, CSV & File Python"]
  }),
  buildDoc({
    id: "article:python-5",
    slug: "python-sesi-5-async",
    title: "Sesi 5: Error Handling & Async Python",
    excerpt: "Blok try/except dan eksekusi I/O konkuren memakai asyncio.",
    category: "Python",
    level: "Intermediate",
    tags: ["Python", "Async", "Error Handling", "Sesi 5"],
    date: "2026-12-19",
    readTime: "6 mnt",
    lang: "python",
    objectives: [
      "Menangkap exception spesifik dengan try/except.",
      "Mendefinisikan coroutine dengan async def dan menunggunya dengan await.",
      "Menjalankan beberapa tugas I/O bersamaan memakai asyncio.gather."
    ],
    concept: "asyncio menjalankan banyak coroutine pada satu thread ketika mereka menunggu I/O. asyncio.gather mengumpulkan hasil sambil mempertahankan urutan input, sehingga total waktu mendekati tugas terlama alih-alih jumlah semua waktu tunggu.",
    syntax: "hasil = await asyncio.gather(tugas(\"scan\"), tugas(\"log\"))",
    code: `import asyncio

async def tugas(nama):
    await asyncio.sleep(0.5)
    return f"{nama} selesai"

async def main():
    try:
        hasil = await asyncio.gather(tugas("scan"), tugas("log"))
        print(hasil)
    except Exception as e:
        print(e)

asyncio.run(main())`,
    explanation: "Kedua tugas berjalan bersamaan sehingga total waktu sekitar 0.5 detik, dan hasil list tetap berurutan sesuai pemanggilan gather.",
    output: "['scan selesai', 'log selesai']",
    usage: "Bot Telegram atau Discord, HTTP scraper, monitoring banyak endpoint, dan koneksi database.",
    mistake: "Memanggil time.sleep() di dalam fungsi async yang memblokir event loop dan menunda semua coroutine lain.",
    bestPractice: "Gunakan asyncio.sleep() untuk jeda, tangkap exception spesifik, dan beri timeout pada operasi jaringan.",
    exercise: "Tambahkan tugas ketiga berdurasi 0.2 detik lalu bandingkan waktu total sebelum dan sesudah memakai asyncio.gather.",
    officialUrl: "https://docs.python.org/3/library/asyncio.html",
    officialLabel: "Python asyncio",
    youtubeUrl: "https://www.youtube.com/watch?v=t5Bo1Je9EmE",
    youtubeChannel: "Tech With Tim",
    relatedTopics: ["Sesi 4: OOP & File Handling Python", "Sesi 9: JSON, CSV & File Python", "Sesi 10: Testing, Type Hints & Dataclass"]
  }),
  buildDoc({
    id: "article:python-6",
    slug: "python-sesi-6-string-generator",
    title: "Sesi 6: String, Comprehension & Generator Python",
    excerpt: "Mengolah teks, comprehension bertingkat, dan generator untuk data besar.",
    category: "Python",
    level: "Intermediate",
    tags: ["Python", "String", "Generator", "Sesi 6"],
    date: "2026-12-20",
    readTime: "5 mnt",
    lang: "python",
    objectives: [
      "Membersihkan dan memformat teks memakai strip, lower, dan replace.",
      "Menulis list comprehension dan generator expression dengan benar.",
      "Menghemat memori dengan yield untuk data berukuran besar."
    ],
    concept: "String Python immutable sehingga setiap operasi mengembalikan string baru. Generator memakai yield untuk menghasilkan nilai satu per satu secara lazy, sehingga tidak perlu menyimpan seluruh data di memori.",
    syntax: "def genap(n):\n    for x in range(n + 1):\n        if x % 2 == 0:\n            yield x",
    code: `teks = "  SigmaCode Python  "
bersih = teks.strip().lower().replace(" ", "-")
print(bersih)

def genap_kuadrat(batas):
    for angka in range(batas + 1):
        if angka % 2 == 0:
            yield angka * angka

print(list(genap_kuadrat(8)))`,
    explanation: "strip dan lower merapikan teks, replace mengubah spasi menjadi tanda hubung. Fungsi genap_kuadrat baru menghitung nilai saat diiterasi oleh list().",
    output: "sigmacode-python\n[0, 4, 16, 36, 64]",
    usage: "Normalisasi slug, parsing log baris demi baris, dan pipeline ETL sederhana.",
    mistake: "Menggunakan generator dua kali berturut-turut padahal generator hanya bisa diiterasi satu kali.",
    bestPractice: "Gunakan generator untuk dataset besar dan ubah ke list hanya saat butuh akses indeks atau iterasi berulang.",
    exercise: "Buat generator kata_panjang(kalimat) yang hanya menghasilkan kata dengan panjang lebih dari 5 karakter.",
    officialUrl: "https://docs.python.org/3/tutorial/classes.html#generators",
    officialLabel: "Python Generators",
    youtubeUrl: "https://www.youtube.com/results?search_query=Python+generators+list+comprehension+tutorial",
    youtubeChannel: "Tech With Tim",
    relatedTopics: ["Sesi 2: Struktur Data & Loop Python", "Sesi 3: Fungsi & Lambda Python", "Sesi 8: Decorator, Closure & Context Manager Python"]
  }),
  buildDoc({
    id: "article:python-7",
    slug: "python-sesi-7-modules-env",
    title: "Sesi 7: Modules, Package & Virtual Environment",
    excerpt: "Memecah kode ke modul, mengelola dependensi dengan venv dan pip, serta membuat package.",
    category: "Python",
    level: "Beginner",
    tags: ["Python", "Modules", "venv", "Sesi 7"],
    date: "2026-12-21",
    readTime: "5 mnt",
    lang: "python",
    objectives: [
      "Mengimpor modul standar dan modul buatan sendiri.",
      "Membuat virtual environment agar dependensi project terisolasi.",
      "Mencatat versi library pada requirements.txt."
    ],
    concept: "Setiap file .py adalah modul, dan folder yang memiliki __init__.py dapat menjadi package. Virtual environment memisahkan library per project sehingga versi yang berbeda tidak saling bentrok di level sistem.",
    syntax: "python3 -m venv .venv\nsource .venv/bin/activate\npip install requests",
    code: `import statistics
from math import sqrt

data = [4, 9, 16, 25]
print("akar:", [sqrt(x) for x in data])
print("median:", statistics.median(data))`,
    explanation: "from math import sqrt mengimpor satu fungsi langsung sehingga bisa dipanggil tanpa prefix. statistics.median mengembalikan nilai tengah dari data terurut.",
    output: "akar: [2.0, 3.0, 4.0, 5.0]\nmedian: 12.5",
    usage: "Struktur project backend, CLI tools, dan pemisahan utilitas yang dapat diuji.",
    mistake: "Memasang semua library dengan pip global sehingga project lama rusak ketika versi library berubah.",
    bestPractice: "Selalu aktifkan .venv sebelum pip install dan simpan dependensi dengan pip freeze > requirements.txt.",
    exercise: "Buat file utils.py berisi fungsi slugify lalu impor dan panggil dari main.py di dalam virtual environment.",
    officialUrl: "https://docs.python.org/3/tutorial/modules.html",
    officialLabel: "Python Modules",
    youtubeUrl: "https://www.youtube.com/results?search_query=Python+modules+venv+pip+tutorial",
    youtubeChannel: "Programming with Mosh",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data Python", "Sesi 3: Fungsi & Lambda Python", "Sesi 10: Testing, Type Hints & Dataclass"]
  }),
  buildDoc({
    id: "article:python-8",
    slug: "python-sesi-8-decorator-context",
    title: "Sesi 8: Decorator, Closure & Context Manager Python",
    excerpt: "Membungkus fungsi dengan decorator dan mengelola resource memakai contextlib.",
    category: "Python",
    level: "Advanced",
    tags: ["Python", "Decorator", "Closure", "Sesi 8"],
    date: "2026-12-22",
    readTime: "6 mnt",
    lang: "python",
    objectives: [
      "Memahami closures yang menangkap variabel dari fungsi luar.",
      "Membuat decorator untuk logging atau pengukuran waktu.",
      "Membuat context manager kustom dengan @contextmanager."
    ],
    concept: "Decorator adalah fungsi yang menerima fungsi lain dan mengembalikan fungsi pembungkus. Closures membuat fungsi pembungkus tetap mengingat data dari scope luar, sedangkan contextmanager memisahkan kode sebelum dan sesudah blok with.",
    syntax: "@decorator\ndef fungsi():\n    pass",
    code: `from contextlib import contextmanager
from functools import wraps

def catat(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        print(f"Mulai: {fn.__name__}")
        return fn(*args, **kwargs)
    return wrapper

@catat
def jumlah(a, b):
    return a + b

@contextmanager
def tag(nama):
    print(f"<{nama}>")
    yield
    print(f"</{nama}>")

print(jumlah(3, 4))
with tag("article"):
    print("Isi dokumentasi")`,
    explanation: "wraps menjaga metadata fungsi asli. yield pada tag memisahkan bagian pembuka dan penutup yang dijalankan otomatis saat blok with dimasuki dan ditinggalkan.",
    output: "Mulai: jumlah\n7\n<article>\nIsi dokumentasi\n</article>",
    usage: "Logging timer eksekusi, validasi akses, caching sederhana, dan pengelolaan koneksi resource.",
    mistake: "Lupa memakai @wraps(fn) sehingga nama dan docstring fungsi asli hilang dari introspeksi.",
    bestPractice: "Gunakan functools.wraps pada decorator dan contextlib.contextmanager untuk resource yang pendek.",
    exercise: "Buat decorator waktu(fn) yang mencetak durasi eksekusi fungsi dalam milidetik.",
    officialUrl: "https://docs.python.org/3/glossary.html#term-decorator",
    officialLabel: "Python Glossary: Decorator",
    youtubeUrl: "https://www.youtube.com/results?search_query=Python+decorators+context+managers+tutorial",
    youtubeChannel: "Tech With Tim",
    relatedTopics: ["Sesi 3: Fungsi & Lambda Python", "Sesi 6: String, Comprehension & Generator Python", "Sesi 9: JSON, CSV & File Python"]
  }),
  buildDoc({
    id: "article:python-9",
    slug: "python-sesi-9-json-csv",
    title: "Sesi 9: JSON, CSV & File Python",
    excerpt: "Membaca dan menulis data terstruktur JSON serta CSV memakai library standar.",
    category: "Python",
    level: "Intermediate",
    tags: ["Python", "JSON", "CSV", "Sesi 9"],
    date: "2026-12-23",
    readTime: "5 mnt",
    lang: "python",
    objectives: [
      "Mengubah objek Python ke JSON dan sebaliknya dengan modul json.",
      "Membaca file CSV menjadi list of dict memakai csv.DictReader.",
      "Menulis file data dengan encoding UTF-8 yang aman."
    ],
    concept: "Modul json dan csv adalah bagian dari standard library sehingga tidak perlu instalasi tambahan. json.dumps mengubah struktur Python menjadi teks JSON, sedangkan csv.DictReader membaca baris sebagai dictionary berdasarkan header.",
    syntax: "json.loads(teks)\nwith open(\"data.csv\", newline=\"\") as f:\n    rows = list(csv.DictReader(f))",
    code: `import csv
import json
from pathlib import Path

data = {"app": "SigmaCode", "docs": 135, "aktif": True}
Path("state.json").write_text(json.dumps(data), encoding="utf-8")
dibaca = json.loads(Path("state.json").read_text(encoding="utf-8"))
print(dibaca["app"], dibaca["docs"])

Path("port.csv").write_text("nama,port\\nssh,22\\nhttps,443\\n", encoding="utf-8")
with open("port.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(f"{row['nama']}={row['port']}")`,
    explanation: "Data Python disimpan sebagai JSON lalu dibaca kembali menjadi dict. File CSV dibaca per baris dengan DictReader sehingga kolom nama dan port dapat diakses lewat key.",
    output: "SigmaCode 135\nssh=22\nhttps=443",
    usage: "Ekspor laporan, konversi data API, backup konfigurasi, dan pembersihan dataset.",
    mistake: "Membuka file CSV tanpa newline=\"\" sehingga karakter baris baru ganda terbaca sebagai baris kosong.",
    bestPractice: "Selalu tentukan encoding utf-8, gunakan Path untuk operasi path modern, dan validasi struktur JSON sebelum diolah.",
    exercise: "Buat script yang membaca daftar artikel dari file JSON lalu menulis ringkasan judul dan menit ke file CSV baru.",
    officialUrl: "https://docs.python.org/3/library/json.html",
    officialLabel: "Python json Module",
    youtubeUrl: "https://www.youtube.com/results?search_query=Python+JSON+CSV+files+tutorial",
    youtubeChannel: "Tech With Tim",
    relatedTopics: ["Sesi 4: OOP & File Handling Python", "Sesi 6: String, Comprehension & Generator Python", "Sesi 5: Error Handling & Async Python"]
  }),
  buildDoc({
    id: "article:python-10",
    slug: "python-sesi-10-testing-hints",
    title: "Sesi 10: Testing, Type Hints & Dataclass Python",
    excerpt: "Menulis kode bertipe, dataclass ringkas, dan unit test otomatis dengan pytest atau assert.",
    category: "Python",
    level: "Advanced",
    tags: ["Python", "Testing", "Type Hints", "Dataclass", "Sesi 10"],
    date: "2026-12-24",
    readTime: "6 mnt",
    lang: "python",
    objectives: [
      "Menambahkan type hints agar maksud fungsi jelas dan terbaca tooling.",
      "Mengurangi boilerplate data memakai @dataclass.",
      "Menulis unit test kecil dengan assert untuk mengunci perilaku fungsi."
    ],
    concept: "Type hints tidak mengubah eksekusi Python secara drastis, tetapi membantu editor, mypy, dan pembaca memahami kontrak data. Dataclass menghasilkan __init__, __repr__, dan perbandingan otomatis, sementara test otomatis mencegah regresi saat kode berubah.",
    syntax: "def total_menit(items: list[Item]) -> int:\n    return sum(item.menit for item in items)",
    code: `from dataclasses import dataclass

@dataclass
class Item:
    judul: str
    menit: int

def total_menit(items: list[Item]) -> int:
    return sum(item.menit for item in items)

def test_total_menit():
    data = [Item("CSS", 6), Item("Rust", 8), Item("Go", 5)]
    assert total_menit(data) == 19

print(total_menit([Item("CSS", 6), Item("Rust", 8)]))`,
    explanation: "total_menit hanya bergantung pada atribut menit tiap Item sehingga mudah diuji. Fungsi test_total_menit memastikan penjumlahan tiga item menghasilkan 19.",
    output: "14",
    usage: "Kode domain yang mudah diuji, proyek backend dengan kontrak data jelas, dan CI sebelum deploy.",
    mistake: "Menulis test yang hanya memanggil fungsi tanpa assert sehingga kegagalan logika tidak pernah terdeteksi.",
    bestPractice: "Uji kasus normal, batas, dan input kosong, jalankan pytest di CI, serta aktifkan pemeriksaan tipe seperti mypy atau pyright.",
    exercise: "Tambahkan fungsi rata_menit(items) dan test untuk memastikan list kosong mengembalikan 0 tanpa ZeroDivisionError.",
    officialUrl: "https://docs.python.org/3/library/dataclasses.html",
    officialLabel: "Python dataclasses",
    youtubeUrl: "https://www.youtube.com/results?search_query=Python+type+hints+dataclasses+pytest",
    youtubeChannel: "Tech With Tim",
    relatedTopics: ["Sesi 4: OOP & File Handling Python", "Sesi 7: Modules, Package & Virtual Environment", "Sesi 5: Error Handling & Async Python"]
  })
];
