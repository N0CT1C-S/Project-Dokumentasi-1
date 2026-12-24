import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:flutter-1",
    slug: "flutter-sesi-1-dasar",
    title: "Sesi 1: Dasar Dart & Struktur Widget",
    excerpt: "Konsep widget tree, MaterialApp, Scaffold, dan hot reload dalam pengembangan Flutter.",
    category: "Flutter",
    level: "Beginner",
    tags: ["Flutter", "Dart", "Widget", "Sesi 1"],
    date: "2026-12-15",
    readTime: "5 mnt",
    lang: "dart",
    objectives: [
      "Memahami konsep widget tree dan peran MaterialApp.",
      "Membuat kerangka layar dasar memakai Scaffold.",
      "Membedakan StatelessWidget dan kegunaan const constructor."
    ],
    concept: "Seluruh tampilan Flutter disusun dari komponen bernama widget. MaterialApp menyediakan navigasi, tema, dan arah teks, sedangkan Scaffold memberi kerangka layar dengan AppBar, body, dan floatingActionButton.",
    syntax: "flutter create nama_app\ncd nama_app\nflutter run",
    code: `import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      home: Scaffold(
        body: Center(child: Text('Halo Flutter')),
      ),
    );
  }
}`,
    explanation: "MyApp adalah StatelessWidget yang mengembalikan MaterialApp. Scaffold menyediakan struktur halaman dan Center memposisikan teks di tengah layar.",
    output: "(Layar menampilkan teks 'Halo Flutter' di tengah)",
    usage: "Aplikasi Android, iOS, web, dan desktop dari satu codebase Dart.",
    mistake: "Lupa membungkus widget dengan const saat nilainya statis sehingga rebuild lebih sering dari perlu.",
    bestPractice: "Gunakan const constructor pada widget immutable dan pecah UI menjadi widget kecil yang fokus.",
    exercise: "Tambahkan AppBar berjudul nama aplikasi dan tombol ElevatedButton yang menampilkan SnackBar saat ditekan.",
    officialUrl: "https://docs.flutter.dev/get-started/fundamentals",
    officialLabel: "Flutter Fundamentals",
    youtubeUrl: "https://www.youtube.com/watch?v=1ukSR1GRtMU",
    youtubeChannel: "Net Ninja",
    relatedTopics: ["Sesi 2: Layout Dasar Row & Column Flutter", "Sesi 3: StatefulWidget & State Lokal Flutter", "Sesi 10: Testing, Build & Release Flutter"]
  }),
  buildDoc({
    id: "article:flutter-2",
    slug: "flutter-sesi-2-layout",
    title: "Sesi 2: Layout Dasar (Row & Column) Flutter",
    excerpt: "Menyusun UI vertikal dan horizontal, alignment, serta memberi jarak dengan SizedBox.",
    category: "Flutter",
    level: "Beginner",
    tags: ["Flutter", "Layout", "Row", "Column", "Sesi 2"],
    date: "2026-12-16",
    readTime: "5 mnt",
    lang: "dart",
    objectives: [
      "Mengatur alignment dan distribusi anak pada Row serta Column.",
      "Memberi spasi antar widget memakai SizedBox atau padding.",
      "Mencegah overflow dengan Expanded dan flex."
    ],
    concept: "Column menyusun widget dari atas ke bawah, sedangkan Row menyusunnya dari kiri ke kanan. mainAxisAlignment mengatur distribusi pada sumbu utama, dan crossAxisAlignment mengatur perataan pada sumbu silang.",
    syntax: "Column(\n  mainAxisAlignment: MainAxisAlignment.center,\n  children: [Text('A'), Text('B')],\n)",
    code: `Column(
  mainAxisAlignment: MainAxisAlignment.center,
  children: [
    const Text('Baris 1'),
    const SizedBox(height: 12),
    Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: const [
        Icon(Icons.code),
        SizedBox(width: 8),
        Text('SigmaCode'),
      ],
    ),
  ],
)`,
    explanation: "SizedBox dengan height memberi jarak vertikal, sedangkan SizedBox dengan width memberi jarak horizontal antara ikon dan teks tanpa margin masing-masing anak.",
    output: "(Teks vertikal dan baris ikon + teks tersusun di tengah layar)",
    usage: "Header kartu, toolbar, form login, dan daftar item sederhana.",
    mistake: "RenderFlex overflow saat isi Row melebihi lebar layar karena tidak ada anak yang fleksibel.",
    bestPractice: "Bungkus anak yang panjang dengan Expanded atau Flexible dan gunakan gap berupa SizedBox secara konsisten.",
    exercise: "Buat kartu profil berisi Row foto, Column nama serta peran, dan tombol ikon di sisi kanan.",
    officialUrl: "https://docs.flutter.dev/ui/layout",
    officialLabel: "Flutter Layout Guide",
    youtubeUrl: "https://www.youtube.com/watch?v=1ukSR1GRtMU",
    youtubeChannel: "Net Ninja",
    relatedTopics: ["Sesi 1: Dasar Dart & Struktur Widget", "Sesi 7: Theme, MediaQuery & Responsive Flutter", "Sesi 3: StatefulWidget & State Lokal Flutter"]
  }),
  buildDoc({
    id: "article:flutter-3",
    slug: "flutter-sesi-3-state",
    title: "Sesi 3: StatefulWidget & State Lokal Flutter",
    excerpt: "Memperbarui tampilan secara dinamis dengan setState dan understanding siklus hidup State.",
    category: "Flutter",
    level: "Beginner",
    tags: ["Flutter", "StatefulWidget", "State", "Sesi 3"],
    date: "2026-12-17",
    readTime: "6 mnt",
    lang: "dart",
    objectives: [
      "Membedakan StatelessWidget dan StatefulWidget.",
      "Mengubah state lokal dengan setState secara benar.",
      "Memahami kapan widget perlu dipecah agar rebuild minimal."
    ],
    concept: "StatefulWidget memiliki objek State yang bertahan selama widget terpasang di tree. Memanggil setState memberi tahu framework bahwa data berubah sehingga method build dipanggil ulang untuk bagian tersebut.",
    syntax: "setState(() {\n  angka++;\n});",
    code: `class Counter extends StatefulWidget {
  const Counter({super.key});

  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int angka = 0;

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: () => setState(() => angka++),
      child: Text('Klik: $angka'),
    );
  }
}`,
    explanation: "Setiap tombol ditekan, callback setState menaikkan angka lalu Flutter menjadwalkan build ulang sehingga teks tombol menampilkan nilai terbaru.",
    output: "(Tombol menampilkan 'Klik: 0', lalu bertambah setiap ditekan)",
    usage: "Counter, toggle tema, state form, dan interaksi lokal satu layar.",
    mistake: "Mengubah variabel state langsung tanpa setState sehingga UI tidak ikut diperbarui.",
    bestPractice: "Panggil setState hanya di sekitar data yang berubah dan pisahkan widget statis dari widget dinamis.",
    exercise: "Tambahkan tombol reset yang mengembalikan angka ke 0 dan tampilkan nilai saat ini di AppBar.",
    officialUrl: "https://docs.flutter.dev/ui/interactivity",
    officialLabel: "Flutter Interactivity",
    youtubeUrl: "https://www.youtube.com/watch?v=1ukSR1GRtMU",
    youtubeChannel: "Net Ninja",
    relatedTopics: ["Sesi 1: Dasar Dart & Struktur Widget", "Sesi 4: Navigasi & ListView.builder Flutter", "Sesi 9: State Management Provider & Riverpod"]
  }),
  buildDoc({
    id: "article:flutter-4",
    slug: "flutter-sesi-4-navigasi",
    title: "Sesi 4: Navigasi & ListView.builder Flutter",
    excerpt: "Menampilkan daftar panjang efisien dan berpindah halaman sembari mengirim parameter.",
    category: "Flutter",
    level: "Intermediate",
    tags: ["Flutter", "Navigasi", "ListView", "Sesi 4"],
    date: "2026-12-18",
    readTime: "6 mnt",
    lang: "dart",
    objectives: [
      "Merender daftar panjang secara lazy memakai ListView.builder.",
      "Berpindah halaman dengan Navigator.push dan MaterialPageRoute.",
      "Mengirim data ke halaman tujuan lewat constructor."
    ],
    concept: "ListView.builder hanya membangun item yang terlihat di viewport sehingga hemat memori untuk daftar panjang. Navigator.push menumpuk route baru di atas halaman saat ini, dan tombol back akan mengembalikan ke route sebelumnya.",
    syntax: "Navigator.push(\n  context,\n  MaterialPageRoute(builder: (_) => DetailPage(index: index)),\n);",
    code: `import 'package:flutter/material.dart';

class DetailPage extends StatelessWidget {
  final int index;
  const DetailPage({super.key, required this.index});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Detail $index')),
      body: Center(child: Text('Membuka artikel nomor $index')),
    );
  }
}

class DocsPage extends StatelessWidget {
  const DocsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Dokumentasi')),
      body: ListView.builder(
        itemCount: 10,
        itemBuilder: (context, index) {
          return ListTile(
            title: Text('Artikel $index'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => DetailPage(index: index)),
            ),
          );
        },
      ),
    );
  }
}`,
    explanation: "Setiap ListTile memanggil Navigator.push dengan DetailPage yang menerima index. itemBuilder hanya dipanggil untuk baris yang mendekati layar.",
    output: "(Daftar 10 item; mengetuk item membuka halaman Detail dengan nomor sesuai)",
    usage: "Feed berita, katalog dokumentasi, playlist musik, dan daftar transaksi.",
    mistake: "Memakai Column berisi ratusan item di dalam SingleChildScrollView sehingga semua item dibangun sekaligus.",
    bestPractice: "Gunakan ListView.builder untuk data dinamis dan berikan key stabil pada item yang bisa berubah urutan.",
    exercise: "Kirim judul artikel sebagai parameter kedua ke DetailPage dan tampilkan di AppBar tujuan.",
    officialUrl: "https://docs.flutter.dev/cookbook/navigation/navigation-basics",
    officialLabel: "Flutter Navigation Cookbook",
    youtubeUrl: "https://www.youtube.com/watch?v=1ukSR1GRtMU",
    youtubeChannel: "Net Ninja",
    relatedTopics: ["Sesi 3: StatefulWidget & State Lokal Flutter", "Sesi 5: HTTP & FutureBuilder Flutter", "Sesi 8: Animation & Hero Transition Flutter"]
  }),
  buildDoc({
    id: "article:flutter-5",
    slug: "flutter-sesi-5-async",
    title: "Sesi 5: HTTP & FutureBuilder Flutter",
    excerpt: "Menangani state loading, error, dan data asinkron dari API memakai FutureBuilder.",
    category: "Flutter",
    level: "Intermediate",
    tags: ["Flutter", "API", "FutureBuilder", "Sesi 5"],
    date: "2026-12-19",
    readTime: "7 mnt",
    lang: "dart",
    objectives: [
      "Mendefinisikan fungsi async yang mengembalikan Future.",
      "Menampilkan loading, error, dan data sukses dengan FutureBuilder.",
      "Menyimpan Future di initState agar tidak request ulang setiap rebuild."
    ],
    concept: "FutureBuilder mendengarkan sebuah Future dan membangun UI sesuai connectionState serta data atau error yang tersedia. Future sebaiknya dibuat sekali di initState atau pemanggil, bukan langsung di dalam build, agar tidak terpicu ulang setiap rebuild.",
    syntax: "FutureBuilder<String>(\n  future: ambilData(),\n  builder: (context, snapshot) { ... },\n)",
    code: `import 'package:flutter/material.dart';

Future<String> ambilData() async {
  await Future.delayed(const Duration(milliseconds: 300));
  return '135 artikel siap';
}

class DataView extends StatelessWidget {
  const DataView({super.key, required this.future});
  final Future<String> future;

  @override
  Widget build(BuildContext context) {
    return FutureBuilder<String>(
      future: future,
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return const Center(child: CircularProgressIndicator());
        }
        if (snapshot.hasError) {
          return Text('Error: \${snapshot.error}');
        }
        return Text(snapshot.data ?? '');
      },
    );
  }
}`,
    explanation: "Selama Future belum selesai, builder menampilkan spinner. Setelah selesai, snapshot.data berisi teks hasil, atau snapshot.error bila terjadi kegagalan.",
    output: "(Spinner tampil sekitar 300ms lalu muncul teks '135 artikel siap')",
    usage: "Menampilkan data dari backend REST seperti Axum atau Go, profil pengguna, dan detail artikel.",
    mistake: "Memanggil fungsi API langsung di dalam build sehingga request terkirim ulang setiap parent rebuild.",
    bestPractice: "Simpan Future di State.initState atau kelola lewat ViewModel, dan berikan tombol coba lagi saat error.",
    exercise: "Bungkus DataView dalam StatefulWidget yang menyimpan Future di initState dan menyediakan tombol refresh.",
    officialUrl: "https://api.flutter.dev/flutter/widgets/FutureBuilder-class.html",
    officialLabel: "Flutter FutureBuilder",
    youtubeUrl: "https://www.youtube.com/watch?v=ek8ZTMwWvMI",
    youtubeChannel: "Flutter",
    relatedTopics: ["Sesi 4: Navigasi & ListView.builder Flutter", "Sesi 6: Form & Validasi Input Flutter", "Sesi 9: State Management Provider & Riverpod"]
  }),
  buildDoc({
    id: "article:flutter-6",
    slug: "flutter-sesi-6-form",
    title: "Sesi 6: Form & Validasi Input Flutter",
    excerpt: "Mengelola TextEditingController, validasi Form, dan menampilkan SnackBar respons.",
    category: "Flutter",
    level: "Intermediate",
    tags: ["Flutter", "Form", "Validasi", "Sesi 6"],
    date: "2026-12-20",
    readTime: "6 mnt",
    lang: "dart",
    objectives: [
      "Membuat Form dengan GlobalKey dan TextFormField.",
      "Menjalankan validator serta menampilkan pesan kesalahan input.",
      "Melepas TextEditingController di dispose untuk mencegah kebocoran memori."
    ],
    concept: "FormState yang diakses lewat GlobalKey dapat memvalidasi seluruh TextFormField sekaligus. Setiap validator mengembalikan null saat valid atau string pesan error saat tidak valid.",
    syntax: "final _formKey = GlobalKey<FormState>();\n_formKey.currentState?.validate();",
    code: `import 'package:flutter/material.dart';

class LoginForm extends StatefulWidget {
  const LoginForm({super.key});

  @override
  State<LoginForm> createState() => _LoginFormState();
}

class _LoginFormState extends State<LoginForm> {
  final _formKey = GlobalKey<FormState>();
  final _email = TextEditingController();

  @override
  void dispose() {
    _email.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Form(
      key: _formKey,
      child: Column(
        children: [
          TextFormField(
            controller: _email,
            decoration: const InputDecoration(labelText: 'Email'),
            validator: (value) =>
                value != null && value.contains('@') ? null : 'Email tidak valid',
          ),
          ElevatedButton(
            onPressed: () {
              if (_formKey.currentState!.validate()) {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Form valid')),
                );
              }
            },
            child: const Text('Simpan'),
          ),
        ],
      ),
    );
  }
}`,
    explanation: "Validasi hanya dijalankan saat tombol ditekan. Jika semua field lolos, SnackBar muncul; jika tidak, pesan error tampil di bawah TextFormField.",
    output: "(Menampilkan 'Email tidak valid' atau SnackBar 'Form valid' saat lolos)",
    usage: "Form login, pendaftaran, pencarian lanjutan, dan input konfigurasi.",
    mistake: "Lupa memanggil dispose pada TextEditingController atau memakai validasi form sebagai satu-satunya penjaga data di server.",
    bestPractice: "Validasi juga di backend, gunakan TextInputType sesuai field, dan pecah form panjang menjadi widget kecil.",
    exercise: "Tambahkan field kata sandi dengan obscureText dan validasi minimal 8 karakter.",
    officialUrl: "https://docs.flutter.dev/cookbook/forms/validation",
    officialLabel: "Flutter Form Validation",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+form+validation+TextFormField+tutorial",
    youtubeChannel: "Net Ninja",
    relatedTopics: ["Sesi 3: StatefulWidget & State Lokal Flutter", "Sesi 5: HTTP & FutureBuilder Flutter", "Sesi 7: Theme, MediaQuery & Responsive Flutter"]
  }),
  buildDoc({
    id: "article:flutter-7",
    slug: "flutter-sesi-7-theme-responsive",
    title: "Sesi 7: Theme, MediaQuery & Responsive Flutter",
    excerpt: "Menerapkan tema gelap/terang dan menyesuaikan jumlah kolom berdasarkan lebar layar.",
    category: "Flutter",
    level: "Intermediate",
    tags: ["Flutter", "Theme", "Responsive", "Sesi 7"],
    date: "2026-12-21",
    readTime: "6 mnt",
    lang: "dart",
    objectives: [
      "Mengatur tema aplikasi dengan ThemeData dan ColorScheme.fromSeed.",
      "Membaca ukuran layar secara aman memakai MediaQuery.sizeOf.",
      "Menyesuaikan layout GridView untuk ponsel, tablet, dan desktop."
    ],
    concept: "ThemeData menyimpan warna, tipografi, dan bentuk komponen di satu tempat sehingga UI konsisten. MediaQuery memberi informasi ukuran viewport, dan GridView.count dapat mengubah jumlah kolom mengikuti breakpoint sederhana.",
    syntax: "final lebar = MediaQuery.sizeOf(context).width;\nThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue));",
    code: `import 'package:flutter/material.dart';

class DashboardPage extends StatelessWidget {
  const DashboardPage({super.key});

  @override
  Widget build(BuildContext context) {
    final lebar = MediaQuery.sizeOf(context).width;
    final kolom = lebar >= 900 ? 3 : lebar >= 600 ? 2 : 1;
    return Scaffold(
      appBar: AppBar(title: const Text('Analytics')),
      body: GridView.count(
        crossAxisCount: kolom,
        padding: const EdgeInsets.all(16),
        children: const [
          Card(child: Center(child: Text('Kunjungan'))),
          Card(child: Center(child: Text('Pencarian'))),
          Card(child: Center(child: Text('Bookmark'))),
        ],
      ),
    );
  }
}`,
    explanation: "Lebar layar menentukan jumlah kolom grid: satu kolom di ponsel, dua di tablet, tiga di layar lebar. MediaQuery.sizeOf hanya rebuild widget saat ukuran layar benar-benar berubah.",
    output: "(Grid 1 kolom di ponsel, 2 di tablet, dan 3 di desktop)",
    usage: "Dashboard analytics, katalog kartu, dan halaman pengaturan yang perlu tampil rapi di berbagai perangkat.",
    mistake: "Mengunci ukuran piksel tanpa mempertimbangkan kepadatan layar atau membuat tinggi tetap yang terpotong di layar kecil.",
    bestPractice: "Definisikan breakpoint konsisten, gunakan MediaQuery.sizeOf daripada MediaQuery.of(context).size, dan sediakan themeMode untuk dark serta light.",
    exercise: "Tambahkan toggle tema yang mengganti themeMode antara light dan dark pada MaterialApp.",
    officialUrl: "https://docs.flutter.dev/ui/design/material",
    officialLabel: "Flutter Material Design",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+responsive+layout+MediaQuery+theme+tutorial",
    youtubeChannel: "Code With Andrea",
    relatedTopics: ["Sesi 2: Layout Dasar Row & Column Flutter", "Sesi 9: State Management Provider & Riverpod", "Sesi 10: Testing, Build & Release Flutter"]
  }),
  buildDoc({
    id: "article:flutter-8",
    slug: "flutter-sesi-8-animation-hero",
    title: "Sesi 8: Animation & Hero Transition Flutter",
    excerpt: "Membuat transisi antar halaman yang halus dengan widget Hero berbagi tag.",
    category: "Flutter",
    level: "Advanced",
    tags: ["Flutter", "Animation", "Hero", "Sesi 8"],
    date: "2026-12-22",
    readTime: "6 mnt",
    lang: "dart",
    objectives: [
      "Membuat animasi transisi sederhana dengan widget Hero.",
      "Memastikan tag Hero unik pada setiap pasangan halaman.",
      "Menghormati preferensi pengguna yang mematikan animasi."
    ],
    concept: "Hero mengoperasikan sebuah widget dari satu halaman ke halaman berikutnya ketika Navigator mendorong route baru, selama kedua halaman memakai tag yang sama. Untuk animasi properti lokal, Flutter menyediakan widget implicit animation seperti AnimatedContainer dan AnimatedOpacity.",
    syntax: "Hero(\n  tag: 'cover-rust',\n  child: Container(color: Colors.blueGrey),\n)",
    code: `import 'package:flutter/material.dart';

class CoverPage extends StatelessWidget {
  const CoverPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: GestureDetector(
          onTap: () => Navigator.push(
            context,
            MaterialPageRoute(builder: (_) => const DetailCover()),
          ),
          child: Hero(
            tag: 'cover-rust',
            child: Container(width: 120, height: 160, color: Colors.blueGrey),
          ),
        ),
      ),
    );
  }
}

class DetailCover extends StatelessWidget {
  const DetailCover({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(),
      body: Center(
        child: Hero(
          tag: 'cover-rust',
          child: Container(width: 240, height: 320, color: Colors.blueGrey),
        ),
      ),
    );
  }
}`,
    explanation: "Kedua halaman memakai tag cover-rust sehingga Flutter menganimasikan perubahan ukuran dan posisi kotak saat transisi route berlangsung.",
    output: "(Kotak membesar dan berpindah halus ke halaman detail)",
    usage: "Transisi gambar sampul artikel, foto produk ke detail, dan avatar ke halaman profil.",
    mistake: "Memakai tag Hero yang sama pada beberapa item dalam satu daftar sehingga Flutter melempar error duplicate tag.",
    bestPractice: "Gunakan tag unik berbasis ID item, jaga durasi animasi sekitar 200 sampai 300ms, dan hormati MediaQuery.disableAnimationsOf(context).",
    exercise: "Tambahkan GestureDetector pada uji ketuk kedua yang mengubah AnimatedContainer dari lebar 120 menjadi 200 dalam 250ms.",
    officialUrl: "https://docs.flutter.dev/ui/animations/hero-animations",
    officialLabel: "Flutter Hero Animations",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+Hero+animation+transition+tutorial",
    youtubeChannel: "Code With Andrea",
    relatedTopics: ["Sesi 4: Navigasi & ListView.builder Flutter", "Sesi 7: Theme, MediaQuery & Responsive Flutter", "Sesi 9: State Management Provider & Riverpod"]
  }),
  buildDoc({
    id: "article:flutter-9",
    slug: "flutter-sesi-9-state-management",
    title: "Sesi 9: State Management Provider & Riverpod",
    excerpt: "Memisahkan state dari widget memakai ChangeNotifierProvider dan context.watch.",
    category: "Flutter",
    level: "Advanced",
    tags: ["Flutter", "Provider", "State Management", "Sesi 9"],
    date: "2026-12-23",
    readTime: "7 mnt",
    lang: "dart",
    objectives: [
      "Memahami kapan state perlu diangkat dari widget lokal.",
      "Menggunakan ChangeNotifierProvider untuk berbagi state antar layar.",
      "Membedakan context.watch untuk rebuild dan context.read untuk aksi."
    ],
    concept: "Provider menyediakan objek ChangeNotifier ke subtree widget. Widget yang memanggil context.watch akan rebuild saat notifyListeners dipanggil, sedangkan context.read dipakai untuk memanggil method tanpa berlangganan perubahan.",
    syntax: "ChangeNotifierProvider(\n  create: (_) => CounterModel(),\n  child: MaterialApp(...),\n)",
    code: `import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

class CounterModel extends ChangeNotifier {
  int nilai = 0;

  void tambah() {
    nilai++;
    notifyListeners();
  }
}

void main() {
  runApp(
    ChangeNotifierProvider(
      create: (_) => CounterModel(),
      child: const MaterialApp(home: CounterPage()),
    ),
  );
}

class CounterPage extends StatelessWidget {
  const CounterPage({super.key});

  @override
  Widget build(BuildContext context) {
    final model = context.watch<CounterModel>();
    return Scaffold(
      body: Center(
        child: TextButton(
          onPressed: () => context.read<CounterModel>().tambah(),
          child: Text('Klik: \${model.nilai}'),
        ),
      ),
    );
  }
}`,
    explanation: "CounterModel menyimpan nilai dan memberi notifikasi saat berubah. CounterPage membaca model dengan watch untuk memperbarui teks, lalu memicu tambah melalui read saat tombol ditekan.",
    output: "(Tombol menampilkan 'Klik: 0' lalu bertambah setiap ditekan)",
    usage: "State tema, keranjang belanja, sesi login, dan data dashboard yang dipakai beberapa layar.",
    mistake: "Menyimpan semua state di provider global padahal cukup setState lokal, atau memanggil watch di handler sehingga terjadi rebuild tidak perlu.",
    bestPractice: "Gunakan Provider atau Riverpod sesuai kebutuhan tim, pecah notifier berdasarkan domain, dan uji logika model tanpa widget.",
    exercise: "Tambahkan method reset pada CounterModel dan tombol kedua di CounterPage untuk memanggilnya lewat context.read.",
    officialUrl: "https://pub.dev/packages/provider",
    officialLabel: "Provider Package Documentation",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+Provider+state+management+tutorial",
    youtubeChannel: "Code With Andrea",
    relatedTopics: ["Sesi 3: StatefulWidget & State Lokal Flutter", "Sesi 5: HTTP & FutureBuilder Flutter", "Sesi 10: Testing, Build & Release Flutter"]
  }),
  buildDoc({
    id: "article:flutter-10",
    slug: "flutter-sesi-10-testing-build",
    title: "Sesi 10: Testing, Build & Release Flutter",
    excerpt: "Menulis widget test, menjalankan flutter analyze, dan membangun APK release teroptimasi.",
    category: "Flutter",
    level: "Advanced",
    tags: ["Flutter", "Testing", "Build", "Release", "Sesi 10"],
    date: "2026-12-24",
    readTime: "7 mnt",
    lang: "dart",
    objectives: [
      "Menulis widget test untuk memastikan elemen UI tampil.",
      "Menjalankan flutter analyze dan flutter test sebelum rilis.",
      "Membangun APK release dengan split per ABI agar ukuran lebih kecil."
    ],
    concept: "Widget test menjalankan UI dalam lingkungan uji tanpa perangkat fisik memakai flutter_test. Sebelum rilis, analyze menangkap error statis, test memverifikasi perilaku, dan build release mengompilasi kode Dart AOT untuk performa terbaik.",
    syntax: "flutter analyze\nflutter test\nflutter build apk --release --split-per-abi",
    code: `import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('menampilkan teks sapaan', (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: Text('Halo Flutter'))),
    );
    expect(find.text('Halo Flutter'), findsOneWidget);
  });
}`,
    explanation: "pumpWidget membangun widget tree uji, lalu find.text mencari teks yang diharapkan. expect dengan findsOneWidget memastikan teks muncul tepat satu kali.",
    output: "(flutter test lulus: 1 widget ditemukan)",
    usage: "CI/CD sebelum rilis Android, validasi UI setelah refactor, dan pengecekan build iOS atau web.",
    mistake: "Langsung merilis build debug atau melewatkan flutter analyze sehingga bug dan warning menumpuk.",
    bestPractice: "Jalankan analyze dan test sebelum build release, gunakan split-per-abi untuk Android, serta simpan signing key di luar repository.",
    exercise: "Tambahkan widget test untuk tombol counter yang menekan tombol lalu memastikan teks berubah menjadi 'Klik: 1'.",
    officialUrl: "https://docs.flutter.dev/testing/overview",
    officialLabel: "Flutter Testing Overview",
    youtubeUrl: "https://www.youtube.com/results?search_query=Flutter+widget+test+release+build+apk",
    youtubeChannel: "Code With Andrea",
    relatedTopics: ["Sesi 1: Dasar Dart & Struktur Widget", "Sesi 9: State Management Provider & Riverpod", "Sesi 5: HTTP & FutureBuilder Flutter"]
  })
];
