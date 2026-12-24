import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:go-1",
    "slug": "go-sesi-1-dasar",
    "title": "Sesi 1: Dasar & Tipe Data Golang",
    "excerpt": "Package main, inferensi tipe :=, dan fmt.Printf.",
    "category": "Golang",
    "level": "Beginner",
    "tags": [
      "Golang",
      "Dasar",
      "Sesi 1"
    ],
    "date": "2026-12-24",
    "readTime": "5 mnt",
    "lang": "go",
    "objectives": [
      "Menjalankan program Go dengan go run.",
      "Menggunakan short declaration :=."
    ],
    "concept": "Go dikompilasi ke satu binary statis yang cepat, ringan, dan cocok untuk backend cloud.",
    "syntax": "go run main.go",
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    nama := \"Sabil\"\n    umur := 16\n    fmt.Printf(\"%s - %d\\n\", nama, umur)\n}",
    "explanation": "Operator := otomatis menentukan tipe variabel di dalam fungsi.",
    "output": "Sabil - 16",
    "usage": "Microservice, API gateway, dan CLI DevOps.",
    "mistake": "Membiarkan import atau variabel tidak terpakai (error compile).",
    "bestPractice": "Jalankan gofmt agar format kode seragam.",
    "exercise": "Tampilkan nama host dan versi Go dengan runtime.Version().",
    "officialUrl": "https://go.dev/doc/",
    "officialLabel": "Go Documentation",
    "youtubeUrl": "https://www.youtube.com/watch?v=un6ZyFkqFKo",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 2: Control Flow & Fungsi Go"
    ]
  }),
  buildDoc({
    "id": "article:go-2",
    "slug": "go-sesi-2-fungsi",
    "title": "Sesi 2: Control Flow & Fungsi Go",
    "excerpt": "Multiple return values dan penanganan error eksplisit.",
    "category": "Golang",
    "level": "Beginner",
    "tags": [
      "Golang",
      "Error",
      "Sesi 2"
    ],
    "date": "2026-12-24",
    "readTime": "5 mnt",
    "lang": "go",
    "objectives": [
      "Mengembalikan nilai dan error.",
      "Memeriksa if err != nil."
    ],
    "concept": "Go tidak memakai try/catch; error dikembalikan sebagai nilai biasa.",
    "syntax": "hasil, err := fungsi()",
    "code": "package main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc bagi(a, b float64) (float64, error) {\n    if b == 0 {\n        return 0, errors.New(\"tidak bisa dibagi nol\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    hasil, err := bagi(10, 2)\n    if err != nil {\n        fmt.Println(err)\n        return\n    }\n    fmt.Println(hasil)\n}",
    "explanation": "Jika pembagi 0, fungsi mengembalikan error dan pemanggil langsung menanganinya.",
    "output": "5",
    "usage": "Standar error handling di seluruh kode Go.",
    "mistake": "Mengabaikan error dengan underscore (_) pada operasi penting.",
    "bestPractice": "Tangani error lebih awal dengan early return.",
    "exercise": "Panggil bagi(10, 0) dan pastikan pesan error muncul.",
    "officialUrl": "https://go.dev/blog/error-handling-and-go",
    "officialLabel": "Go Blog: Error Handling",
    "youtubeUrl": "https://www.youtube.com/watch?v=un6ZyFkqFKo",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 3: Slice, Map & Struct Go"
    ]
  }),
  buildDoc({
    "id": "article:go-3",
    "slug": "go-sesi-3-struct",
    "title": "Sesi 3: Slice, Map & Struct Go",
    "excerpt": "Struktur data inti Go untuk menggantikan class dan array dinamis.",
    "category": "Golang",
    "level": "Intermediate",
    "tags": [
      "Golang",
      "Struct",
      "Sesi 3"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "go",
    "objectives": [
      "Mendefinisikan struct.",
      "Menggunakan slice dan map."
    ],
    "concept": "Struct mengelompokkan field data, sementara slice dan map menyimpan koleksi dinamis.",
    "syntax": "type User struct { Nama string }",
    "code": "package main\n\nimport \"fmt\"\n\ntype User struct {\n    Nama  string\n    Aktif bool\n}\n\nfunc main() {\n    users := []User{{Nama: \"Sabil\", Aktif: true}}\n    config := map[string]string{\"env\": \"prod\"}\n    fmt.Println(users[0].Nama, config[\"env\"])\n}",
    "explanation": "users adalah slice dari struct User dan config adalah map string ke string.",
    "output": "Sabil prod",
    "usage": "Payload JSON API dan konfigurasi aplikasi.",
    "mistake": "Menulis ke map yang masih nil.",
    "bestPractice": "Inisialisasi map dengan make() atau literal {}.",
    "exercise": "Tambahkan field Role ke struct User dan cetak semua user.",
    "officialUrl": "https://go.dev/tour/moretypes/2",
    "officialLabel": "A Tour of Go: Structs",
    "youtubeUrl": "https://www.youtube.com/watch?v=un6ZyFkqFKo",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 4: Interface & Method Go"
    ]
  }),
  buildDoc({
    "id": "article:go-4",
    "slug": "go-sesi-4-interface",
    "title": "Sesi 4: Interface & Method Go",
    "excerpt": "Method receiver dan implementasi interface secara implisit.",
    "category": "Golang",
    "level": "Intermediate",
    "tags": [
      "Golang",
      "Interface",
      "Sesi 4"
    ],
    "date": "2026-12-24",
    "readTime": "6 mnt",
    "lang": "go",
    "objectives": [
      "Membuat method pada struct.",
      "Menerapkan interface tanpa keyword implements."
    ],
    "concept": "Tipe otomatis memenuhi interface jika memiliki semua method yang diminta.",
    "syntax": "func (o Orang) Halo() string",
    "code": "package main\n\nimport \"fmt\"\n\ntype Sapa interface {\n    Halo() string\n}\n\ntype Orang struct {\n    Nama string\n}\n\nfunc (o Orang) Halo() string {\n    return \"Halo, \" + o.Nama\n}\n\nfunc main() {\n    var s Sapa = Orang{Nama: \"Sabil\"}\n    fmt.Println(s.Halo())\n}",
    "explanation": "Orang otomatis dianggap mengimplementasikan Sapa karena punya method Halo().",
    "output": "Halo, Sabil",
    "usage": "Mocking saat testing dan decoupling antar layer.",
    "mistake": "Membuat interface terlalu besar dengan banyak method.",
    "bestPractice": "Buat interface kecil, fokus pada perilaku.",
    "exercise": "Buat struct Bot yang juga mengimplementasikan interface Sapa.",
    "officialUrl": "https://go.dev/tour/methods/9",
    "officialLabel": "A Tour of Go: Interfaces",
    "youtubeUrl": "https://www.youtube.com/watch?v=un6ZyFkqFKo",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Sesi 5: Goroutine & Channel Go"
    ]
  }),
  buildDoc({
    "id": "article:go-5",
    "slug": "go-sesi-5-goroutine",
    "title": "Sesi 5: Goroutine & Channel Go",
    "excerpt": "Concurrency ringan dengan keyword go dan komunikasi channel.",
    "category": "Golang",
    "level": "Intermediate",
    "tags": [
      "Golang",
      "Concurrency",
      "Sesi 5"
    ],
    "date": "2026-12-24",
    "readTime": "7 mnt",
    "lang": "go",
    "objectives": [
      "Menjalankan fungsi sebagai goroutine.",
      "Mengirim data lewat channel."
    ],
    "concept": "Goroutine jauh lebih ringan dari OS thread, channel menyinkronkan pertukaran data.",
    "syntax": "go fungsi()\nch := make(chan string)",
    "code": "package main\n\nimport \"fmt\"\n\nfunc kerja(ch chan string) {\n    ch <- \"selesai\"\n}\n\nfunc main() {\n    ch := make(chan string)\n    go kerja(ch)\n    fmt.Println(<-ch)\n}",
    "explanation": "main menunggu sampai goroutine kerja mengirim string ke channel ch.",
    "output": "selesai",
    "usage": "Worker pool, HTTP server konkuren, dan pipeline data.",
    "mistake": "Deadlock karena tidak ada goroutine yang menerima atau mengirim.",
    "bestPractice": "Tutup channel dari sisi pengirim saat data selesai dikirim.",
    "exercise": "Jalankan 3 goroutine yang mengirim pesan berbeda ke satu channel.",
    "officialUrl": "https://go.dev/tour/concurrency/1",
    "officialLabel": "A Tour of Go: Concurrency",
    "youtubeUrl": "https://www.youtube.com/watch?v=LvgVSSpwND8",
    "youtubeChannel": "Jake Wright",
    "relatedTopics": [
      "Sesi 1: Dasar & Tipe Data Golang"
    ]
  })
];
