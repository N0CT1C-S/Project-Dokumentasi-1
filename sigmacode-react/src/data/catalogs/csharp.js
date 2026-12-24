import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:csharp-1",
    slug: "csharp-sesi-1-dasar",
    title: "Sesi 1: Dasar & Tipe Data C#",
    excerpt: "Pengenalan ekosistem .NET, struktur program, variabel, dan string interpolation.",
    category: "C#",
    level: "Beginner",
    tags: ["C#", ".NET", "Dasar", "Sesi 1"],
    date: "2026-12-15",
    readTime: "5 mnt",
    lang: "csharp",
    objectives: [
      "Memahami struktur program C# dan ekosistem .NET.",
      "Menggunakan variabel dengan type inference var dan tipe eksplisit.",
      "Memformat output memakai string interpolation ($)."
    ],
    concept: "C# adalah bahasa berorientasi objek modern yang berjalan di runtime .NET. Kode dikompilasi menjadi IL lalu dieksekusi JIT, sehingga satu codebase dapat berjalan di server, desktop, dan Unity.",
    syntax: "dotnet new console -n AppDemo\ncd AppDemo\ndotnet run",
    code: `using System;

class Program {
    static void Main() {
        string nama = "Sabil";
        int umur = 16;
        double ipk = 89.5;
        Console.WriteLine($"{nama} ({umur}) - IPK {ipk}");
    }
}`,
    explanation: "Prefix $ memungkinkan variabel dimasukkan langsung ke dalam string lewat kurung kurawal. Console.WriteLine mencetak nilai diikuti baris baru.",
    output: "Sabil (16) - IPK 89.5",
    usage: "Web API ASP.NET Core, aplikasi desktop, layanan cloud Azure, dan game Unity.",
    mistake: "Lupa menambahkan prefix $ pada string interpolation sehingga teks {nama} tercetak literal.",
    bestPractice: "Gunakan PascalCase untuk nama class dan method, serta ikuti konvensi camelCase untuk variabel lokal.",
    exercise: "Buat program console yang menyimpan nama, umur, dan status aktif lalu cetak dengan string interpolation.",
    officialUrl: "https://learn.microsoft.com/en-us/dotnet/csharp/",
    officialLabel: "Microsoft Learn: C#",
    youtubeUrl: "https://www.youtube.com/watch?v=GhQdlIFylQ8",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 2: Kontrol Alur & Method C#", "Sesi 4: Koleksi & LINQ C#", "Sesi 10: ASP.NET Core Minimal API & Testing"]
  }),
  buildDoc({
    id: "article:csharp-2",
    slug: "csharp-sesi-2-method",
    title: "Sesi 2: Kontrol Alur & Method C#",
    excerpt: "Perulangan foreach, array, percabangan, dan expression-bodied method.",
    category: "C#",
    level: "Beginner",
    tags: ["C#", "Method", "Kontrol Alur", "Sesi 2"],
    date: "2026-12-16",
    readTime: "5 mnt",
    lang: "csharp",
    objectives: [
      "Melakukan iterasi array dengan foreach.",
      "Menulis method ringkas menggunakan expression-bodied member.",
      "Memahami perbedaan return value dan void method."
    ],
    concept: "Expression-bodied method memakai operator => untuk fungsi satu ekspresi sehingga kode lebih pendek tanpa mengorbankan keterbacaan. foreach dipakai saat seluruh elemen koleksi perlu diproses tanpa memodifikasi koleksi.",
    syntax: "static int Kali(int a, int b) => a * b;",
    code: `using System;

class Program {
    static int Kali(int a, int b) => a * b;

    static void Main() {
        int[] angka = { 1, 2, 3 };
        foreach (int n in angka) {
            Console.WriteLine(Kali(n, 2));
        }
    }
}`,
    explanation: "foreach membaca setiap elemen array angka satu per satu lalu memanggil method Kali untuk mencetak hasil kalinya dengan 2.",
    output: "2\n4\n6",
    usage: "Iterasi koleksi data, helper kalkulasi, dan validasi berulang.",
    mistake: "Mengubah isi koleksi saat sedang di-foreach yang memicu InvalidOperationException.",
    bestPractice: "Gunakan foreach jika indeks tidak dibutuhkan, dan pisahkan logika ke method kecil yang mudah diuji.",
    exercise: "Buat method Genap(int angka) => angka % 2 == 0 lalu cetak hanya angka genap dari array 1 sampai 8.",
    officialUrl: "https://learn.microsoft.com/en-us/dotnet/csharp/methods",
    officialLabel: "Microsoft Learn: Methods",
    youtubeUrl: "https://www.youtube.com/watch?v=GhQdlIFylQ8",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data C#", "Sesi 3: OOP & Property C#", "Sesi 6: Struct, Record & Pattern Matching C#"]
  }),
  buildDoc({
    id: "article:csharp-3",
    slug: "csharp-sesi-3-oop",
    title: "Sesi 3: OOP & Property C#",
    excerpt: "Enkapsulasi data dengan class, auto-implemented property, private set, dan method domain.",
    category: "C#",
    level: "Intermediate",
    tags: ["C#", "OOP", "Property", "Sesi 3"],
    date: "2026-12-17",
    readTime: "6 mnt",
    lang: "csharp",
    objectives: [
      "Menggunakan auto-implemented property dengan get dan private set.",
      "Melindungi perubahan state penting lewat method domain.",
      "Memvalidasi aturan bisnis sebelum mengubah nilai properti."
    ],
    concept: "Property menggabungkan field dan akses getter/setter dalam sintaks bersih. Setter privat memungkinkan state seperti saldo tetap dapat dibaca publik tetapi hanya dapat diubah melalui method yang memeriksa aturan bisnis.",
    syntax: "public int Saldo { get; private set; }",
    code: `using System;

class Akun {
    public string Nama { get; }
    public int Saldo { get; private set; }

    public Akun(string nama, int saldo) {
        Nama = nama;
        Saldo = saldo;
    }

    public void TopUp(int jumlah) => Saldo += jumlah;

    public bool Tarik(int jumlah) {
        if (jumlah > Saldo) return false;
        Saldo -= jumlah;
        return true;
    }
}

class Program {
    static void Main() {
        var akun = new Akun("Sabil", 50000);
        akun.TopUp(20000);
        akun.Tarik(30000);
        Console.WriteLine($"{akun.Nama}: {akun.Saldo}");
    }
}`,
    explanation: "Saldo hanya bisa diubah lewat TopUp atau Tarik. Tarik mengembalikan false bila jumlah melebihi saldo sehingga tidak ada saldo negatif.",
    output: "Sabil: 40000",
    usage: "Model domain backend, DTO API, dan validasi state aplikasi desktop.",
    mistake: "Membiarkan semua property memakai public set sehingga data sensitif dapat diubah dari luar tanpa validasi.",
    bestPractice: "Gunakan get saja untuk nilai immutable dan private set untuk state yang hanya berubah lewat method domain.",
    exercise: "Tambahkan method Transfer(Akun tujuan, int jumlah) yang mengembalikan bool dan pastikan saldo tidak pernah negatif.",
    officialUrl: "https://learn.microsoft.com/en-us/dotnet/csharp/properties",
    officialLabel: "Microsoft Learn: Properties",
    youtubeUrl: "https://www.youtube.com/watch?v=GhQdlIFylQ8",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 2: Kontrol Alur & Method C#", "Sesi 6: Struct, Record & Pattern Matching C#", "Sesi 8: Collections Generic & Dictionary C#"]
  }),
  buildDoc({
    id: "article:csharp-4",
    slug: "csharp-sesi-4-linq",
    title: "Sesi 4: Koleksi & LINQ C#",
    excerpt: "Filter dan pengurutan List<T> secara deklaratif memakai Where, OrderBy, dan ToList.",
    category: "C#",
    level: "Intermediate",
    tags: ["C#", "LINQ", "Collections", "Sesi 4"],
    date: "2026-12-18",
    readTime: "6 mnt",
    lang: "csharp",
    objectives: [
      "Membuat dan mengisi koleksi generik List<T>.",
      "Menggunakan Where dan OrderBy pada query LINQ.",
      "Mengubah hasil query menjadi List agar tidak dieksekusi berulang."
    ],
    concept: "LINQ menyediakan query deklaratif terhadap koleksi objek di C#. Operator seperti Where dan OrderBy bersifat lazy, sehingga hasil perlu dimaterialisasi dengan ToList() atau ToArray() bila ingin dievaluasi sekali.",
    syntax: "list.Where(x => x > 5).OrderBy(x => x).ToList();",
    code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main() {
        var angka = new List<int> { 3, 7, 10, 15, 2 };
        var besar = angka.Where(x => x >= 7).OrderBy(x => x).ToList();
        Console.WriteLine(string.Join(", ", besar));
    }
}`,
    explanation: "Where memfilter nilai minimal 7, OrderBy mengurutkan dari kecil ke besar, dan ToList mengeksekusi query menjadi koleksi baru.",
    output: "7, 10, 15",
    usage: "Mengolah hasil query database, laporan agregasi, dan filter data API.",
    mistake: "Lupa using System.Linq; atau membiarkan query lazy dieksekusi ulang di dalam loop.",
    bestPractice: "Gunakan ToList() bila hasil dipakai berulang, dan pilih metode LINQ yang paling spesifik seperti Any() alih-alih Count() > 0.",
    exercise: "Dari list yang sama, hitung rata-rata nilai memakai Average() lalu tampilkan nilai di atas rata-rata.",
    officialUrl: "https://learn.microsoft.com/en-us/dotnet/csharp/linq/",
    officialLabel: "Microsoft Learn: LINQ",
    youtubeUrl: "https://www.youtube.com/watch?v=7-P6Mql2O3w",
    youtubeChannel: "IAmTimCorey",
    relatedTopics: ["Sesi 3: OOP & Property C#", "Sesi 5: Async & Await C#", "Sesi 8: Collections Generic & Dictionary C#"]
  }),
  buildDoc({
    id: "article:csharp-5",
    slug: "csharp-sesi-5-async",
    title: "Sesi 5: Async / Await C#",
    excerpt: "Operasi asynchronous non-blocking dengan Task dan Task<T>.",
    category: "C#",
    level: "Intermediate",
    tags: ["C#", "Async", "Task", "Sesi 5"],
    date: "2026-12-19",
    readTime: "6 mnt",
    lang: "csharp",
    objectives: [
      "Memahami perbedaan Task<T> dan method sinkron.",
      "Menunggu operasi async tanpa memblokir thread pemanggil.",
      "Meneruskan async/await hingga method pemanggil paling atas."
    ],
    concept: "async/await membuat aplikasi tetap responsif saat menunggu proses I/O atau jaringan. Method async mengembalikan Task atau Task<T>, dan compiler mengubahnya menjadi state machine yang melanjutkan eksekusi setelah Task selesai.",
    syntax: "static async Task<string> AmbilData() {\n    await Task.Delay(100);\n    return \"Selesai\";\n}",
    code: `using System;
using System.Threading.Tasks;

class Program {
    static async Task<string> AmbilData() {
        await Task.Delay(500);
        return "Selesai";
    }

    static async Task Main() {
        Console.WriteLine(await AmbilData());
    }
}`,
    explanation: "await menunggu Task selesai tanpa memblokir thread utama, lalu melanjutkan eksekusi setelah hasil string tersedia.",
    output: "Selesai",
    usage: "Request HTTP, query database, baca tulis file, dan layanan background.",
    mistake: "Memakai .Result atau .Wait() yang memblokir thread dan rawan deadlock di aplikasi UI.",
    bestPractice: "Teruskan async hingga ke pemanggil paling atas dan tambahkan suffix Async pada nama method.",
    exercise: "Jalankan dua Task delay 200ms bersamaan memakai Task.WhenAll lalu cetak urutan selesainya.",
    officialUrl: "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/",
    officialLabel: "Microsoft Learn: Asynchronous programming",
    youtubeUrl: "https://www.youtube.com/watch?v=2moh18sh5p4",
    youtubeChannel: "IAmTimCorey",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data C#", "Sesi 7: Exception Handling & Nullable C#", "Sesi 10: ASP.NET Core Minimal API & Testing"]
  }),
  buildDoc({
    id: "article:csharp-6",
    slug: "csharp-sesi-6-record-pattern",
    title: "Sesi 6: Struct, Record & Pattern Matching C#",
    excerpt: "Tipe nilai ringkas, record immutable, dan switch expression untuk percabangan data.",
    category: "C#",
    level: "Beginner",
    tags: ["C#", "Record", "Pattern Matching", "Sesi 6"],
    date: "2026-12-20",
    readTime: "6 mnt",
    lang: "csharp",
    objectives: [
      "Membedakan class, struct, dan record dalam hal kesetaraan nilai.",
      "Membuat record untuk membawa data immutable.",
      "Memakai switch expression untuk memetakan nilai ke hasil."
    ],
    concept: "Record adalah tipe referensi yang secara otomatis menghasilkan kesetaraan berbasis nilai, ToString, dan deconstruction. Switch expression di C# modern membuat pemetaan kondisi menjadi ekspresi ringkas yang mengembalikan nilai langsung.",
    syntax: "record User(string Nama, string Role);\nvar hasil = role switch { \"admin\" => \"Penuh\", _ => \"Terbatas\" };",
    code: `using System;

record User(string Nama, string Role);

class Program {
    static string Akses(User u) => u.Role switch {
        "admin" => "Semua menu",
        "guru" => "Kelola nilai",
        _ => "Baca saja"
    };

    static void Main() {
        var u = new User("Sabil", "admin");
        var salinan = u with { Role = "guru" };
        Console.WriteLine($"{u.Nama} -> {Akses(u)}");
        Console.WriteLine($"{salinan.Nama} -> {Akses(salinan)}");
    }
}`,
    explanation: "Record memungkinkan pembuatan salinan baru dengan perubahan sebagian field memakai with. Switch expression memilih hasil berdasarkan Role secara ringkas.",
    output: "Sabil -> Semua menu\nSabil -> Kelola nilai",
    usage: "DTO API, model hasil query, dan pemetaan status ke label UI.",
    mistake: "Memakai record untuk objek yang harus diubah terus-menerus sehingga harus membuat salinan baru di setiap perubahan.",
    bestPractice: "Gunakan record untuk data immutable dan class biasa untuk entitas yang memiliki identitas serta siklus hidup panjang.",
    exercise: "Tambahkan role dosen pada switch expression dan uji aksesnya dengan record baru.",
    officialUrl: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record",
    officialLabel: "Microsoft Learn: Records",
    youtubeUrl: "https://www.youtube.com/results?search_query=C%23+records+pattern+matching+tutorial",
    youtubeChannel: "Nick Chapsas",
    relatedTopics: ["Sesi 2: Kontrol Alur & Method C#", "Sesi 3: OOP & Property C#", "Sesi 7: Exception Handling & Nullable C#"]
  }),
  buildDoc({
    id: "article:csharp-7",
    slug: "csharp-sesi-7-exception-nullable",
    title: "Sesi 7: Exception Handling & Nullable C#",
    excerpt: "Menangani input tidak valid dengan try/catch, exception filter, dan nullable reference types.",
    category: "C#",
    level: "Intermediate",
    tags: ["C#", "Exception", "Nullable", "Sesi 7"],
    date: "2026-12-21",
    readTime: "6 mnt",
    lang: "csharp",
    objectives: [
      "Melempar dan menangkap exception spesifik dengan pesan jelas.",
      "Memakai exception filter when untuk membatasi jenis error yang ditangani.",
      "Memahami anotasi nullable string? dan pemeriksaan null lebih awal."
    ],
    concept: "C# membedakan error yang bisa dipulihkan lewat exception dan kesalahan pemrograman lewat ArgumentException. Nullable reference types membantu compiler mendeteksi kemungkinan null sebelum runtime, sehingga pemeriksaan lebih awal mencegah NullReferenceException.",
    syntax: "if (string.IsNullOrWhiteSpace(raw)) throw new ArgumentException(\"Kosong\");",
    code: `using System;

class Program {
    static int ParsePort(string? raw) {
        if (string.IsNullOrWhiteSpace(raw)) {
            throw new ArgumentException("Port kosong");
        }
        if (!int.TryParse(raw, out int port) || port < 1 || port > 65535) {
            throw new FormatException("Port tidak valid");
        }
        return port;
    }

    static void Main() {
        string?[] inputs = { "8080", "0", null };
        foreach (var input in inputs) {
            try {
                Console.WriteLine(ParsePort(input));
            } catch (Exception ex) when (ex is ArgumentException or FormatException) {
                Console.WriteLine("Error: " + ex.Message);
            }
        }
    }
}`,
    explanation: "ParsePort memvalidasi input sebelum dipakai. Exception filter when memastikan hanya error validasi yang ditangkap sehingga bug lain tetap terlihat saat debugging.",
    output: "8080\nError: Port tidak valid\nError: Port kosong",
    usage: "Validasi konfigurasi, parsing payload API, dan pembacaan argumen CLI.",
    mistake: "Menangkap Exception umum lalu menelannya tanpa log sehingga akar masalah hilang.",
    bestPractice: "Tangkap exception paling spesifik yang bisa ditangani, biasakan TryParse untuk input pengguna, dan aktifkan nullable di project.",
    exercise: "Tambahkan fungsi ParseEmail yang melempar FormatException bila string tidak mengandung karakter @.",
    officialUrl: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/",
    officialLabel: "Microsoft Learn: Exceptions",
    youtubeUrl: "https://www.youtube.com/results?search_query=C%23+exception+handling+nullable+reference+types",
    youtubeChannel: "IAmTimCorey",
    relatedTopics: ["Sesi 5: Async & Await C#", "Sesi 6: Struct, Record & Pattern Matching C#", "Sesi 10: ASP.NET Core Minimal API & Testing"]
  }),
  buildDoc({
    id: "article:csharp-8",
    slug: "csharp-sesi-8-dictionary",
    title: "Sesi 8: Collections Generic & Dictionary C#",
    excerpt: "Menyimpan pasangan key-value dan mengolah frekuensi data memakai Dictionary serta LINQ.",
    category: "C#",
    level: "Intermediate",
    tags: ["C#", "Dictionary", "Collections", "Sesi 8"],
    date: "2026-12-22",
    readTime: "6 mnt",
    lang: "csharp",
    objectives: [
      "Menggunakan Dictionary<TKey, TValue> untuk lookup cepat.",
      "Mengakumulasi nilai dengan GetValueOrDefault dan indekser.",
      "Mengurutkan hasil agregasi menggunakan LINQ."
    ],
    concept: "Dictionary menyimpan pasangan key-value dengan akses rata-rata O(1). Pada Dictionary, mengakses key yang belum ada lewat indekser akan menambah entri default, sehingga pola GetValueOrDefault aman untuk akumulasi counter.",
    syntax: "visits[source] = visits.GetValueOrDefault(source) + 1;",
    code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main() {
        var visits = new Dictionary<string, int>();
        foreach (var source in new[] { "ssh", "web", "ssh", "ssh", "web" }) {
            visits[source] = visits.GetValueOrDefault(source) + 1;
        }
        foreach (var pair in visits.OrderByDescending(p => p.Value)) {
            Console.WriteLine($"{pair.Key}={pair.Value}");
        }
    }
}`,
    explanation: "Setiap kemunculan source menambah nilai counter di dictionary. Setelah semua data masuk, hasil diurutkan menurun berdasarkan jumlah kunjungan.",
    output: "ssh=3\nweb=2",
    usage: "Penghitung frekuensi log, cache konfigurasi, dan indeks data berdasarkan ID.",
    mistake: "Mengakses dictionary[key] untuk key yang belum ada lalu langsung memakai nilainya tanpa TryGetValue.",
    bestPractice: "Gunakan TryGetValue saat membaca key opsional dan GetValueOrDefault untuk counter numerik.",
    exercise: "Hitung frekuensi kata dari kalimat \"api web api cli web api\" memakai Dictionary lalu tampilkan terurut.",
    officialUrl: "https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.dictionary-2",
    officialLabel: "Microsoft Learn: Dictionary<TKey,TValue>",
    youtubeUrl: "https://www.youtube.com/results?search_query=C%23+Dictionary+collections+tutorial",
    youtubeChannel: "IAmTimCorey",
    relatedTopics: ["Sesi 4: Koleksi & LINQ C#", "Sesi 3: OOP & Property C#", "Sesi 9: Delegates, Events & Lambda C#"]
  }),
  buildDoc({
    id: "article:csharp-9",
    slug: "csharp-sesi-9-delegates",
    title: "Sesi 9: Delegates, Events & Lambda C#",
    excerpt: "Menyimpan function sebagai nilai memakai Func, Action, dan Predicate.",
    category: "C#",
    level: "Intermediate",
    tags: ["C#", "Delegate", "Lambda", "Sesi 9"],
    date: "2026-12-23",
    readTime: "6 mnt",
    lang: "csharp",
    objectives: [
      "Membedakan delegate bertipe Func, Action, dan Predicate.",
      "Menulis lambda expression sebagai implementasi delegate.",
      "Mengirim perilaku sebagai parameter method."
    ],
    concept: "Delegate adalah tipe yang merepresentasikan referensi method. Func<...> mengembalikan nilai, Action tidak mengembalikan nilai, dan Predicate<T> mengembalikan bool untuk pengujian kondisi.",
    syntax: "Func<int, int, int> tambah = (a, b) => a + b;\nAction<string> log = pesan => Console.WriteLine(pesan);",
    code: `using System;

class Program {
    static void Main() {
        Func<int, int, int> tambah = (a, b) => a + b;
        Action<string> log = pesan => Console.WriteLine($"[LOG] {pesan}");
        Predicate<int> genap = n => n % 2 == 0;

        log($"2 + 3 = {tambah(2, 3)}");
        Console.WriteLine($"6 genap? {genap(6)}");
    }
}`,
    explanation: "Lambda menggantikan method terpisah untuk operasi pendek. tambah mengembalikan int, log melakukan efek samping, dan genap mengembalikan bool.",
    output: "[LOG] 2 + 3 = 5\n6 genap? True",
    usage: "Callback, LINQ predicate, event handler, dan pipeline middleware.",
    mistake: "Mengambil lambda yang menangkap variabel loop mutable sehingga semua callback membaca nilai akhir yang sama.",
    bestPractice: "Gunakan lambda untuk operasi singkat dan buat method bernama bila logika mulai bercabang.",
    exercise: "Buat method Filter(List<int> data, Predicate<int> kondisi) yang mengembalikan list angka yang memenuhi kondisi.",
    officialUrl: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/delegates",
    officialLabel: "Microsoft Learn: Delegates",
    youtubeUrl: "https://www.youtube.com/results?search_query=C%23+delegates+events+lambda+tutorial",
    youtubeChannel: "IAmTimCorey",
    relatedTopics: ["Sesi 2: Kontrol Alur & Method C#", "Sesi 4: Koleksi & LINQ C#", "Sesi 8: Collections Generic & Dictionary C#"]
  }),
  buildDoc({
    id: "article:csharp-10",
    slug: "csharp-sesi-10-aspnet",
    title: "Sesi 10: ASP.NET Core Minimal API & Testing",
    excerpt: "Membuat endpoint JSON ringan, memisahkan logika, dan mengujinya sebelum deploy.",
    category: "C#",
    level: "Advanced",
    tags: ["C#", "ASP.NET Core", "API", "Sesi 10"],
    date: "2026-12-24",
    readTime: "7 mnt",
    lang: "csharp",
    objectives: [
      "Membuat endpoint HTTP minimal memakai WebApplication.",
      "Mengembalikan respons JSON dengan Results.Json atau Results.Ok.",
      "Menempatkan logika domain pada fungsi terpisah agar mudah diuji."
    ],
    concept: "ASP.NET Core Minimal API memangkas boilerplate controller untuk layanan kecil. Endpoint didefinisikan langsung pada WebApplication dengan routing dan dependency injection bawaan, sementara logika bisnis tetap sebaiknya dipisah agar dapat diuji tanpa server.",
    syntax: "var app = WebApplication.CreateBuilder(args).Build();\napp.MapGet(\"/health\", () => Results.Ok(new { status = \"ok\" }));",
    code: `using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/health", () => Results.Json(new Health("ok")));
app.MapGet("/docs/{slug}", (string slug) => Results.Ok(new { slug }));

app.Run();

record Health(string Status);`,
    explanation: "MapGet mendaftarkan route GET beserta handler lambda. Parameter route {slug} otomatis diikat ke argumen handler, lalu Results.Ok mengembalikan status 200 dengan body JSON.",
    output: "GET /health -> {\"status\":\"ok\"}\nGET /docs/rust -> {\"slug\":\"rust\"}",
    usage: "Backend REST ringan untuk aplikasi React, bot internal, dan layanan microservice.",
    mistake: "Menempatkan query database dan validasi kompleks langsung di lambda endpoint sehingga sulit diuji unit.",
    bestPractice: "Pisahkan logika ke service class yang di-inject, mitigasi mass-assignment dengan DTO, dan aktifkan HTTPS di produksi.",
    exercise: "Tambahkan endpoint GET /version yang mengembalikan objek JSON berisi nama aplikasi dan versi, lalu uji dengan curl.",
    officialUrl: "https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api",
    officialLabel: "Microsoft Learn: Minimal Web API",
    youtubeUrl: "https://www.youtube.com/results?search_query=ASP.NET+Core+Minimal+API+tutorial",
    youtubeChannel: "Nick Chapsas",
    relatedTopics: ["Sesi 5: Async & Await C#", "Sesi 7: Exception Handling & Nullable C#", "Sesi 3: OOP & Property C#"]
  })
];
