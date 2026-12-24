import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:flutter-1",
    "slug": "flutter-sesi-1-dasar",
    "title": "Sesi 1: Dasar Dart & Struktur Widget",
    "excerpt": "Konsep widget tree, MaterialApp, dan Scaffold.",
    "category": "Flutter",
    "level": "Beginner",
    "tags": [
      "Flutter",
      "Dart",
      "Sesi 1"
    ],
    "date": "2026-12-24",
    "readTime": "5 mnt",
    "lang": "dart",
    "objectives": [
      "Memahami StatelessWidget.",
      "Membuat kerangka layar dengan Scaffold."
    ],
    "concept": "Seluruh tampilan Flutter disusun dari komponen bernama widget.",
    "syntax": "flutter run",
    "code": "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MyApp());\n\nclass MyApp extends StatelessWidget {\n  const MyApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const MaterialApp(\n      home: Scaffold(\n        body: Center(child: Text('Halo Flutter')),\n      ),\n    );\n  }\n}",
    "explanation": "Scaffold menyediakan struktur dasar halaman dan Center memposisikan teks di tengah.",
    "output": "(Layar menampilkan teks 'Halo Flutter' di tengah)",
    "usage": "Aplikasi Android, iOS, web, dan desktop dari satu codebase.",
    "mistake": "Lupa membungkus widget dengan const jika nilainya statis.",
    "bestPractice": "Gunakan const constructor untuk mengurangi rebuild tidak perlu.",
    "exercise": "Tambahkan AppBar dengan judul aplikasi kamu.",
    "officialUrl": "https://docs.flutter.dev/",
    "officialLabel": "Flutter Documentation",
    "youtubeUrl": "https://www.youtube.com/watch?v=1ukSR1GRtMU",
    "youtubeChannel": "Net Ninja",
    "relatedTopics": [
      "Sesi 2: Layout Row & Column Flutter"
    ]
  }),
  buildDoc({
    "id": "article:flutter-2",
    "slug": "flutter-sesi-2-layout",
    "title": "Sesi 2: Layout Dasar (Row & Column)",
    "excerpt": "Menyusun UI vertikal dan horizontal serta memberi jarak.",
    "category": "Flutter",
    "level": "Beginner",
    "tags": [
      "Flutter",
      "Layout",
      "Sesi 2"
    ],
    "date": "2026-12-24",
    "readTime": "5 mnt",
    "lang": "dart",
    "objectives": [
      "Mengatur alignment Row dan Column.",
      "Memberi spasi dengan SizedBox."
    ],
    "concept": "Column menyusun widget ke bawah, Row menyusun widget ke samping.",
    "syntax": "Column(children: [...])",
    "code": "Column(\n  mainAxisAlignment: MainAxisAlignment.center,\n  children: [\n    const Text('Baris 1'),\n    const SizedBox(height: 12),\n    Row(\n      mainAxisAlignment: MainAxisAlignment.center,\n      children: const [\n        Icon(Icons.code),\n        SizedBox(width: 8),\n        Text('SigmaCode'),\n      ],\n    ),\n  ],\n)",
    "explanation": "mainAxisAlignment mengatur perataan pada sumbu utama widget.",
    "output": "(Teks vertikal dan baris ikon + teks di tengah)",
    "usage": "Header kartu, toolbar, dan form login.",
    "mistake": "RenderFlex overflow karena isi Row melebihi lebar layar.",
    "bestPractice": "Bungkus anak yang fleksibel dengan Expanded.",
    "exercise": "Buat kartu profil berisi ikon, nama, dan deskripsi.",
    "officialUrl": "https://docs.flutter.dev/ui/layout",
    "officialLabel": "Flutter Layout Guide",
    "youtubeUrl": "https://www.youtube.com/watch?v=1ukSR1GRtMU",
    "youtubeChannel": "Net Ninja",
    "relatedTopics": [
      "Sesi 3: StatefulWidget & State Flutter"
    ]
  }),
  buildDoc({
    "id": "article:flutter-3",
    "slug": "flutter-sesi-3-state",
    "title": "Sesi 3: StatefulWidget & State Lokal",
    "excerpt": "Memperbarui UI secara dinamis dengan setState().",
    "category": "Flutter",
    "level": "Beginner",
    "tags": [
      "Flutter",
      "State",
      "Sesi 3"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "dart",
    "objectives": [
      "Membedakan Stateless dan StatefulWidget.",
      "Memakai setState dengan benar."
    ],
    "concept": "setState memberi tahu Flutter untuk memanggil build() ulang setelah data berubah.",
    "syntax": "setState(() => angka++);",
    "code": "class Counter extends StatefulWidget {\n  const Counter({super.key});\n  @override\n  State<Counter> createState() => _CounterState();\n}\n\nclass _CounterState extends State<Counter> {\n  int angka = 0;\n\n  @override\n  Widget build(BuildContext context) {\n    return ElevatedButton(\n      onPressed: () => setState(() => angka++),\n      child: Text('Klik: $angka'),\n    );\n  }\n}",
    "explanation": "Setiap tombol ditekan, angka bertambah dan teks tombol diperbarui otomatis.",
    "output": "(Tombol menampilkan jumlah klik)",
    "usage": "Toggle tema, counter, dan input form interaktif.",
    "mistake": "Mengubah variabel tanpa membungkusnya dalam setState.",
    "bestPractice": "Pecah widget agar hanya bagian yang berubah yang rebuild.",
    "exercise": "Tambahkan tombol reset untuk mengembalikan angka ke 0.",
    "officialUrl": "https://docs.flutter.dev/ui/interactivity",
    "officialLabel": "Flutter Interactivity",
    "youtubeUrl": "https://www.youtube.com/watch?v=1ukSR1GRtMU",
    "youtubeChannel": "Net Ninja",
    "relatedTopics": [
      "Sesi 4: Navigasi & ListView Flutter"
    ]
  }),
  buildDoc({
    "id": "article:flutter-4",
    "slug": "flutter-sesi-4-navigasi",
    "title": "Sesi 4: Navigasi & ListView.builder",
    "excerpt": "Menampilkan daftar panjang efisien dan berpindah halaman.",
    "category": "Flutter",
    "level": "Intermediate",
    "tags": [
      "Flutter",
      "Navigasi",
      "Sesi 4"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "dart",
    "objectives": [
      "Merender list lazy dengan ListView.builder.",
      "Berpindah route dengan Navigator.push."
    ],
    "concept": "ListView.builder hanya membuat widget yang sedang terlihat di layar.",
    "syntax": "Navigator.push(context, MaterialPageRoute(...))",
    "code": "ListView.builder(\n  itemCount: 10,\n  itemBuilder: (context, index) {\n    return ListTile(\n      title: Text('Item $index'),\n      onTap: () => Navigator.push(\n        context,\n        MaterialPageRoute(builder: (_) => const DetailPage()),\n      ),\n    );\n  },\n)",
    "explanation": "Setiap baris memicu navigasi ke halaman detail saat diketuk.",
    "output": "(Daftar 10 item yang bisa diklik)",
    "usage": "Feed berita, playlist musik, dan daftar katalog.",
    "mistake": "Memakai Column untuk ratusan item tanpa scroll.",
    "bestPractice": "Gunakan ListView.builder untuk data dinamis.",
    "exercise": "Kirim nilai index sebagai parameter ke DetailPage.",
    "officialUrl": "https://docs.flutter.dev/cookbook/navigation/navigation-basics",
    "officialLabel": "Flutter Navigation",
    "youtubeUrl": "https://www.youtube.com/watch?v=1ukSR1GRtMU",
    "youtubeChannel": "Net Ninja",
    "relatedTopics": [
      "Sesi 5: HTTP & FutureBuilder Flutter"
    ]
  }),
  buildDoc({
    "id": "article:flutter-5",
    "slug": "flutter-sesi-5-async",
    "title": "Sesi 5: HTTP & FutureBuilder",
    "excerpt": "Menangani state loading, error, dan data asinkron dari API.",
    "category": "Flutter",
    "level": "Intermediate",
    "tags": [
      "Flutter",
      "API",
      "Sesi 5"
    ],
    "date": "2026-12-24",
    "readTime": "7 mnt",
    "lang": "dart",
    "objectives": [
      "Menampilkan loading dan error state.",
      "Menghubungkan UI ke Future."
    ],
    "concept": "FutureBuilder otomatis memperbarui UI berdasarkan status selesai atau error dari Future.",
    "syntax": "FutureBuilder<T>(future: ..., builder: ...)",
    "code": "FutureBuilder<String>(\n  future: ambilData(),\n  builder: (context, snapshot) {\n    if (snapshot.connectionState == ConnectionState.waiting) {\n      return const CircularProgressIndicator();\n    }\n    if (snapshot.hasError) {\n      return Text('Error: ${snapshot.error}');\n    }\n    return Text(snapshot.data ?? '');\n  },\n)",
    "explanation": "Spinner tampil saat menunggu, lalu diganti pesan error atau hasil data.",
    "output": "(Loading -> hasil data atau pesan error)",
    "usage": "Fetch REST API dari backend seperti Rust Axum atau Go.",
    "mistake": "Memanggil API langsung di dalam build() tanpa disimpan di state.",
    "bestPractice": "Simpan instance Future di initState() agar tidak ter-request ulang.",
    "exercise": "Tampilkan data JSON list dari endpoint lokal.",
    "officialUrl": "https://api.flutter.dev/flutter/widgets/FutureBuilder-class.html",
    "officialLabel": "Flutter FutureBuilder",
    "youtubeUrl": "https://www.youtube.com/watch?v=ek8ZTMwWvMI",
    "youtubeChannel": "Flutter",
    "relatedTopics": [
      "Sesi 1: Dasar Dart & Struktur Widget"
    ]
  })
];
