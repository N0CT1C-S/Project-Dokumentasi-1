import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:go-1",
    slug: "go-sesi-1-dasar",
    title: "Sesi 1: Dasar & Tipe Data Golang",
    excerpt: "Package main, inferensi tipe :=, variabel, dan output terformat fmt.Printf.",
    category: "Golang",
    level: "Beginner",
    tags: ["Golang", "Dasar", "Tipe Data", "Sesi 1"],
    date: "2026-12-15",
    readTime: "5 mnt",
    lang: "go",
    objectives: [
      "Menjalankan program Go pertama dengan go run.",
      "Menggunakan short declaration := dan tipe data dasar.",
      "Memformat output memakai fmt.Printf dan fmt.Println."
    ],
    concept: "Go dikompilasi menjadi satu binary statis yang cepat dan ringan sehingga cocok untuk backend cloud. Semua file dalam satu package berbagi namespace, dan fungsi main di package main adalah titik masuk eksekusi.",
    syntax: "go mod init contoh/app\ngo run main.go",
    code: `package main

import "fmt"

func main() {
    nama := "Sabil"
    umur := 16
    aktif := true
    fmt.Printf("%s - %d - %t\\n", nama, umur, aktif)
}`,
    explanation: "Operator := membuat variabel dengan tipe yang disimpulkan compiler dari nilai di kanan. fmt.Printf mencetak nilai sesuai verb %s untuk string, %d integer, dan %t boolean.",
    output: "Sabil - 16 - true",
    usage: "Microservice, API gateway, CLI DevOps, dan tooling jaringan.",
    mistake: "Membiarkan import atau variabel tidak terpakai karena Go memperlakukannya sebagai error kompilasi.",
    bestPractice: "Jalankan gofmt atau go fmt ./... agar format kode seragam dan biasakan modul dengan go.mod.",
    exercise: "Tampilkan nama host dan versi runtime memakai runtime.Version() lalu jalankan go run.",
    officialUrl: "https://go.dev/doc/",
    officialLabel: "Go Documentation",
    youtubeUrl: "https://www.youtube.com/watch?v=un6ZyFkqFKo",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 2: Control Flow & Fungsi Go", "Sesi 3: Slice, Map & Struct Go", "Sesi 10: HTTP Server, Testing & Build Go"]
  }),
  buildDoc({
    id: "article:go-2",
    slug: "go-sesi-2-fungsi",
    title: "Sesi 2: Control Flow & Fungsi Go",
    excerpt: "Multiple return values, error handling eksplisit, dan early return.",
    category: "Golang",
    level: "Beginner",
    tags: ["Golang", "Fungsi", "Error", "Sesi 2"],
    date: "2026-12-16",
    readTime: "5 mnt",
    lang: "go",
    objectives: [
      "Mengembalikan nilai dan error dari satu fungsi.",
      "Memeriksa error dengan pola if err != nil.",
      "Menulis percabangan dan loop dengan gaya idiomatik Go."
    ],
    concept: "Go tidak memakai try/catch; error dikembalikan sebagai nilai biasa bersama hasil. Pemanggil wajib memeriksa error sedini mungkin dengan early return agar alur sukses tetap lurus dan mudah dibaca.",
    syntax: "hasil, err := fungsi()\nif err != nil {\n    return err\n}",
    code: `package main

import (
    "errors"
    "fmt"
)

func bagi(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("tidak bisa dibagi nol")
    }
    return a / b, nil
}

func main() {
    hasil, err := bagi(10, 2)
    if err != nil {
        fmt.Println(err)
        return
    }
    fmt.Println(hasil)
}`,
    explanation: "Jika pembagi bernilai nol, fungsi mengembalikan error dan pemanggil langsung menanganinya sebelum memakai hasil. Nilai error nil menandakan operasi berhasil.",
    output: "5",
    usage: "Validasi input, parsing konfigurasi, dan lapisan repository di seluruh kode Go.",
    mistake: "Mengabaikan error dengan underscore (_) pada operasi penting seperti pembukaan file atau request jaringan.",
    bestPractice: "Tangani error lebih awal dengan early return dan bungkus error dengan konteks memakai fmt.Errorf serta %w.",
    exercise: "Panggil bagi(10, 0) lalu pastikan pesan error tercetak tanpa program crash.",
    officialUrl: "https://go.dev/blog/error-handling-and-go",
    officialLabel: "Go Blog: Error Handling",
    youtubeUrl: "https://www.youtube.com/watch?v=un6ZyFkqFKo",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data Golang", "Sesi 7: Error Wrapping, Panic & Recover Go", "Sesi 3: Slice, Map & Struct Go"]
  }),
  buildDoc({
    id: "article:go-3",
    slug: "go-sesi-3-struct",
    title: "Sesi 3: Slice, Map & Struct Go",
    excerpt: "Struktur data inti Go untuk menggantikan class dan array dinamis.",
    category: "Golang",
    level: "Intermediate",
    tags: ["Golang", "Struct", "Slice", "Map", "Sesi 3"],
    date: "2026-12-17",
    readTime: "6 mnt",
    lang: "go",
    objectives: [
      "Mendefinisikan struct dengan field bertipe jelas.",
      "Membuat dan mengisi slice of struct serta map.",
      "Mengakses field struct dan nilai map dengan aman."
    ],
    concept: "Struct mengelompokkan field data menjadi satu tipe, slice menyimpan koleksi dinamis di atas array, dan map menyimpan pasangan key-value. Ketiganya adalah fondasi pemodelan data di Go tanpa pewarisan class.",
    syntax: "type User struct { Nama string }\nusers := []User{{Nama: \"Sabil\"}}\nconfig := map[string]string{\"env\": \"prod\"}",
    code: `package main

import "fmt"

type User struct {
    Nama  string
    Aktif bool
}

func main() {
    users := []User{{Nama: "Sabil", Aktif: true}}
    config := map[string]string{"env": "prod"}
    fmt.Println(users[0].Nama, config["env"])
}`,
    explanation: "users adalah slice yang mengisi elemen pertamanya dengan struct User. config adalah map string ke string dengan key env bernilai prod.",
    output: "Sabil prod",
    usage: "Payload JSON API, konfigurasi aplikasi, dan model data repository.",
    mistake: "Menulis ke map nil yang belum diinisialisasi sehingga program panic saat runtime.",
    bestPractice: "Inisialisasi map dengan make() atau literal {} dan gunakan field bertipe eksplisit pada struct.",
    exercise: "Tambahkan field Role pada struct User lalu cetak seluruh user memakai loop for dan for range pada map config.",
    officialUrl: "https://go.dev/tour/moretypes/2",
    officialLabel: "A Tour of Go: Structs",
    youtubeUrl: "https://www.youtube.com/watch?v=un6ZyFkqFKo",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 1: Dasar & Tipe Data Golang", "Sesi 6: Slice & Map Lanjutan Go", "Sesi 4: Interface & Method Go"]
  }),
  buildDoc({
    id: "article:go-4",
    slug: "go-sesi-4-interface",
    title: "Sesi 4: Interface & Method Go",
    excerpt: "Method receiver dan implementasi interface secara implisit.",
    category: "Golang",
    level: "Intermediate",
    tags: ["Golang", "Interface", "Method", "Sesi 4"],
    date: "2026-12-18",
    readTime: "6 mnt",
    lang: "go",
    objectives: [
      "Membuat method dengan value receiver atau pointer receiver.",
      "Menerapkan interface tanpa keyword implements.",
      "Memahami manfaat interface kecil untuk testing dan decoupling."
    ],
    concept: "Tipe otomatis memenuhi interface jika memiliki semua method yang diminta interface tersebut. Go menganut prinsip interface kecil, sehingga komponen mudah diganti dengan mock saat pengujian.",
    syntax: "type Sapa interface { Halo() string }\nfunc (o Orang) Halo() string { return \"Halo\" }",
    code: `package main

import "fmt"

type Sapa interface {
    Halo() string
}

type Orang struct {
    Nama string
}

func (o Orang) Halo() string {
    return "Halo, " + o.Nama
}

func main() {
    var s Sapa = Orang{Nama: "Sabil"}
    fmt.Println(s.Halo())
}`,
    explanation: "Orang otomatis dianggap mengimplementasikan Sapa karena memiliki method Halo() string dengan signature yang sama.",
    output: "Halo, Sabil",
    usage: "Mocking saat testing, abstraksi penyimpanan data, dan plugin berbasis kontrak perilaku.",
    mistake: "Membuat interface besar dengan banyak method yang menyulitkan implementasi dan mock baru.",
    bestPractice: "Definisikan interface di sisi pemakai dan jaga tetap kecil, idealnya satu sampai tiga method.",
    exercise: "Buat struct Bot yang juga mengimplementasikan interface Sapa lalu panggil keduanya lewat slice []Sapa.",
    officialUrl: "https://go.dev/tour/methods/9",
    officialLabel: "A Tour of Go: Interfaces",
    youtubeUrl: "https://www.youtube.com/watch?v=un6ZyFkqFKo",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 3: Slice, Map & Struct Go", "Sesi 8: Generic & Type Constraint Go", "Sesi 10: HTTP Server, Testing & Build Go"]
  }),
  buildDoc({
    id: "article:go-5",
    slug: "go-sesi-5-goroutine",
    title: "Sesi 5: Goroutine & Channel Go",
    excerpt: "Concurrency ringan dengan keyword go dan komunikasi melalui channel.",
    category: "Golang",
    level: "Intermediate",
    tags: ["Golang", "Goroutine", "Channel", "Sesi 5"],
    date: "2026-12-19",
    readTime: "7 mnt",
    lang: "go",
    objectives: [
      "Menjalankan fungsi sebagai goroutine dengan keyword go.",
      "Mengirim dan menerima data melalui channel.",
      "Memahami deadlock akibat channel tanpa pengirim atau penerima."
    ],
    concept: "Goroutine adalah thread ringan yang dikelola runtime Go, sehingga ribuan goroutine dapat berjalan pada beberapa OS thread. Channel menyinkronkan pertukaran data antar goroutine sehingga komunikasi lebih aman daripada berbagi memori langsung.",
    syntax: "ch := make(chan string)\ngo fungsi(ch)\nhasil := <-ch",
    code: `package main

import "fmt"

func kerja(ch chan string) {
    ch <- "selesai"
}

func main() {
    ch := make(chan string)
    go kerja(ch)
    fmt.Println(<-ch)
}`,
    explanation: "main membuat channel unbuffered lalu menjalankan kerja di goroutine terpisah. Pengiriman ch <- menunggu sampai main melakukan penerimaan <-ch sehingga keduanya tersinkronisasi.",
    output: "selesai",
    usage: "Worker pool, HTTP server konkuren, scraping paralel, dan pipeline data.",
    mistake: "Deadlock karena mengirim ke channel unbuffered tanpa ada goroutine yang menerima, atau lupa menutup channel saat fan-out selesai.",
    bestPractice: "Gunakan sync.WaitGroup untuk menunggu banyak goroutine dan tutup channel hanya dari sisi pengirim.",
    exercise: "Jalankan tiga goroutine yang mengirim pesan berbeda ke satu channel lalu kumpulkan semua hasilnya di main.",
    officialUrl: "https://go.dev/tour/concurrency/1",
    officialLabel: "A Tour of Go: Concurrency",
    youtubeUrl: "https://www.youtube.com/watch?v=LvgVSSpwND8",
    youtubeChannel: "Jake Wright",
    relatedTopics: ["Sesi 9: Context, Select & Timeout Go", "Sesi 10: HTTP Server, Testing & Build Go", "Sesi 2: Control Flow & Fungsi Go"]
  }),
  buildDoc({
    id: "article:go-6",
    slug: "go-sesi-6-slice-map",
    title: "Sesi 6: Slice & Map Lanjutan Go",
    excerpt: "Append, copy, sorting, kapasitas slice, dan iterasi map secara aman.",
    category: "Golang",
    level: "Intermediate",
    tags: ["Golang", "Slice", "Map", "Sesi 6"],
    date: "2026-12-20",
    readTime: "6 mnt",
    lang: "go",
    objectives: [
      "Memahami pengaruh append terhadap panjang dan kapasitas slice.",
      "Mengurutkan slice memakai package sort.",
      "Mengiterasi map dan mengakumulasi nilai dengan aman."
    ],
    concept: "Slice adalah deskriptor yang menunjuk ke array di belakangnya, berisi pointer, panjang, dan kapasitas. append dapat memodifikasi array yang sama bila kapasitas masih cukup, sehingga memahami kapasitas penting untuk menghindari aliasing yang tidak disengaja.",
    syntax: "nums = append(nums, 7)\nsort.Ints(nums)\nfor key, value := range config {}",
    code: `package main

import (
    "fmt"
    "sort"
)

func main() {
    nums := []int{5, 2, 9, 1}
    nums = append(nums, 7)
    sort.Ints(nums)
    total := 0
    for _, n := range nums {
        total += n
    }
    counts := map[string]int{"docs": 3}
    counts["docs"]++
    fmt.Println(nums, total, counts["docs"])
}`,
    explanation: "append menambah 7 di akhir slice lalu sort.Ints mengurutkannya menaik. Loop for range menjumlahkan semua elemen, dan indekser map menaikkan nilai key docs.",
    output: "[1 2 5 7 9] 24 4",
    usage: "Agregasi data laporan, antrean pekerjaan, dan pencarian cepat berbasis map.",
    mistake: "Menyimpan hasil append tanpa menugaskan kembali ke variabelnya sehingga elemen baru hilang.",
    bestPractice: "Gunakan make([]T, 0, kapasitas) bila kapasitas awal diketahui dan salin slice dengan append([]T(nil), src...) bila perlu terisolasi.",
    exercise: "Hitung frekuensi kata dari slice kalimat memakai map[string]int lalu tampilkan kata dengan frekuensi tertinggi.",
    officialUrl: "https://go.dev/tour/slices/1",
    officialLabel: "A Tour of Go: Slices",
    youtubeUrl: "https://www.youtube.com/results?search_query=Go+slice+capacity+map+sort+tutorial",
    youtubeChannel: "Jake Wright",
    relatedTopics: ["Sesi 3: Slice, Map & Struct Go", "Sesi 2: Control Flow & Fungsi Go", "Sesi 8: Generic & Type Constraint Go"]
  }),
  buildDoc({
    id: "article:go-7",
    slug: "go-sesi-7-error-wrapping",
    title: "Sesi 7: Error Wrapping, Panic & Recover Go",
    excerpt: "Membungkus error dengan sentinel, errors.Is, defer recover, dan batas penggunaan panic.",
    category: "Golang",
    level: "Intermediate",
    tags: ["Golang", "Error", "Panic", "Sesi 7"],
    date: "2026-12-21",
    readTime: "6 mnt",
    lang: "go",
    objectives: [
      "Membungkus error dengan konteks memakai fmt.Errorf dan %w.",
      "Memeriksa kategori error memakai errors.Is.",
      "Memahami kapan recover dipakai dan kapan panic harus dihindari."
    ],
    concept: "Error wrapping menambahkan konteks lokasi kegagalan tanpa menghilangkan error asli. errors.Is memeriksa rantai error untuk mencocokkan sentinel seperti ErrNotFound, sedangkan panic hanya untuk kondisi pemrograman yang benar-benar rusak.",
    syntax: "err := fmt.Errorf(\"cari id %d: %w\", id, ErrNotFound)\nif errors.Is(err, ErrNotFound) {}",
    code: `package main

import (
    "errors"
    "fmt"
)

var ErrNotFound = errors.New("data tidak ditemukan")

func cari(id int) (string, error) {
    if id != 1 {
        return "", fmt.Errorf("cari id %d: %w", id, ErrNotFound)
    }
    return "Rust", nil
}

func main() {
    _, err := cari(2)
    fmt.Println(err)
    if errors.Is(err, ErrNotFound) {
        fmt.Println("kategori: not found")
    }
}`,
    explanation: "fmt.Errorf membungkus ErrNotFound dengan konteks id yang dicari. errors.Is tetap mengenali akar error ErrNotFound meskipun pesannya sudah ditambah konteks.",
    output: "cari id 2: data tidak ditemukan\nkategori: not found",
    usage: "Lapisan API dan repository yang perlu membedakan not found, conflict, dan kegagalan internal.",
    mistake: "Menggunakan panic untuk error input pengguna atau membandingkan error hasil wrapping dengan operator ==.",
    bestPractice: "Kembalikan error untuk kegagalan yang bisa dipulihkan, gunakan errors.Is dan errors.As untuk inspeksi, dan recover hanya di boundary seperti middleware.",
    exercise: "Tambahkan sentinel ErrInvalid dan buat validasi port yang membungkus sentinel tersebut saat nilai di luar 1 sampai 65535.",
    officialUrl: "https://go.dev/blog/go1.13-errors",
    officialLabel: "Go Blog: Working with Errors",
    youtubeUrl: "https://www.youtube.com/results?search_query=Golang+error+wrapping+errors.Is+recover+tutorial",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 2: Control Flow & Fungsi Go", "Sesi 4: Interface & Method Go", "Sesi 10: HTTP Server, Testing & Build Go"]
  }),
  buildDoc({
    id: "article:go-8",
    slug: "go-sesi-8-generics",
    title: "Sesi 8: Generic & Type Constraint Go",
    excerpt: "Menulis fungsi generik dengan type parameter dan constraint union untuk tipe berbeda.",
    category: "Golang",
    level: "Intermediate",
    tags: ["Golang", "Generics", "Type Constraint", "Sesi 8"],
    date: "2026-12-22",
    readTime: "6 mnt",
    lang: "go",
    objectives: [
      "Mendefinisikan type parameter pada fungsi Go.",
      "Membuat constraint union untuk tipe yang mendukung operator perbandingan.",
      "Menghindari penggunaan generic ketika interface biasa lebih sederhana."
    ],
    concept: "Sejak Go 1.18, fungsi dan tipe dapat memiliki type parameter yang dibatasi constraint. Constraint union seperti int | float64 | string memberi tahu compiler operator apa yang valid untuk tipe parameter tersebut.",
    syntax: "func Maks[T int | float64 | string](a, b T) T {}",
    code: `package main

import "fmt"

func Maks[T int | float64 | string](a, b T) T {
    if a > b {
        return a
    }
    return b
}

func main() {
    fmt.Println(Maks(3, 8))
    fmt.Println(Maks("axum", "gin"))
}`,
    explanation: "Maks dipanggil dengan tipe int dan string tanpa menulis ulang fungsi. Compiler membuat instansiasi khusus untuk setiap tipe konkret yang dipakai.",
    output: "8\ngin",
    usage: "Struktur data generik, helper min/max, dan utilitas koleksi yang dipakai berulang.",
    mistake: "Memaksakan generic pada kode yang hanya punya satu tipe konkret sehingga menambah kompleksitas tanpa manfaat.",
    bestPractice: "Gunakan generic hanya saat ada dua tipe atau lebih dengan algoritma identik, dan pilih constraint paling sempit yang dibutuhkan.",
    exercise: "Buat fungsi generik Filter[T any](data []T, uji func(T) bool) []T lalu saring slice angka genap.",
    officialUrl: "https://go.dev/tour/generics/1",
    officialLabel: "A Tour of Go: Generics",
    youtubeUrl: "https://www.youtube.com/results?search_query=Golang+generics+constraints+tutorial",
    youtubeChannel: "Jake Wright",
    relatedTopics: ["Sesi 4: Interface & Method Go", "Sesi 6: Slice & Map Lanjutan Go", "Sesi 7: Error Wrapping, Panic & Recover Go"]
  }),
  buildDoc({
    id: "article:go-9",
    slug: "go-sesi-9-context-select",
    title: "Sesi 9: Context, Select & Timeout Go",
    excerpt: "Membatalkan pekerjaan dengan Context dan memilih channel siap memakai select.",
    category: "Golang",
    level: "Advanced",
    tags: ["Golang", "Context", "Select", "Concurrency", "Sesi 9"],
    date: "2026-12-23",
    readTime: "7 mnt",
    lang: "go",
    objectives: [
      "Membatalkan operasi turunan memakai context.WithTimeout dan cancel.",
      "Menggunakan select untuk menunggu beberapa channel.",
      "Mencegah goroutine bocor saat request client dibatalkan."
    ],
    concept: "Context membawa batas waktu, nilai, dan sinyal pembatalan melewati batas fungsi dan goroutine. select memilih channel yang siap lebih dulu sehingga timeout atau pembatalan dapat menghentikan pekerjaan yang terlalu lama.",
    syntax: "ctx, cancel := context.WithTimeout(context.Background(), 50*time.Millisecond)\ndefer cancel()",
    code: `package main

import (
    "context"
    "fmt"
    "time"
)

func kerja(ctx context.Context, ch chan<- string) {
    select {
    case <-time.After(120 * time.Millisecond):
        ch <- "selesai"
    case <-ctx.Done():
        ch <- "dibatalkan"
    }
}

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 50*time.Millisecond)
    defer cancel()
    ch := make(chan string, 1)
    go kerja(ctx, ch)
    fmt.Println(<-ch)
}`,
    explanation: "Timeout 50ms lebih cepat daripada pekerjaan 120ms sehingga ctx.Done() terpilih dan goroutine mengirim status dibatalkan melalui channel buffered.",
    output: "dibatalkan",
    usage: "Request HTTP keluar, query database, fan-out worker, dan shutdown service dengan rapi.",
    mistake: "Membuat context tetapi lupa memanggil cancel sehingga resource context tertahan sampai timeout alami.",
    bestPractice: "Selalu panggil defer cancel() setelah WithCancel atau WithTimeout, dan teruskan ctx sebagai parameter pertama fungsi.",
    exercise: "Ubah timeout menjadi 200ms lalu pastikan output berganti menjadi selesai tanpa mengubah fungsi kerja.",
    officialUrl: "https://go.dev/blog/context",
    officialLabel: "Go Blog: Context",
    youtubeUrl: "https://www.youtube.com/results?search_query=Golang+context+select+timeout+tutorial",
    youtubeChannel: "Jake Wright",
    relatedTopics: ["Sesi 5: Goroutine & Channel Go", "Sesi 10: HTTP Server, Testing & Build Go", "Sesi 2: Control Flow & Fungsi Go"]
  }),
  buildDoc({
    id: "article:go-10",
    slug: "go-sesi-10-http-testing",
    title: "Sesi 10: HTTP Server, Testing & Build Go",
    excerpt: "Melayani endpoint health JSON dengan net/http, menguji handler, dan build binary release.",
    category: "Golang",
    level: "Advanced",
    tags: ["Golang", "HTTP", "Testing", "Build", "Sesi 10"],
    date: "2026-12-24",
    readTime: "7 mnt",
    lang: "go",
    objectives: [
      "Membuat HTTP server ringan memakai net/http tanpa framework.",
      "Mengembalikan respons JSON dengan status yang tepat.",
      "Menguji handler memakai httptest dan membangun binary statis."
    ],
    concept: "Package net/http menyediakan server dan client HTTP lengkap di standard library. Handler berbentuk fungsi http.ResponseWriter dan *http.Request sehingga dapat diuji langsung memakai httptest.NewRecorder tanpa membuka port jaringan.",
    syntax: "http.HandleFunc(\"/health\", health)\nhttp.ListenAndServe(\"127.0.0.1:8080\", nil)",
    code: `package main

import (
    "encoding/json"
    "log"
    "net/http"
)

func health(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(map[string]string{"status": "ok"})
}

func main() {
    http.HandleFunc("/health", health)
    if err := http.ListenAndServe("127.0.0.1:8080", nil); err != nil {
        log.Fatal(err)
    }
}`,
    explanation: "Handler mengatur header Content-Type lalu mengirim objek JSON. Server mengikat ke 127.0.0.1 agar hanya bisa diakses lokal atau melalui reverse proxy Nginx.",
    output: "GET http://127.0.0.1:8080/health -> {\"status\":\"ok\"}",
    usage: "Backend API ringan, webhook server, dan layanan internal di VPS kecil.",
    mistake: "Lupa memeriksa error dari ListenAndServe atau membiarkan error encoder diabaikan tanpa logging saat response gagal ditulis.",
    bestPractice: "Uji handler dengan httptest, teruskan timeout ke context request, dan build release dengan CGO_ENABLED=0 go build -ldflags=\"-s -w\".",
    exercise: "Tulis test health_test.go yang memanggil health dengan httptest.NewRecorder dan memeriksa status 200 serta body JSON.",
    officialUrl: "https://pkg.go.dev/net/http",
    officialLabel: "Go Packages: net/http",
    youtubeUrl: "https://www.youtube.com/results?search_query=Golang+net%2Fhttp+httptest+server+tutorial",
    youtubeChannel: "freeCodeCamp.org",
    relatedTopics: ["Sesi 5: Goroutine & Channel Go", "Sesi 9: Context, Select & Timeout Go", "Sesi 7: Error Wrapping, Panic & Recover Go"]
  })
];
