import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:cpp-1",
    slug: "cpp-sesi-1-dasar",
    title: "Sesi 1: Dasar & Tipe Data C++",
    excerpt: "Struktur program C++, proses kompilasi g++, variabel, tipe data dasar, dan std::cout.",
    category: "C++",
    level: "Beginner",
    tags: ["C++", "Dasar", "Tipe Data", "Sesi 1"],
    date: "2026-12-15",
    readTime: "5 mnt",
    lang: "cpp",
    objectives: [
      "Memahami struktur dasar program C++ dengan fungsi main().",
      "Menggunakan tipe data int, double, bool, dan std::string.",
      "Mencetak output ke terminal memakai std::cout."
    ],
    concept: "C++ adalah bahasa terkompilasi yang menghasilkan kode mesin native berkinerja tinggi. Setiap program memiliki satu fungsi main() sebagai titik masuk eksekusi, dan header seperti <iostream> serta <string> wajib disertakan sebelum memakai fitur standarnya.",
    syntax: "g++ -std=c++20 main.cpp -o app && ./app",
    code: `#include <iostream>
#include <string>

int main() {
    std::string nama = "Sabil";
    int umur = 16;
    double ipk = 89.5;
    bool aktif = true;
    std::cout << nama << " - " << umur << " - " << ipk << " - " << aktif << "\\n";
    return 0;
}`,
    explanation: "std::cout adalah objek aliran output standar. Operator << mengirim setiap nilai ke aliran tersebut dan dibaca berurutan dari kiri ke kanan.",
    output: "Sabil - 16 - 89.5 - 1",
    usage: "Aplikasi CLI cepat, game engine, pemrograman sistem, dan komponen embedded berkinerja tinggi.",
    mistake: "Lupa titik koma di akhir statement, tidak menyertakan header <string>, atau menulis void main() alih-alih int main().",
    bestPractice: "Kompilasi dengan flag -Wall -Wextra dan std=c++20 agar peringatan serta bug konversi tipe langsung terdeteksi.",
    exercise: "Buat program yang menyimpan nama, umur, dan nilai rata-rata dalam tiga tipe data berbeda lalu cetak dalam satu baris.",
    officialUrl: "https://en.cppreference.com/w/cpp/language/main_function",
    officialLabel: "cppreference: main function",
    youtubeUrl: "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 2: Kontrol Alur & Fungsi C++", "Sesi 6: Array, String, dan Struct C++", "Sesi 10: File I/O dan Build C++"]
  }),
  buildDoc({
    id: "article:cpp-2",
    slug: "cpp-sesi-2-fungsi",
    title: "Sesi 2: Kontrol Alur & Fungsi C++",
    excerpt: "Percabangan if/else, perulangan for, dan fungsi dengan parameter serta nilai kembalian.",
    category: "C++",
    level: "Beginner",
    tags: ["C++", "Fungsi", "Kontrol Alur", "Sesi 2"],
    date: "2026-12-16",
    readTime: "6 mnt",
    lang: "cpp",
    objectives: [
      "Menulis percabangan dengan if, else if, dan else.",
      "Menggunakan perulangan for untuk memproses data berulang.",
      "Membuat fungsi bertipe dengan parameter dan nilai return."
    ],
    concept: "Fungsi membungkus logika yang dapat dipanggil berulang dengan nama yang jelas. Tipe kembalian wajib cocok dengan nilai yang dikembalikan, dan setiap jalur fungsi non-void harus mencapai statement return.",
    syntax: "tipe namaFungsi(parameter) {\n    return nilai;\n}",
    code: `#include <iostream>

int tambah(int a, int b) {
    return a + b;
}

int main() {
    for (int i = 1; i <= 4; i++) {
        if (i % 2 == 0) {
            std::cout << i << " + 10 = " << tambah(i, 10) << "\\n";
        }
    }
    return 0;
}`,
    explanation: "Loop menjalankan i dari 1 sampai 4. Kondisi i % 2 == 0 hanya meloloskan angka genap, lalu tambah(i, 10) mengembalikan hasil penjumlahan.",
    output: "2 + 10 = 12\n4 + 10 = 14",
    usage: "Validasi input, pemrosesan batch data, kalkulasi berulang, dan modularisasi logika aplikasi.",
    mistake: "Lupa statement return pada fungsi non-void atau menulis kondisi perbandingan dengan = alih-alih ==.",
    bestPractice: "Buat fungsi kecil dengan satu tanggung jawab dan beri parameter const reference untuk objek besar yang hanya dibaca.",
    exercise: "Buat fungsi bernama kali(a, b) lalu cetak tabel perkalian 3 sampai 5 memakai perulangan for.",
    officialUrl: "https://en.cppreference.com/w/cpp/language/functions",
    officialLabel: "cppreference: Functions",
    youtubeUrl: "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data C++", "Sesi 3: Pointer & Reference C++", "Sesi 9: Template & STL Algorithm C++"]
  }),
  buildDoc({
    id: "article:cpp-3",
    slug: "cpp-sesi-3-pointer",
    title: "Sesi 3: Pointer & Reference C++",
    excerpt: "Alamat memori, dereference pointer, dan pass-by-reference untuk mengubah nilai asli.",
    category: "C++",
    level: "Intermediate",
    tags: ["C++", "Pointer", "Reference", "Sesi 3"],
    date: "2026-12-17",
    readTime: "7 mnt",
    lang: "cpp",
    objectives: [
      "Membedakan pointer (*) yang menyimpan alamat dan reference (&) sebagai alias.",
      "Menggunakan dereference untuk membaca atau mengubah nilai di alamat memori.",
      "Menerapkan pass-by-reference agar fungsi dapat mengubah variabel pemanggil."
    ],
    concept: "Pointer adalah variabel yang menyimpan alamat memori objek lain, sedangkan reference adalah nama lain untuk objek yang sama. Mengirim parameter sebagai reference atau pointer menghindari salinan data besar sekaligus memungkinkan fungsi mengubah nilai aslinya.",
    syntax: "int* ptr = &x;\nint& ref = x;\n*ptr = 20;",
    code: `#include <iostream>

void gandakan(int& x) {
    x *= 2;
}

int main() {
    int angka = 5;
    int* ptr = &angka;
    gandakan(*ptr);
    std::cout << angka << "\\n";
    return 0;
}`,
    explanation: "ptr menyimpan alamat variabel angka. Dereference *ptr menghasilkan reference ke angka, lalu fungsi gandakan mengubah nilai asli menjadi 10.",
    output: "10",
    usage: "Menghindari copy struct besar, struktur data dinamis, dan antarmuka API C-style.",
    mistake: "Menggunakan pointer nullptr tanpa pemeriksaan atau mengembalikan alamat variabel lokal dari fungsi.",
    bestPractice: "Gunakan reference untuk parameter wajib yang tidak boleh null, dan smart pointer untuk kepemilikan memori heap.",
    exercise: "Buat fungsi tukar(int& a, int& b) lalu tukar nilai dua variabel dan cetak hasilnya sebelum dan sesudah.",
    officialUrl: "https://en.cppreference.com/w/cpp/language/pointer",
    officialLabel: "cppreference: Pointer declarations",
    youtubeUrl: "https://www.youtube.com/watch?v=DTxHyVn0ODg",
    youtubeChannel: "The Cherno",
    relatedTopics: ["Sesi 2: Kontrol Alur & Fungsi C++", "Sesi 4: OOP Class & Object C++", "Sesi 7: Destructor & RAII C++"]
  }),
  buildDoc({
    id: "article:cpp-4",
    slug: "cpp-sesi-4-oop",
    title: "Sesi 4: OOP (Class & Object) C++",
    excerpt: "Enkapsulasi data dengan class, modifier private/public, constructor, dan method const.",
    category: "C++",
    level: "Intermediate",
    tags: ["C++", "OOP", "Class", "Sesi 4"],
    date: "2026-12-18",
    readTime: "6 mnt",
    lang: "cpp",
    objectives: [
      "Membuat class dengan atribut privat dan method publik.",
      "Menginisialisasi atribut memakai member initializer list.",
      "Menggunakan method const untuk operasi baca yang tidak mengubah state."
    ],
    concept: "Enkapsulasi menjaga agar data internal objek hanya dapat diakses atau diubah lewat method yang terkontrol. Constructor menyiapkan state awal saat objek dibuat, dan initializer list menginisialisasi atribut langsung tanpa assignment tambahan.",
    syntax: `class Nama {
private:
    int nilai;
public:
    Nama(int n) : nilai(n) {}
};`,
    code: `#include <iostream>
#include <string>

class User {
private:
    std::string nama;
public:
    User(std::string n) : nama(std::move(n)) {}
    void sapa() const {
        std::cout << "Halo, " << nama << "\\n";
    }
};

int main() {
    User u("Sabil");
    u.sapa();
    return 0;
}`,
    explanation: "Constructor menerima string nama lalu memindahkannya ke atribut member. Method sapa() diberi const karena hanya membaca state objek.",
    output: "Halo, Sabil",
    usage: "Pemodelan entitas aplikasi, komponen game, dan abstraksi resource sistem.",
    mistake: "Membuat seluruh atribut public sehingga invariant objek bisa dirusak dari luar, atau lupa const pada method baca.",
    bestPractice: "Gunakan member initializer list, jadikan data private secara default, dan tandai method baca sebagai const.",
    exercise: "Tambahkan atribut role serta method gantiNama(const std::string& baru) pada class User lalu cetak hasilnya.",
    officialUrl: "https://en.cppreference.com/w/cpp/language/classes",
    officialLabel: "cppreference: Classes",
    youtubeUrl: "https://www.youtube.com/watch?v=2BP8NhxjrO0",
    youtubeChannel: "The Cherno",
    relatedTopics: ["Sesi 3: Pointer & Reference C++", "Sesi 7: Destructor & RAII C++", "Sesi 8: Inheritance & Virtual Function C++"]
  }),
  buildDoc({
    id: "article:cpp-5",
    slug: "cpp-sesi-5-stl",
    title: "Sesi 5: STL Vector & Smart Pointer",
    excerpt: "Koleksi dinamis std::vector dan manajemen memori otomatis std::unique_ptr.",
    category: "C++",
    level: "Intermediate",
    tags: ["C++", "STL", "Vector", "Sesi 5"],
    date: "2026-12-19",
    readTime: "7 mnt",
    lang: "cpp",
    objectives: [
      "Menggunakan std::vector untuk koleksi yang ukurannya berubah.",
      "Membuat memori heap aman dengan std::unique_ptr dan std::make_unique.",
      "Memahami kepemilikan tunggal dan pelepasan otomatis saat keluar scope."
    ],
    concept: "STL menyediakan container siap pakai seperti vector, map, dan array dinamis. Smart pointer unique_ptr memegang kepemilikan eksklusif atas objek heap dan otomatis memanggil destructor saat keluar scope sehingga delete manual jarang dibutuhkan.",
    syntax: `std::vector<int> data = {1, 2, 3};
auto ptr = std::make_unique<int>(99);`,
    code: `#include <iostream>
#include <memory>
#include <vector>

int main() {
    std::vector<int> data = {1, 2, 3};
    data.push_back(4);
    auto ptr = std::make_unique<int>(99);
    std::cout << data.size() << " - " << *ptr << "\\n";
    return 0;
}`,
    explanation: "push_back menambah elemen ke akhir vector. unique_ptr memiliki integer 99 di heap dan membebaskan memori secara otomatis ketika main() selesai.",
    output: "4 - 99",
    usage: "Menyimpan daftar dinamis, buffer aplikasi, dan resource yang siklus hidupnya terikat satu scope.",
    mistake: "Memakai new dan delete manual di kode aplikasi modern atau menyalin unique_ptr sehingga gagal kompilasi.",
    bestPractice: "Jadikan std::vector dan std::make_unique sebagai pilihan default, dan gunakan reserve() bila ukuran akhir sudah diketahui.",
    exercise: "Masukkan lima angka ke vector lalu hitung total dan rata-ratanya memakai perulangan range-based for.",
    officialUrl: "https://en.cppreference.com/w/cpp/container/vector",
    officialLabel: "cppreference: std::vector",
    youtubeUrl: "https://www.youtube.com/watch?v=UOB7-B2MfwA",
    youtubeChannel: "The Cherno",
    relatedTopics: ["Sesi 6: Array, String, dan Struct C++", "Sesi 7: Destructor & RAII C++", "Sesi 9: Template & STL Algorithm C++"]
  }),
  buildDoc({
    id: "article:cpp-6",
    slug: "cpp-sesi-6-struct-array",
    title: "Sesi 6: Array, String, dan Struct C++",
    excerpt: "Array statis, std::string, dan struct untuk mengelompokkan data terkait.",
    category: "C++",
    level: "Beginner",
    tags: ["C++", "Struct", "Array", "String", "Sesi 6"],
    date: "2026-12-20",
    readTime: "6 mnt",
    lang: "cpp",
    objectives: [
      "Mengakses elemen array menggunakan indeks dan range-based for.",
      "Mengolah teks dengan std::string seperti length dan concatenation.",
      "Mengelompokkan beberapa field menjadi satu tipe struct."
    ],
    concept: "Array menyimpan elemen bertipe sama dalam blok memori berurutan dengan ukuran tetap, sedangkan std::string mengelola buffer karakter secara dinamis. Struct mengelompokkan field berbeda menjadi satu tipe nilai yang mudah disalin dan dikirim ke fungsi.",
    syntax: `struct Buku { std::string judul; int halaman; };
Buku b{"Rust", 320};`,
    code: `#include <iostream>
#include <string>

struct Buku {
    std::string judul;
    int halaman;
};

int main() {
    int nilai[3] = {80, 90, 75};
    int total = 0;
    for (int n : nilai) {
        total += n;
    }
    Buku b{"Panduan Rust", 320};
    std::cout << b.judul << " (" << b.halaman << " hal) - rata " << total / 3 << "\\n";
    return 0;
}`,
    explanation: "Range-based for membaca setiap elemen nilai tanpa indeks manual. Aggregate initialization mengisi field struct Buku sesuai urutan deklarasinya.",
    output: "Panduan Rust (320 hal) - rata 81",
    usage: "Data record kecil, konfigurasi, hasil parsing, dan payload yang dikirim antar fungsi.",
    mistake: "Mengakses array di luar batas indeks atau memakai char array C-style tanpa mengelola null terminator.",
    bestPractice: "Gunakan std::array atau std::vector daripada array C mentah, dan std::string untuk teks dinamis.",
    exercise: "Buat struct Siswa berisi nama dan array tiga nilai, lalu hitung rata-rata dan cetak hasilnya.",
    officialUrl: "https://en.cppreference.com/w/cpp/language/struct",
    officialLabel: "cppreference: Struct declarations",
    youtubeUrl: "https://www.youtube.com/results?search_query=C%2B%2B+structs+arrays+std%3A%3Astring+tutorial",
    youtubeChannel: "The Cherno",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data C++", "Sesi 5: STL Vector & Smart Pointer", "Sesi 9: Template & STL Algorithm C++"]
  }),
  buildDoc({
    id: "article:cpp-7",
    slug: "cpp-sesi-7-raii",
    title: "Sesi 7: Destructor & RAII C++",
    excerpt: "Siklus hidup objek, destructor, dan pola RAII untuk melepas resource otomatis.",
    category: "C++",
    level: "Intermediate",
    tags: ["C++", "Destructor", "RAII", "Sesi 7"],
    date: "2026-12-21",
    readTime: "6 mnt",
    lang: "cpp",
    objectives: [
      "Memahami urutan pemanggilan constructor dan destructor.",
      "Menerapkan pola RAII agar resource selalu dilepas saat keluar scope.",
      "Membedakan objek stack otomatis dan objek heap dengan smart pointer."
    ],
    concept: "RAII (Resource Acquisition Is Initialization) mengikat siklus hidup resource seperti file, memory, atau mutex ke siklus hidup objek. Constructor memperoleh resource dan destructor melepaskannya, sehingga pelepasan tetap terjadi meskipun ada early return atau exception.",
    syntax: `class Guard {
public:
    Guard() { /* acquire */ }
    ~Guard() { /* release */ }
};`,
    code: `#include <iostream>
#include <string>

class FileHandle {
    std::string nama;
public:
    explicit FileHandle(std::string n) : nama(std::move(n)) {
        std::cout << "Buka " << nama << "\\n";
    }
    ~FileHandle() {
        std::cout << "Tutup " << nama << "\\n";
    }
};

void proses() {
    FileHandle f("config.txt");
}

int main() {
    proses();
    std::cout << "Selesai\\n";
    return 0;
}`,
    explanation: "Objek f dibuat di stack saat proses() dipanggil. Begitu proses() berakhir, destructor FileHandle otomatis berjalan dan mencetak pesan penutupan.",
    output: "Buka config.txt\nTutup config.txt\nSelesai",
    usage: "Wrapper file, koneksi database, lock mutex, dan manajemen buffer memory.",
    mistake: "Membuka resource manual dan lupa menutupnya saat terjadi return lebih awal atau lemparan exception.",
    bestPractice: "Bungkus setiap resource dalam objek RAII atau smart pointer dan hindari raw owning pointer.",
    exercise: "Buat class Timer sederhana yang mencetak pesan di constructor dan destructor, lalu panggil di dalam fungsi terpisah.",
    officialUrl: "https://en.cppreference.com/w/cpp/language/destructor",
    officialLabel: "cppreference: Destructors",
    youtubeUrl: "https://www.youtube.com/results?search_query=C%2B%2B+RAII+destructor+tutorial",
    youtubeChannel: "The Cherno",
    relatedTopics: ["Sesi 4: OOP Class & Object C++", "Sesi 5: STL Vector & Smart Pointer", "Sesi 10: File I/O dan Build C++"]
  }),
  buildDoc({
    id: "article:cpp-8",
    slug: "cpp-sesi-8-inheritance-virtual",
    title: "Sesi 8: Inheritance & Virtual Function C++",
    excerpt: "Pewarisan class dan polymorphism melalui virtual function serta override.",
    category: "C++",
    level: "Advanced",
    tags: ["C++", "Inheritance", "Polymorphism", "Sesi 8"],
    date: "2026-12-22",
    readTime: "7 mnt",
    lang: "cpp",
    objectives: [
      "Membuat class turunan yang mewarisi method class dasar.",
      "Menggunakan virtual dan override untuk dynamic dispatch.",
      "Memastikan destructor class dasar bersifat virtual."
    ],
    concept: "Virtual function memungkinkan pemanggilan method objek turunan melalui pointer atau reference ke class dasar. Tanpa virtual, compiler memilih method berdasarkan tipe statis pointer, sehingga polymorphism tidak terjadi.",
    syntax: `class Dasar {
public:
    virtual void info() const = 0;
    virtual ~Dasar() = default;
};`,
    code: `#include <iostream>
#include <memory>

class Hewan {
public:
    virtual void suara() const {
        std::cout << "Hewan bersuara\\n";
    }
    virtual ~Hewan() = default;
};

class Kucing : public Hewan {
public:
    void suara() const override {
        std::cout << "Meong\\n";
    }
};

int main() {
    std::unique_ptr<Hewan> h = std::make_unique<Kucing>();
    h->suara();
    return 0;
}`,
    explanation: "Karena suara() bersifat virtual, pemanggilan lewat pointer Hewan tetap diarahkan ke implementasi Kucing saat runtime.",
    output: "Meong",
    usage: "Hierarki tipe di game, plugin interface, dan abstraksi backend yang bisa diganti saat testing.",
    mistake: "Lupa kata kunci virtual pada class dasar atau destructor sehingga objek turunan tidak terhapus lengkap.",
    bestPractice: "Gunakan override untuk validasi compile-time dan destructor virtual pada class yang dirancang sebagai base.",
    exercise: "Tambahkan class Anjing turunan Hewan yang mencetak Guk, lalu panggil keduanya lewat vector<unique_ptr<Hewan>>.",
    officialUrl: "https://en.cppreference.com/w/cpp/language/virtual",
    officialLabel: "cppreference: virtual specifier",
    youtubeUrl: "https://www.youtube.com/results?search_query=C%2B%2B+inheritance+virtual+functions+tutorial",
    youtubeChannel: "The Cherno",
    relatedTopics: ["Sesi 4: OOP Class & Object C++", "Sesi 7: Destructor & RAII C++", "Sesi 9: Template & STL Algorithm C++"]
  }),
  buildDoc({
    id: "article:cpp-9",
    slug: "cpp-sesi-9-template-algorithm",
    title: "Sesi 9: Template & STL Algorithm C++",
    excerpt: "Fungsi generik dengan template dan algoritma siap pakai seperti sort serta find.",
    category: "C++",
    level: "Advanced",
    tags: ["C++", "Template", "STL", "Algorithm", "Sesi 9"],
    date: "2026-12-23",
    readTime: "7 mnt",
    lang: "cpp",
    objectives: [
      "Menulis fungsi template yang bekerja untuk beberapa tipe data.",
      "Menggunakan std::sort dengan comparator greater/less.",
      "Memilih algoritma STL daripada menulis loop manual."
    ],
    concept: "Template memungkinkan compiler menghasilkan versi fungsi atau class untuk tiap tipe konkret yang dipakai, sehingga kode generik tetap memiliki performa kode manual. Algoritma STL bekerja pada iterator dan dapat dipadukan dengan lambda.",
    syntax: `template <typename T>
T maks(T a, T b) { return a > b ? a : b; }`,
    code: `#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

template <typename T>
T maks(T a, T b) {
    return a > b ? a : b;
}

int main() {
    std::vector<int> data = {4, 9, 1, 7};
    std::sort(data.begin(), data.end(), std::greater<int>());
    std::cout << maks(3, 8) << " " << data[0] << "\\n";
    return 0;
}`,
    explanation: "std::greater<int>() membuat sort mengurutkan menurun sehingga data[0] bernilai 9. Fungsi maks diinstansiasi otomatis untuk tipe int.",
    output: "8 9",
    usage: "Container generik, algoritma pengurutan data laporan, dan utilitas library tanpa duplikasi kode.",
    mistake: "Menulis implementasi template di file .cpp terpisah tanpa mendefinisikannya di header sehingga linker gagal menemukan simbol.",
    bestPractice: "Definisikan template di header, gunakan const reference untuk parameter template besar, dan manfaatkan algorithm STL.",
    exercise: "Buat template total(const std::vector<T>& data) yang mengembalikan jumlah semua elemen lalu uji untuk int dan double.",
    officialUrl: "https://en.cppreference.com/w/cpp/language/templates",
    officialLabel: "cppreference: Templates",
    youtubeUrl: "https://www.youtube.com/results?search_query=C%2B%2B+templates+STL+algorithms+tutorial",
    youtubeChannel: "The Cherno",
    relatedTopics: ["Sesi 2: Kontrol Alur & Fungsi C++", "Sesi 5: STL Vector & Smart Pointer", "Sesi 8: Inheritance & Virtual Function C++"]
  }),
  buildDoc({
    id: "article:cpp-10",
    slug: "cpp-sesi-10-file-build",
    title: "Sesi 10: File I/O, Error Handling, dan Build C++",
    excerpt: "Membaca dan menulis file teks, memeriksa kegagalan stream, serta flag build produksi.",
    category: "C++",
    level: "Advanced",
    tags: ["C++", "File I/O", "Build", "Sesi 10"],
    date: "2026-12-24",
    readTime: "7 mnt",
    lang: "cpp",
    objectives: [
      "Menulis dan membaca file teks memakai std::ofstream dan std::ifstream.",
      "Memeriksa status stream untuk mendeteksi kegagalan I/O.",
      "Mengompilasi binary release dengan optimasi dan peringatan aktif."
    ],
    concept: "Stream file C++ membungkus file sebagai aliran data yang otomatis ditutup saat objek keluar scope. Selalu periksa status stream setelah membuka atau membaca file, karena kegagalan I/O tidak melempar exception secara default.",
    syntax: `std::ofstream out("catatan.txt");
if (!out) return 1;
std::ifstream in("catatan.txt");`,
    code: `#include <fstream>
#include <iostream>
#include <string>

int main() {
    std::ofstream out("catatan.txt");
    if (!out) {
        std::cerr << "Gagal membuka file\\n";
        return 1;
    }
    out << "build-release\\n";
    out.close();

    std::ifstream in("catatan.txt");
    std::string baris;
    if (std::getline(in, baris)) {
        std::cout << baris << "\\n";
    }
    return 0;
}`,
    explanation: "ofstream membuat atau menimpa file catatan.txt lalu menulis satu baris. ifstream membuka kembali file dan getline membaca isi baris pertama untuk dicetak.",
    output: "build-release",
    usage: "Penyimpanan konfigurasi, pembacaan data laporan, logging aplikasi desktop, dan tooling CLI.",
    mistake: "Tidak memeriksa apakah file berhasil dibuka sehingga program crash atau menghasilkan data kosong tanpa pesan jelas.",
    bestPractice: "Kompilasi release memakai g++ -O2 -Wall -Wextra -std=c++20 dan tangani kegagalan I/O lebih awal.",
    exercise: "Tulis program yang menerima nama file dari argumen, menyalin isinya ke file salinan, lalu menampilkan jumlah baris.",
    officialUrl: "https://en.cppreference.com/w/cpp/io/basic_fstream",
    officialLabel: "cppreference: File I/O streams",
    youtubeUrl: "https://www.youtube.com/results?search_query=C%2B%2B+file+IO+ifstream+ofstream+tutorial",
    youtubeChannel: "The Cherno",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data C++", "Sesi 7: Destructor & RAII C++", "Sesi 6: Array, String, dan Struct C++"]
  })
];
