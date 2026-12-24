import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:csharp-1",
    "slug": "csharp-sesi-1-dasar",
    "title": "Sesi 1: Dasar & Tipe Data C#",
    "excerpt": "Pengenalan ekosistem .NET, variabel, dan string interpolation.",
    "category": "C#",
    "level": "Beginner",
    "tags": [
      "C#",
      ".NET",
      "Sesi 1"
    ],
    "date": "2026-12-24",
    "readTime": "5 mnt",
    "lang": "csharp",
    "objectives": [
      "Memahami struktur program C#.",
      "Menggunakan string interpolation."
    ],
    "concept": "C# berjalan di platform .NET dan umum dipakai untuk backend API, desktop, serta Unity.",
    "syntax": "dotnet new console && dotnet run",
    "code": "using System;\n\nclass Program {\n    static void Main() {\n        string nama = \"Sabil\";\n        int umur = 16;\n        Console.WriteLine($\"{nama} ({umur})\");\n    }\n}",
    "explanation": "Prefix $ memungkinkan variabel dimasukkan langsung ke dalam string.",
    "output": "Sabil (16)",
    "usage": "Web API ASP.NET Core dan game Unity.",
    "mistake": "Lupa menambahkan prefix $ pada string interpolation.",
    "bestPractice": "Gunakan penamaan PascalCase untuk class dan method.",
    "exercise": "Cetak profil singkat dengan 3 variabel berbeda.",
    "officialUrl": "https://learn.microsoft.com/en-us/dotnet/csharp/",
    "officialLabel": "Microsoft Learn: C#",
    "youtubeUrl": "https://www.youtube.com/watch?v=GhQdlIFylQ8",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 2: Kontrol Alur & Method C#"
    ]
  }),
  buildDoc({
    "id": "article:csharp-2",
    "slug": "csharp-sesi-2-method",
    "title": "Sesi 2: Kontrol Alur & Method C#",
    "excerpt": "Perulangan foreach, array, dan expression-bodied method.",
    "category": "C#",
    "level": "Beginner",
    "tags": [
      "C#",
      "Method",
      "Sesi 2"
    ],
    "date": "2026-12-24",
    "readTime": "5 mnt",
    "lang": "csharp",
    "objectives": [
      "Melakukan iterasi array dengan foreach.",
      "Menulis method ringkas."
    ],
    "concept": "Expression-bodied method (=>) memperingkas fungsi satu baris.",
    "syntax": "static int Kali(int a, int b) => a * b;",
    "code": "using System;\n\nclass Program {\n    static int Kali(int a, int b) => a * b;\n    static void Main() {\n        int[] angka = { 1, 2, 3 };\n        foreach (int n in angka) {\n            Console.WriteLine(Kali(n, 2));\n        }\n    }\n}",
    "explanation": "foreach membaca setiap elemen array angka dan memanggil Kali().",
    "output": "2\n4\n6",
    "usage": "Iterasi koleksi dan helper function.",
    "mistake": "Mengubah isi koleksi saat sedang di-foreach.",
    "bestPractice": "Gunakan foreach jika tidak membutuhkan indeks.",
    "exercise": "Filter dan cetak hanya angka genap dari array.",
    "officialUrl": "https://learn.microsoft.com/en-us/dotnet/csharp/methods",
    "officialLabel": "Microsoft Learn: Methods",
    "youtubeUrl": "https://www.youtube.com/watch?v=GhQdlIFylQ8",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 3: OOP & Property C#"
    ]
  }),
  buildDoc({
    "id": "article:csharp-3",
    "slug": "csharp-sesi-3-oop",
    "title": "Sesi 3: OOP & Property C#",
    "excerpt": "Enkapsulasi ringkas memakai auto-implemented property.",
    "category": "C#",
    "level": "Intermediate",
    "tags": [
      "C#",
      "OOP",
      "Sesi 3"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "csharp",
    "objectives": [
      "Menggunakan get dan private set.",
      "Melindungi perubahan state objek."
    ],
    "concept": "Property menggabungkan field dan getter/setter dalam sintaks yang bersih.",
    "syntax": "public int Saldo { get; private set; }",
    "code": "class Akun {\n    public string Nama { get; set; }\n    public int Saldo { get; private set; }\n    public Akun(string nama, int saldo) {\n        Nama = nama;\n        Saldo = saldo;\n    }\n    public void TopUp(int jumlah) => Saldo += jumlah;\n}",
    "explanation": "Saldo bisa dibaca dari luar tapi hanya bisa diubah lewat method di dalam class.",
    "output": "(Definisi class Akun)",
    "usage": "Model domain backend dan DTO.",
    "mistake": "Membiarkan semua property public set tanpa validasi.",
    "bestPractice": "Gunakan private set untuk data sensitif seperti saldo.",
    "exercise": "Tambahkan method Tarik dengan pengecekan saldo cukup.",
    "officialUrl": "https://learn.microsoft.com/en-us/dotnet/csharp/properties",
    "officialLabel": "Microsoft Learn: Properties",
    "youtubeUrl": "https://www.youtube.com/watch?v=GhQdlIFylQ8",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 4: Koleksi & LINQ C#"
    ]
  }),
  buildDoc({
    "id": "article:csharp-4",
    "slug": "csharp-sesi-4-linq",
    "title": "Sesi 4: Koleksi & LINQ C#",
    "excerpt": "Filter dan pengurutan List<T> secara deklaratif dengan LINQ.",
    "category": "C#",
    "level": "Intermediate",
    "tags": [
      "C#",
      "LINQ",
      "Sesi 4"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "csharp",
    "objectives": [
      "Menggunakan Where dan OrderBy.",
      "Mengubah hasil query ke List."
    ],
    "concept": "LINQ menyediakan query mirip SQL langsung pada koleksi objek di C#.",
    "syntax": "list.Where(x => x > 5).OrderBy(x => x).ToList();",
    "code": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program {\n    static void Main() {\n        var angka = new List<int> { 3, 7, 10, 15, 2 };\n        var besar = angka.Where(x => x >= 7).OrderBy(x => x).ToList();\n        Console.WriteLine(string.Join(\", \", besar));\n    }\n}",
    "explanation": "Where memfilter nilai >= 7 lalu OrderBy mengurutkannya dari kecil ke besar.",
    "output": "7, 10, 15",
    "usage": "Olah data hasil API atau database.",
    "mistake": "Lupa using System.Linq;",
    "bestPractice": "Panggil ToList() sekali agar query tidak dieksekusi berulang.",
    "exercise": "Cari rata-rata nilai menggunakan .Average().",
    "officialUrl": "https://learn.microsoft.com/en-us/dotnet/csharp/linq/",
    "officialLabel": "Microsoft Learn: LINQ",
    "youtubeUrl": "https://www.youtube.com/watch?v=7-P6Mql2O3w",
    "youtubeChannel": "IAmTimCorey",
    "relatedTopics": [
      "Sesi 5: Async & Await C#"
    ]
  }),
  buildDoc({
    "id": "article:csharp-5",
    "slug": "csharp-sesi-5-async",
    "title": "Sesi 5: Async / Await C#",
    "excerpt": "Operasi asynchronous non-blocking dengan Task.",
    "category": "C#",
    "level": "Intermediate",
    "tags": [
      "C#",
      "Async",
      "Sesi 5"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "csharp",
    "objectives": [
      "Memahami Task<T>.",
      "Menghindari blocking dengan async/await."
    ],
    "concept": "async/await membuat aplikasi tetap responsif saat menunggu proses I/O atau jaringan.",
    "syntax": "static async Task<string> Ambil() { ... }",
    "code": "using System;\nusing System.Threading.Tasks;\n\nclass Program {\n    static async Task<string> AmbilData() {\n        await Task.Delay(500);\n        return \"Selesai\";\n    }\n    static async Task Main() {\n        Console.WriteLine(await AmbilData());\n    }\n}",
    "explanation": "await menunggu Task selesai tanpa membekukan thread.",
    "output": "Selesai",
    "usage": "Request HTTP, query database, dan baca/tulis file.",
    "mistake": "Memakai .Result atau .Wait() yang rawan deadlock.",
    "bestPractice": "Teruskan async hingga ke pemanggil paling atas.",
    "exercise": "Jalankan dua Task bersamaan dengan Task.WhenAll.",
    "officialUrl": "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/",
    "officialLabel": "Microsoft Learn: Async",
    "youtubeUrl": "https://www.youtube.com/watch?v=2moh18sh5p4",
    "youtubeChannel": "IAmTimCorey",
    "relatedTopics": [
      "Sesi 1: Dasar & Tipe Data C#"
    ]
  })
];
