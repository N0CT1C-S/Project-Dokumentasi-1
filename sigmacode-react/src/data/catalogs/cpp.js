import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:cpp-1",
    "slug": "cpp-sesi-1-dasar",
    "title": "Sesi 1: Dasar & Tipe Data C++",
    "excerpt": "Pengenalan C++, kompilasi, variabel, dan output standar.",
    "category": "C++",
    "level": "Beginner",
    "tags": [
      "C++",
      "Dasar",
      "Sesi 1"
    ],
    "date": "2026-12-24",
    "readTime": "5 mnt",
    "lang": "cpp",
    "objectives": [
      "Memahami struktur program C++.",
      "Menggunakan tipe data dasar dan std::cout."
    ],
    "concept": "C++ adalah bahasa terkompilasi berkinerja tinggi untuk sistem, game engine, dan aplikasi berat.",
    "syntax": "g++ main.cpp -o app && ./app",
    "code": "#include <iostream>\n#include <string>\n\nint main() {\n    int umur = 16;\n    std::string nama = \"Sabil\";\n    std::cout << nama << \" - \" << umur << \"\\n\";\n    return 0;\n}",
    "explanation": "main() adalah titik awal eksekusi, dan std::cout mencetak output ke terminal.",
    "output": "Sabil - 16",
    "usage": "CLI cepat, game engine, dan pemrograman sistem.",
    "mistake": "Lupa titik koma atau lupa include header <string>.",
    "bestPractice": "Aktifkan flag -Wall -Wextra saat compile.",
    "exercise": "Tampilkan nama, umur, dan nilai rata-rata kamu.",
    "officialUrl": "https://en.cppreference.com/",
    "officialLabel": "cppreference",
    "youtubeUrl": "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 2: Kontrol Alur & Fungsi C++"
    ]
  }),
  buildDoc({
    "id": "article:cpp-2",
    "slug": "cpp-sesi-2-fungsi",
    "title": "Sesi 2: Kontrol Alur & Fungsi C++",
    "excerpt": "Percabangan if/else, perulangan for, dan fungsi bertipe.",
    "category": "C++",
    "level": "Beginner",
    "tags": [
      "C++",
      "Fungsi",
      "Sesi 2"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "cpp",
    "objectives": [
      "Menulis if/else dan for loop.",
      "Membuat fungsi dengan return value."
    ],
    "concept": "Fungsi memisahkan logika agar kode mudah dibaca dan dipakai ulang.",
    "syntax": "tipe namaFungsi(parameter) { return nilai; }",
    "code": "#include <iostream>\n\nint tambah(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        if (i % 2 == 0) std::cout << tambah(i, 10) << \"\\n\";\n    }\n    return 0;\n}",
    "explanation": "Loop menjalankan i dari 1 sampai 3 dan memanggil tambah() saat i genap.",
    "output": "12",
    "usage": "Pemrosesan berulang dan modularisasi logika.",
    "mistake": "Lupa return statement pada fungsi non-void.",
    "bestPractice": "Buat fungsi kecil dengan satu tanggung jawab.",
    "exercise": "Buat fungsi untuk mengecek bilangan prima.",
    "officialUrl": "https://en.cppreference.com/w/cpp/language/functions",
    "officialLabel": "cppreference: Functions",
    "youtubeUrl": "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 3: Pointer & Reference C++"
    ]
  }),
  buildDoc({
    "id": "article:cpp-3",
    "slug": "cpp-sesi-3-pointer",
    "title": "Sesi 3: Pointer & Reference C++",
    "excerpt": "Alamat memori, dereference, dan pass-by-reference.",
    "category": "C++",
    "level": "Intermediate",
    "tags": [
      "C++",
      "Pointer",
      "Sesi 3"
    ],
    "date": "2026-12-24",
    "readTime": "7 mnt",
    "lang": "cpp",
    "objectives": [
      "Membedakan pointer (*) dan reference (&).",
      "Mengubah nilai via reference."
    ],
    "concept": "Pointer menyimpan alamat memori, reference adalah alias langsung ke variabel asli.",
    "syntax": "int* ptr = &x;\nint& ref = x;",
    "code": "#include <iostream>\n\nvoid gandakan(int& x) {\n    x *= 2;\n}\n\nint main() {\n    int angka = 5;\n    int* ptr = &angka;\n    gandakan(*ptr);\n    std::cout << angka << \"\\n\";\n    return 0;\n}",
    "explanation": "gandakan menerima reference sehingga nilai asli angka ikut berubah menjadi 10.",
    "output": "10",
    "usage": "Menghindari copy data besar di memori.",
    "mistake": "Dereference pointer nullptr.",
    "bestPractice": "Utamakan reference atau smart pointer daripada raw pointer.",
    "exercise": "Buat fungsi tukar(int& a, int& b) untuk menukar dua nilai.",
    "officialUrl": "https://en.cppreference.com/w/cpp/language/pointer",
    "officialLabel": "cppreference: Pointer",
    "youtubeUrl": "https://www.youtube.com/watch?v=DTxHyVn0ODg",
    "youtubeChannel": "The Cherno",
    "relatedTopics": [
      "Sesi 4: OOP C++"
    ]
  }),
  buildDoc({
    "id": "article:cpp-4",
    "slug": "cpp-sesi-4-oop",
    "title": "Sesi 4: OOP (Class & Object) C++",
    "excerpt": "Enkapsulasi data dengan class, private, public, dan constructor.",
    "category": "C++",
    "level": "Intermediate",
    "tags": [
      "C++",
      "OOP",
      "Sesi 4"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "cpp",
    "objectives": [
      "Membuat class dengan constructor.",
      "Menggunakan modifier private dan public."
    ],
    "concept": "Enkapsulasi menjaga agar data internal objek hanya diubah lewat method yang terkontrol.",
    "syntax": "class Nama { private: ... public: ... };",
    "code": "#include <iostream>\n#include <string>\n\nclass User {\nprivate:\n    std::string nama;\npublic:\n    User(std::string n) : nama(n) {}\n    void sapa() const {\n        std::cout << \"Halo, \" << nama << \"\\n\";\n    }\n};\n\nint main() {\n    User u(\"Sabil\");\n    u.sapa();\n    return 0;\n}",
    "explanation": "Constructor menginisialisasi atribut nama dengan initializer list.",
    "output": "Halo, Sabil",
    "usage": "Pemodelan entitas aplikasi atau objek game.",
    "mistake": "Lupa const pada method read-only.",
    "bestPractice": "Gunakan member initializer list pada constructor.",
    "exercise": "Tambahkan method gantiNama pada class User.",
    "officialUrl": "https://en.cppreference.com/w/cpp/language/classes",
    "officialLabel": "cppreference: Classes",
    "youtubeUrl": "https://www.youtube.com/watch?v=2BP8NhxjrO0",
    "youtubeChannel": "The Cherno",
    "relatedTopics": [
      "Sesi 5: STL & Smart Pointer C++"
    ]
  }),
  buildDoc({
    "id": "article:cpp-5",
    "slug": "cpp-sesi-5-stl",
    "title": "Sesi 5: STL Vector & Smart Pointer",
    "excerpt": "Koleksi dinamis std::vector dan manajemen memori std::unique_ptr.",
    "category": "C++",
    "level": "Intermediate",
    "tags": [
      "C++",
      "STL",
      "Sesi 5"
    ],
    "date": "2026-12-24",
    "readTime": "7 mnt",
    "lang": "cpp",
    "objectives": [
      "Menggunakan std::vector.",
      "Mengelola heap aman dengan std::unique_ptr."
    ],
    "concept": "STL modern dan smart pointer mencegah memory leak tanpa perlu delete manual.",
    "syntax": "std::vector<int> v;\nauto p = std::make_unique<int>(99);",
    "code": "#include <iostream>\n#include <memory>\n#include <vector>\n\nint main() {\n    std::vector<int> data = {1, 2, 3};\n    data.push_back(4);\n    auto ptr = std::make_unique<int>(99);\n    std::cout << data.size() << \" - \" << *ptr << \"\\n\";\n    return 0;\n}",
    "explanation": "unique_ptr otomatis membebaskan memori saat keluar dari scope main().",
    "output": "4 - 99",
    "usage": "Kode C++ modern yang aman dan bebas leak.",
    "mistake": "Memakai new/delete manual di kode aplikasi.",
    "bestPractice": "Gunakan std::vector dan std::make_unique sebagai default.",
    "exercise": "Simpan 5 angka di vector lalu hitung jumlah totalnya.",
    "officialUrl": "https://en.cppreference.com/w/cpp/memory/unique_ptr",
    "officialLabel": "cppreference: unique_ptr",
    "youtubeUrl": "https://www.youtube.com/watch?v=UOB7-B2MfwA",
    "youtubeChannel": "The Cherno",
    "relatedTopics": [
      "Sesi 1: Dasar & Tipe Data C++"
    ]
  })
];
