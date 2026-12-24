import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:flutter-11",
    slug: "flutter-go-router-navigasi-lanjutan",
    title: "Navigasi Lanjutan dengan go_router",
    excerpt: "Rute terpusat, parameter URL, deep link, dan redirect berbasis status login memakai go_router.",
    category: "Flutter",
    level: "Intermediate",
    tags: ["Flutter", "go_router", "Navigasi"],
    date: "2026-12-17",
    readTime: "7 mnt",
    lang: "dart",
    objectives: [
      "Mendefinisikan rute terpusat dengan GoRouter dan GoRoute.",
      "Mengirim parameter path serta query lewat URL.",
      "Menjaga rute dengan redirect berbasis status login."
    ],
    concept: "go_router memetakan URL ke halaman sehingga navigasi menjadi deklaratif dan konsisten di Android, iOS, web, serta deep link. Setiap GoRoute memiliki path dan builder, sedangkan redirect dapat menolak akses sebelum halaman dirender.",
    syntax: "final router = GoRouter(\n  routes: [\n    GoRoute(path: '/', builder: (context, state) => const HomePage()),\n  ],\n);",
    code: `import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

final router = GoRouter(
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => const HomePage(),
      routes: [
        GoRoute(
          path: 'detail/:id',
          builder: (context, state) => DetailPage(id: state.pathParameters['id']!),
        ),
      ],
    ),
  ],
);`,
    explanation: "GoRoute bersarang membuat path detail/:id dapat diakses lewat context.go('/detail/42'). state.pathParameters mengambil nilai id dari URL sehingga halaman detail tidak perlu konstruktor route manual.",
    output: "(Navigasi ke /detail/42 membuka DetailPage dengan id 42)",
    usage: "Aplikasi dengan banyak tab, halaman detail yang dapat dibagikan lewat tautan, dan alur login terproteksi.",
    mistake: "Menggabungkan Navigator.push manual dengan GoRouter untuk halaman yang sama sehingga stack dan URL tidak sinkron.",
    bestPractice: "Definisikan seluruh rute di satu tempat, gunakan context.go untuk perpindahan URL dan context.push saat perlu menumpuk halaman.",
    exercise: "Tambahkan redirect pada GoRouter yang mengarahkan ke /login bila state login bernilai false.",
    officialUrl: "https://pub.dev/packages/go_router",
    officialLabel: "go_router Package Documentation",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+go_router+navigation+tutorial",
    youtubeChannel: "Flutter",
    relatedTopics: ["Sesi 4: Navigasi & ListView.builder Flutter", "Clean Architecture & Dependency Injection", "Sesi 9: State Management Provider & Riverpod"]
  }),
  buildDoc({
    id: "article:flutter-12",
    slug: "flutter-penyimpanan-lokal-preferences-secure-storage",
    title: "Penyimpanan Lokal dengan shared_preferences & secure storage",
    excerpt: "Memilih key-value ringan untuk preferensi dan penyimpanan terenkripsi untuk token sensitif.",
    category: "Flutter",
    level: "Beginner",
    tags: ["Flutter", "SharedPreferences", "SecureStorage", "Penyimpanan"],
    date: "2026-12-18",
    readTime: "6 mnt",
    lang: "dart",
    objectives: [
      "Menyimpan preferensi ringan seperti tema dan bahasa dengan shared_preferences.",
      "Memilih flutter_secure_storage untuk token yang bersifat sensitif.",
      "Membaca kembali data tersimpan saat aplikasi dimulai."
    ],
    concept: "shared_preferences cocok untuk pasangan key-value kecil yang tidak rahasia karena tersimpan sebagai preferensi platform. Token login, refresh token, atau kunci enkripsi harus disimpan di flutter_secure_storage yang memanfaatkan Keychain iOS dan Keystore Android.",
    syntax: "final prefs = await SharedPreferences.getInstance();\nawait prefs.setString('token', 'nilai');",
    code: `import 'package:shared_preferences/shared_preferences.dart';

Future<void> simpanTema(bool gelap) async {
  final prefs = await SharedPreferences.getInstance();
  await prefs.setBool('tema_gelap', gelap);
}

Future<bool> bacaTema() async {
  final prefs = await SharedPreferences.getInstance();
  return prefs.getBool('tema_gelap') ?? false;
}`,
    explanation: "setBool menulis preferensi tema ke penyimpanan platform, sedangkan getBool mengembalikan null bila key belum pernah disimpan sehingga operator ?? memberi nilai awal false.",
    output: "true (tema gelap tersimpan dan dibaca kembali setelah aplikasi dibuka ulang)",
    usage: "Menyimpan pilihan tema, locale, status onboarding, dan token sesi pada aplikasi Flutter.",
    mistake: "Menyimpan token autentikasi di shared_preferences karena isinya dapat dibaca pada perangkat yang di-root atau di-jailbreak.",
    bestPractice: "Kelompokkan akses preferensi dalam satu service, simpan hanya data non-sensitif di shared_preferences, dan gunakan flutter_secure_storage untuk kredensial.",
    exercise: "Buat service Preferensi dengan method simpanBahasa dan bacaBahasa yang memakai key locale.",
    officialUrl: "https://docs.flutter.dev/cookbook/persistence/key-value",
    officialLabel: "Flutter Key-Value Persistence Cookbook",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+shared_preferences+flutter_secure_storage+tutorial",
    youtubeChannel: "Flutter",
    relatedTopics: ["Sesi 3: StatefulWidget & State Lokal Flutter", "Database Lokal dengan sqflite", "Clean Architecture & Dependency Injection"]
  }),
  buildDoc({
    id: "article:flutter-13",
    slug: "flutter-database-lokal-sqflite",
    title: "Database Lokal dengan sqflite",
    excerpt: "Skema SQLite, helper query, migrasi versi, dan akses data terstruktur memakai sqflite.",
    category: "Flutter",
    level: "Intermediate",
    tags: ["Flutter", "sqflite", "SQLite", "Database"],
    date: "2026-12-19",
    readTime: "7 mnt",
    lang: "dart",
    objectives: [
      "Membuka dan membuat versi database SQLite dengan openDatabase.",
      "Menjalankan operasi insert, query, update, dan delete lewat helper db.",
      "Menutup database dan mengelola migrasi skema."
    ],
    concept: "sqflite menyediakan akses SQLite langsung untuk data terstruktur seperti riwayat chat, catatan, atau antrean offline. Skema didefinisikan pada onCreate dan perubahan versi ditangani di onUpgrade agar data pengguna tetap aman.",
    syntax: "final db = await openDatabase(\n  path,\n  version: 1,\n  onCreate: (db, version) async {},\n);",
    code: `import 'package:sqflite/sqflite.dart';

Future<Database> bukaDb(String path) {
  return openDatabase(
    path,
    version: 1,
    onCreate: (db, version) async {
      await db.execute(
        'CREATE TABLE catatan(id INTEGER PRIMARY KEY, judul TEXT, selesai INTEGER)',
      );
    },
  );
}`,
    explanation: "openDatabase membuat file database jika belum ada lalu menjalankan onCreate sekali. Kolom selesai disimpan sebagai INTEGER karena SQLite tidak memiliki tipe boolean bawaan.",
    output: "(File database catatan.db dibuat dengan tabel catatan)",
    usage: "Aplikasi catatan, antrean sinkronisasi offline, riwayat chat, dan katalog produk yang perlu dicari cepat.",
    mistake: "Menjalankan query SQLite di main thread atau lupa menaikkan version saat menambah kolom baru.",
    bestPractice: "Bungkus akses tabel dalam DAO, gunakan argumen whereArgs untuk mencegah injeksi, dan siapkan migrasi onUpgrade sejak versi pertama.",
    exercise: "Tambahkan method insertCatatan dan getSemuaCatatan yang memakai db.insert dan db.query.",
    officialUrl: "https://pub.dev/packages/sqflite",
    officialLabel: "sqflite Package Documentation",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+sqflite+local+database+tutorial",
    youtubeChannel: "Flutter",
    relatedTopics: ["Penyimpanan Lokal dengan shared_preferences & secure storage", "Clean Architecture & Dependency Injection", "Sesi 9: State Management Provider & Riverpod"]
  }),
  buildDoc({
    id: "article:flutter-14",
    slug: "flutter-custompainter-menggambar-grafik",
    title: "CustomPainter & Menggambar Grafik",
    excerpt: "Menggambar garis dan grafik kustom di Canvas serta mengendalikan repaint lewat shouldRepaint.",
    category: "Flutter",
    level: "Intermediate",
    tags: ["Flutter", "CustomPainter", "Canvas", "Grafik"],
    date: "2026-12-20",
    readTime: "7 mnt",
    lang: "dart",
    objectives: [
      "Menggambar bentuk dan grafik kustom memakai Canvas dan Paint.",
      "Menentukan ukuran gambar lewat shouldRepaint agar efisien.",
      "Menampilkan hasil painter melalui CustomPaint."
    ],
    concept: "CustomPainter memberi akses langsung ke Canvas untuk menggambar garis, busur, teks, dan bentuk arbitrer. Flutter memanggil paint setiap kali perlu merender ulang, sehingga shouldRepaint harus mengembalikan true hanya saat data visual benar-benar berubah.",
    syntax: "CustomPaint(\n  size: const Size(200, 120),\n  painter: GrafikPainter(data),\n)",
    code: `class GrafikPainter extends CustomPainter {
  const GrafikPainter(this.nilai);
  final List<double> nilai;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = const Color(0xFF475569)
      ..strokeWidth = 2;
    final path = Path();
    for (var i = 0; i < nilai.length; i++) {
      final x = size.width * i / (nilai.length - 1);
      final y = size.height * (1 - nilai[i]);
      i == 0 ? path.moveTo(x, y) : path.lineTo(x, y);
    }
    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant GrafikPainter old) => old.nilai != nilai;
}`,
    explanation: "Paint dengan warna slate dipakai untuk menggambar Path dari titik data. shouldRepaint hanya bernilai true ketika daftar nilai berubah sehingga kanvas tidak digambar ulang pada setiap rebuild.",
    output: "(Garis tren tergambar mengikuti daftar nilai pada kanvas)",
    usage: "Grafik aktivitas, sparkline kecepatan, indikator melingkar, dan visualisasi data khusus tanpa library tambahan.",
    mistake: "Selalu mengembalikan true pada shouldRepaint atau menggambar objek berat di dalam loop tanpa memanfaatkan ulang Paint.",
    bestPractice: "Hitung ulang Path hanya saat data berubah, gunakan RepaintBoundary bila perlu, dan siapkan ukuran minimum untuk data kurang dari dua titik.",
    exercise: "Ubah GrafikPainter agar menggambar lingkaran penanda di setiap titik data dengan warna netral berbeda.",
    officialUrl: "https://api.flutter.dev/flutter/rendering/CustomPainter-class.html",
    officialLabel: "Flutter CustomPainter API",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+CustomPainter+Canvas+chart+tutorial",
    youtubeChannel: "Flutter",
    relatedTopics: ["Sesi 8: Animation & Hero Transition Flutter", "Optimasi Performa & Flutter DevTools", "Sesi 2: Layout Dasar Row & Column Flutter"]
  }),
  buildDoc({
    id: "article:flutter-15",
    slug: "flutter-accessibility-internationalization",
    title: "Accessibility & Internationalization",
    excerpt: "Label semantik, navigasi pembaca layar, lokalisasi ARB, dan pengujian ukuran teks besar.",
    category: "Flutter",
    level: "Beginner",
    tags: ["Flutter", "Accessibility", "Internationalization", "Lokalisasi"],
    date: "2026-12-21",
    readTime: "6 mnt",
    lang: "dart",
    objectives: [
      "Menambahkan label semantik pada tombol dan gambar.",
      "Menyediakan dukungan locale memakai flutter_localizations dan ARB.",
      "Menguji tampilan dengan ukuran teks besar dan pembaca layar."
    ],
    concept: "Accessibility memastikan aplikasi dapat digunakan pengguna dengan pembaca layar atau ukuran teks besar melalui Semantics dan tooltip. Internationalization memisahkan teks UI ke file terjemahan per locale lalu memilihnya lewat MaterialApp.locale dan supportedLocales.",
    syntax: "Semantics(\n  label: 'Simpan catatan',\n  button: true,\n  child: IconButton(onPressed: simpan, icon: const Icon(Icons.save)),\n)",
    code: `class TombolSimpan extends StatelessWidget {
  const TombolSimpan({super.key, required this.onTap});
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      label: 'Simpan catatan',
      button: true,
      child: IconButton(
        tooltip: 'Simpan',
        onPressed: onTap,
        icon: const Icon(Icons.save),
      ),
    );
  }
}`,
    explanation: "Semantics memberi label yang dibacakan TalkBack atau VoiceOver, tooltip membantu pengguna visual, dan IconButton yang memiliki onPressed otomatis dapat difokuskan.",
    output: "(Pembaca layar menyebut 'Simpan catatan, tombol' saat ikon difokuskan)",
    usage: "Aplikasi publik yang perlu ramah disabilitas, dukungan bahasa ganda, dan kepatuhan aksesibilitas toko aplikasi.",
    mistake: "Hanya mengandalkan ikon tanpa label atau mengunci ukuran font dalam satuan piksel tetap.",
    bestPractice: "Gunakan widget Material standar, beri label pada aksi ikon, uji dengan skala teks 200 persen, dan simpan semua teks di ARB.",
    exercise: "Buat file app_en.arb dan app_id.arb dengan key tombolSimpan lalu tampilkan lewat AppLocalizations.of(context).",
    officialUrl: "https://docs.flutter.dev/ui/accessibility-and-internationalization/accessibility",
    officialLabel: "Flutter Accessibility",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+accessibility+internationalization+l10n+tutorial",
    youtubeChannel: "Flutter",
    relatedTopics: ["Sesi 2: Layout Dasar Row & Column Flutter", "Sesi 7: Theme, MediaQuery & Responsive Flutter", "Sesi 10: Testing, Build & Release Flutter"]
  }),
  buildDoc({
    id: "article:flutter-16",
    slug: "flutter-optimasi-performa-devtools",
    title: "Optimasi Performa & Flutter DevTools",
    excerpt: "Membaca timeline frame, mengurangi rebuild, dan menggunakan lazy list serta isolate secara tepat.",
    category: "Flutter",
    level: "Advanced",
    tags: ["Flutter", "Performance", "DevTools", "Optimasi"],
    date: "2026-12-22",
    readTime: "8 mnt",
    lang: "dart",
    objectives: [
      "Mendiagnosis jank dan frame lambat memakai Flutter DevTools.",
      "Mengurangi rebuild yang tidak perlu dengan const dan widget terpisah.",
      "Menggunakan RepaintBoundary serta lazy list secara tepat."
    ],
    concept: "Frame Flutter harus selesai dalam sekitar 16ms untuk 60fps. DevTools Performance merekam timeline UI dan raster untuk menemukan widget mahal, sedangkan build yang terlalu sering dapat dikurangi dengan memecah widget dan memanfaatkan const.",
    syntax: "flutter run --profile\nflutter pub global run devtools",
    code: `class DaftarLagu extends StatelessWidget {
  const DaftarLagu({super.key, required this.lagu});
  final List<String> lagu;

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      itemCount: lagu.length,
      itemBuilder: (context, index) => ListTile(title: Text(lagu[index])),
    );
  }
}`,
    explanation: "ListView.builder hanya membangun baris yang terlihat di layar, dan constructor const mencegah rebuild saat parent statis. Untuk baris dengan gambar kompleks, bungkus item dengan RepaintBoundary setelah profiling menunjukkan raster terlalu sibuk.",
    output: "(DevTools mencatat frame UI di bawah 16ms saat daftar digulir)",
    usage: "Feed media sosial, katalog besar, animasi kompleks, dan aplikasi yang harus tetap mulus di perangkat kelas menengah.",
    mistake: "Menjalankan debug mode untuk mengukur performa atau membungkus daftar panjang dengan SingleChildScrollView sehingga semua item dibangun.",
    bestPractice: "Selalu ukur di mode profile atau release, optimasi berdasarkan data timeline, hindari pekerjaan berat di build, dan gunakan const semaksimal mungkin.",
    exercise: "Jalankan aplikasi dengan flutter run --profile, buka tab Performance, gulir daftar, dan catat frame terberat.",
    officialUrl: "https://docs.flutter.dev/tools/devtools/performance",
    officialLabel: "Flutter DevTools Performance",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+performance+DevTools+profiling+tutorial",
    youtubeChannel: "Flutter",
    relatedTopics: ["CustomPainter & Menggambar Grafik", "Isolate & Background Compute", "Sesi 10: Testing, Build & Release Flutter"]
  }),
  buildDoc({
    id: "article:flutter-17",
    slug: "flutter-isolate-background-compute",
    title: "Isolate & Background Compute",
    excerpt: "Memindahkan parsing dan komputasi berat ke isolate agar UI tetap responsif.",
    category: "Flutter",
    level: "Advanced",
    tags: ["Flutter", "Isolate", "Async", "Performa"],
    date: "2026-12-23",
    readTime: "7 mnt",
    lang: "dart",
    objectives: [
      "Memindahkan parsing JSON besar ke Isolate agar UI tetap responsif.",
      "Menggunakan Isolate.run untuk tugas CPU-bound singkat.",
      "Menghindari pengiriman objek yang tidak dapat disalin antar isolate."
    ],
    concept: "Dart menjalankan kode aplikasi pada satu isolate utama. Tugas berat seperti parsing atau kompresi dapat memblokir frame apabila berjalan di isolate utama, sehingga pekerjaan CPU-bound dipindahkan ke isolate lain dengan Isolate.run lalu hasilnya dikirim kembali.",
    syntax: "final hasil = await Isolate.run(() => hitungBerat(data));",
    code: `import 'dart:convert';
import 'dart:isolate';

int hitungTotal(String jsonMentah) {
  final data = jsonDecode(jsonMentah) as List<dynamic>;
  return data.fold<int>(0, (acc, item) => acc + (item as int));
}

Future<int> jumlahkanAsync(List<int> angka) {
  final teks = jsonEncode(angka);
  return Isolate.run(() => hitungTotal(teks));
}`,
    explanation: "Isolate.run menyalin string JSON ke isolate baru, menjalankan hitungTotal di sana, lalu mengembalikan total tanpa mengganggu isolate UI.",
    output: "150 (hasil penjumlahan [50, 100] yang dihitung di isolate terpisah)",
    usage: "Parsing respons API besar, enkripsi file, pemrosesan gambar, dan kompresi data sebelum diunggah.",
    mistake: "Mengirim BuildContext atau controller yang menyentuh UI ke dalam isolate.",
    bestPractice: "Kirim data sederhana, gunakan Isolate.run untuk satu kali kerja, dan Isolate.spawn bila perlu komunikasi berkelanjutan.",
    exercise: "Buat fungsi yang mengompresi daftar angka memakai Isolate.run dan bandingkan UI tetap mulus saat spinner berputar.",
    officialUrl: "https://docs.flutter.dev/perf/isolates",
    officialLabel: "Flutter Isolates",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+isolate+background+compute+tutorial",
    youtubeChannel: "Flutter",
    relatedTopics: ["Optimasi Performa & Flutter DevTools", "Platform Channel & Integrasi Native", "Sesi 5: HTTP & FutureBuilder Flutter"]
  }),
  buildDoc({
    id: "article:flutter-18",
    slug: "flutter-platform-channel-integrasi-native",
    title: "Platform Channel & Integrasi Native",
    excerpt: "Menghubungkan Dart dengan kode Kotlin atau Swift lewat MethodChannel dan menangani error platform.",
    category: "Flutter",
    level: "Advanced",
    tags: ["Flutter", "PlatformChannel", "Android", "iOS"],
    date: "2026-12-24",
    readTime: "8 mnt",
    lang: "dart",
    objectives: [
      "Mendefinisikan MethodChannel antara Dart dan kode native.",
      "Memanggil API khusus platform seperti baterai atau pengaturan.",
      "Menangani MissingPluginException serta tipe data yang dikirim."
    ],
    concept: "Platform channel menjembatani Dart dengan kode Kotlin atau Swift melalui pesan asinkron. MethodChannel paling umum untuk memanggil satu method native dan menerima hasil, sedangkan EventChannel cocok untuk aliran data berkelanjutan seperti sensor.",
    syntax: "const channel = MethodChannel('app.sigma/device');\nfinal versi = await channel.invokeMethod<String>('getVersion');",
    code: `import 'package:flutter/services.dart';

class InfoPerangkat {
  static const channel = MethodChannel('app.sigma/device');

  Future<String> ambilVersi() async {
    try {
      final versi = await channel.invokeMethod<String>('getVersion');
      return versi ?? 'tidak diketahui';
    } on PlatformException {
      return 'gagal membaca versi';
    }
  }
}`,
    explanation: "invokeMethod mengirim nama method getVersion ke handler native di sisi Kotlin atau Swift. PlatformException ditangkap bila handler melempar error, sehingga UI tetap memiliki nilai cadangan.",
    output: "Android 15 (versi dikembalikan handler Kotlin native)",
    usage: "Mengakses fitur perangkat yang belum tersedia di paket Flutter, integrasi SDK pembayaran, dan pemanggilan API Android atau iOS khusus.",
    mistake: "Melakukan panggilan channel di dalam build tanpa cache atau mengirim tipe yang tidak didukung codec standar.",
    bestPractice: "Gunakan StandardMethodCodec, bungkus channel dalam service, tangani MissingPluginException untuk platform yang belum diimplementasikan, dan uji di perangkat nyata.",
    exercise: "Tambahkan method getBatteryLevel pada sisi Kotlin dan panggil dari Dart dengan fallback -1 saat gagal.",
    officialUrl: "https://docs.flutter.dev/platform-integration/platform-channels",
    officialLabel: "Flutter Platform Channels",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+platform+channel+MethodChannel+native+tutorial",
    youtubeChannel: "Flutter",
    relatedTopics: ["Isolate & Background Compute", "CI/CD, Flavors & App Signing", "Sesi 5: HTTP & FutureBuilder Flutter"]
  }),
  buildDoc({
    id: "article:flutter-19",
    slug: "flutter-cicd-flavors-app-signing",
    title: "CI/CD, Flavors & App Signing",
    excerpt: "Pipeline otomatis untuk analyze, test, build release, konfigurasi flavor, dan pengelolaan keystore aman.",
    category: "Flutter",
    level: "Intermediate",
    tags: ["Flutter", "CI/CD", "Flavors", "Signing"],
    date: "2026-12-25",
    readTime: "7 mnt",
    lang: "dart",
    objectives: [
      "Memisahkan konfigurasi dev dan production memakai flavors.",
      "Menyimpan keystore serta kredensial di secret CI, bukan di repository.",
      "Mengotomatiskan analyze, test, dan build release di pipeline."
    ],
    concept: "Flavor memisahkan applicationId, nama aplikasi, dan konfigurasi environment untuk build dev maupun production. Pipeline CI menjalankan analyze dan test, lalu membangun artefak release yang ditandatangani dengan keystore aman di secret runner.",
    syntax: "flutter build apk --release --flavor prod -t lib/main_prod.dart\nflutter build appbundle --release --flavor prod",
    code: `name: flutter-ci

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with:
          channel: stable
      - run: flutter analyze
      - run: flutter test
      - run: flutter build apk --release --flavor prod -t lib/main_prod.dart`,
    explanation: "Workflow memeriksa kode, menjalankan analyze dan test, lalu membangun APK release flavor prod. Keystore disuntikkan dari secret GitHub Actions ke key.properties sebelum langkah build.",
    output: "(Pipeline sukses menghasilkan app-prod-release.apk yang sudah ditandatangani)",
    usage: "Tim yang merilis aplikasi Android dan iOS rutin, pengujian pull request otomatis, dan distribusi ke Play Store atau TestFlight.",
    mistake: "Meng-commit file key.properties atau upload keystore jks ke repository publik.",
    bestPractice: "Gunakan flutter build appbundle untuk Play Store, simpan keystore di secret terenkripsi, dan aktifkan cache Gradle pada CI.",
    exercise: "Tambahkan flavor staging pada build.gradle.kts dan job CI terpisah yang hanya berjalan saat pull request.",
    officialUrl: "https://docs.flutter.dev/deployment/flavors",
    officialLabel: "Flutter Flavors",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+CI+CD+flavors+app+signing+GitHub+Actions",
    youtubeChannel: "Flutter",
    relatedTopics: ["Sesi 10: Testing, Build & Release Flutter", "Platform Channel & Integrasi Native", "Clean Architecture & Dependency Injection"]
  }),
  buildDoc({
    id: "article:flutter-20",
    slug: "flutter-clean-architecture-dependency-injection",
    title: "Clean Architecture & Dependency Injection",
    excerpt: "Memisahkan domain, data, dan presentasi serta menyuntikkan dependensi lewat antarmuka repository.",
    category: "Flutter",
    level: "Intermediate",
    tags: ["Flutter", "CleanArchitecture", "DependencyInjection", "Repository"],
    date: "2026-12-26",
    readTime: "7 mnt",
    lang: "dart",
    objectives: [
      "Memisahkan layer presentation, domain, dan data.",
      "Mendefinisikan antarmuka repository agar mudah diuji.",
      "Menyuntikkan dependensi lewat constructor atau service locator ringan."
    ],
    concept: "Clean Architecture membagi kode menjadi domain murni, data yang mengakses API atau database, serta presentation yang menampilkan UI. Dependency injection mengarahkan implementasi konkret ke antarmuka sehingga test dapat memakai fake tanpa mengubah kode layar.",
    syntax: "abstract interface class CatatanRepository {\n  Future<List<String>> ambilSemua();\n}",
    code: `abstract interface class CatatanRepository {
  Future<List<String>> ambilSemua();
}

class CatatanMemoryRepository implements CatatanRepository {
  final List<String> _data = ['Belajar DI', 'Menulis test'];

  @override
  Future<List<String>> ambilSemua() async => List.unmodifiable(_data);
}

class AmbilCatatan {
  AmbilCatatan(this.repository);
  final CatatanRepository repository;

  Future<List<String>> call() => repository.ambilSemua();
}`,
    explanation: "AmbilCatatan bergantung pada abstraksi CatatanRepository, bukan implementasi konkret. Saat pengujian, repository palsu dapat disuntikkan lewat constructor tanpa database atau jaringan.",
    output: "['Belajar DI', 'Menulis test']",
    usage: "Aplikasi Flutter skala menengah hingga besar, fitur offline, dan kode yang perlu diuji cepat di pipeline CI.",
    mistake: "Membuat instance database atau HTTP client langsung di dalam widget sehingga sulit diganti saat test.",
    bestPractice: "Gunakan constructor injection sebagai default, daftarkan dependency di composition root, dan jangan bocorkan model data ke layer UI.",
    exercise: "Buat FakeCatatanRepository yang mengembalikan list kosong lalu tulis unit test untuk use case AmbilCatatan.",
    officialUrl: "https://docs.flutter.dev/app-architecture",
    officialLabel: "Flutter App Architecture",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+clean+architecture+dependency+injection+tutorial",
    youtubeChannel: "Code With Andrea",
    relatedTopics: ["Sesi 9: State Management Provider & Riverpod", "Database Lokal dengan sqflite", "Navigasi Lanjutan dengan go_router"]
  })
];
