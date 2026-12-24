export const catalogDetails = {
  "css-box-model": {
    readTime: "6 mnt",
    concept: "Secara default browser memakai mode content-box, sehingga width hanya menghitung isi teks tanpa padding dan border. Dengan mengganti ke border-box, ukuran elemen menjadi jauh lebih mudah diprediksi saat menyusun layout grid atau kartu berdampingan.",
    points: [
      "Content: area tempat teks, gambar, atau elemen anak ditampilkan.",
      "Padding: ruang di dalam border yang ikut menampilkan background elemen.",
      "Border: garis batas yang mengelilingi padding dan content.",
      "Margin: ruang transparan di luar border yang mendorong elemen lain menjauh.",
      "Margin collapse hanya terjadi pada margin vertikal dua elemen block bertetangga."
    ],
    explanation: "Pada contoh .card, lebar total di layar tetap tepat 300px walaupun padding 20px dan border 2px diterapkan. Properti margin: 16px auto menempatkan kartu tepat di tengah container induk.",
    scenarios: [
      "Membuat kartu produk dengan jarak isi lega tanpa merusak jumlah kolom grid.",
      "Mengatur jarak tombol agar area klik nyaman di layar sentuh.",
      "Menyusun container artikel dengan batas lebar maksimum dan posisi rata tengah."
    ],
    checklist: [
      "Terapkan box-sizing: border-box di selector global.",
      "Gunakan padding untuk jarak dalam dan margin untuk jarak antar komponen.",
      "Hindari margin negatif kecuali memang untuk efek tumpang tindih terkontrol."
    ]
  },
  "css-display-position": {
    readTime: "7 mnt",
    concept: "Memahami perbedaan block, inline, dan inline-block mencegah kebingungan kenapa properti width atau margin vertikal kadang tidak berpengaruh pada elemen seperti span atau a.",
    points: [
      "static: posisi bawaan mengikuti aliran dokumen normal.",
      "relative: bergeser dari posisi awal dan menjadi acuan bagi anak absolute.",
      "absolute: keluar dari aliran normal dan menempel ke ancestor positioned terdekat.",
      "fixed: terkunci terhadap viewport layar saat halaman digulir.",
      "sticky: berlaku seperti relative sampai melewati ambang top, lalu menempel."
    ],
    explanation: "Kombinasi sticky pada navbar dan z-index memastikan navigasi tetap terlihat tanpa menutupi modal. Sementara badge memakai absolute agar bisa ditaruh tepat di sudut kanan atas ikon.",
    scenarios: [
      "Header navigasi yang menempel di bagian atas saat artikel panjang digulir.",
      "Indikator notifikasi kecil di sudut tombol atau avatar.",
      "Tombol kembali ke atas atau dialog overlay di atas seluruh halaman."
    ],
    checklist: [
      "Pastikan container induk memiliki position: relative sebelum memakai absolute.",
      "Periksa apakah ada overflow: hidden di induk yang bisa mematikan position: sticky.",
      "Gunakan Flexbox atau Grid untuk susunan kolom utama."
    ]
  },
  "css-units": {
    readTime: "6 mnt",
    concept: "Pemilihan satuan berpengaruh langsung pada aksesibilitas. Ketika pengguna memperbesar ukuran teks default browser, satuan rem ikut menyesuaikan sedangkan px tetap kaku.",
    points: [
      "px: presisi untuk garis border, radius kecil, dan bayangan halus.",
      "rem: mengacu ke font-size elemen html, ideal untuk tipografi dan spacing konsisten.",
      "em: mengacu ke font-size elemen sendiri, cocok untuk padding tombol proporsional.",
      "vw dan vh: persentase terhadap lebar dan tinggi viewport layar.",
      "ch: mengacu ke lebar karakter 0, sangat pas untuk membatasi panjang baris teks."
    ],
    explanation: "Dengan root 16px, nilai 1.5rem setara 24px. Penggunaan min-height: 80vh pada hero memberi ruang visual lega sambil tetap bisa memanjang jika isi teks bertambah.",
    scenarios: [
      "Menjaga ukuran judul dan paragraf tetap proporsional di desktop maupun HP.",
      "Membatasi lebar kolom baca artikel ke 60ch–72ch agar nyaman dilihat.",
      "Membuat tombol yang padding-nya otomatis membesar saat font tombol diperbesar."
    ],
    checklist: [
      "Gunakan rem untuk ukuran font utama.",
      "Pakai min-height ketimbang height tetap pada section berisi teks.",
      "Uji tampilan pada zoom browser 125% dan layar ponsel kecil."
    ]
  },
  "js-arrays": {
    readTime: "7 mnt",
    concept: "Di aplikasi modern seperti React, mutasi langsung pada array (push/splice) bisa membuat UI gagal mendeteksi perubahan state. Metode fungsional seperti map, filter, dan reduce selalu menghasilkan data baru.",
    points: [
      "map(): menghasilkan array baru dengan panjang sama dan isi yang sudah ditransformasi.",
      "filter(): menyaring elemen yang lolos kondisi bernilai true.",
      "reduce(): melipat seluruh elemen array menjadi satu angka, objek, atau string.",
      "find(): mengembalikan satu elemen pertama yang cocok atau undefined.",
      "some() dan every(): mengembalikan boolean untuk pengecekan cepat."
    ],
    explanation: "Contoh di atas menggandakan seluruh angka menjadi doubled, mengambil angka genap ke evens, dan menjumlahkan semuanya ke total dengan nilai awal 0 sehingga aman meski array kosong.",
    scenarios: [
      "Menyaring daftar artikel berdasarkan kategori dan kata kunci pencarian.",
      "Mengubah array objek API menjadi daftar elemen JSX.",
      "Menghitung total harga, jumlah view, atau rata-rata dari data analitik."
    ],
    checklist: [
      "Selalu berikan nilai awal pada reduce().",
      "Hindari mengubah isi array asli langsung saat mengolah state UI.",
      "Pisahkan logika callback kompleks ke fungsi bernama agar mudah dibaca."
    ]
  },
  "js-dom": {
    readTime: "6 mnt",
    concept: "Setiap kali halaman dimuat, browser mem-parsing HTML menjadi pohon node yang bisa dicari memakai selector CSS lewat querySelector atau querySelectorAll.",
    points: [
      "querySelector(): mengambil satu elemen pertama yang cocok dengan selector.",
      "querySelectorAll(): mengembalikan NodeList berisi semua elemen yang cocok.",
      "textContent: membaca atau mengganti teks murni dengan aman dari injeksi HTML.",
      "classList: menambah, menghapus, atau men-toggle class CSS tanpa menimpa class lain.",
      "createElement() + appendChild(): menambah elemen baru secara terstruktur."
    ],
    explanation: "Dengan classList.add('aktif'), styling perubahan state tetap diurus oleh file CSS sehingga pemisahan tugas antara struktur, tampilan, dan logika terjaga.",
    scenarios: [
      "Mengganti teks status tombol setelah pengguna menyalin kode.",
      "Menampilkan atau menyembunyikan sidebar mobile melalui class active.",
      "Menambahkan elemen toast notifikasi sementara ke halaman."
    ],
    checklist: [
      "Selalu cek apakah elemen tidak null sebelum mengakses propertinya.",
      "Gunakan textContent untuk data dari input pengguna.",
      "Hindari manipulasi style inline berulang; gunakan class CSS."
    ]
  },
  "js-fetch-api": {
    readTime: "7 mnt",
    concept: "fetch() bekerja berbasis Promise sehingga cocok dipakai bersama async/await. Perlu diingat bahwa server yang membalas 404 atau 500 tetap dianggap Promise resolved oleh fetch, jadi pengecekan res.ok wajib dilakukan.",
    points: [
      "res.ok bernilai true hanya untuk status HTTP 200 sampai 299.",
      "Gunakan headers Content-Type: application/json saat mengirim payload POST/PUT.",
      "Sediakan AbortController jika request berpotensi dibatalkan saat user pindah tab.",
      "Selalu pisahkan state loading, success, dan error pada antarmuka."
    ],
    explanation: "Blok if (!res.ok) melempar Error dengan kode status asli sehingga caller bisa menangkap dan menampilkan pesan yang jelas kepada pengguna.",
    scenarios: [
      "Mengambil data statistik dari backend Rust Axum atau REST API publik.",
      "Mengirim form login atau feedback dalam format JSON.",
      "Memuat ulang daftar data saat pengguna mengganti filter kategori."
    ],
    checklist: [
      "Selalu cek res.ok sebelum memanggil res.json().",
      "Bungkus pemanggilan fetch di dalam try/catch.",
      "Jangan simpan token rahasia di kode frontend publik."
    ]
  },
  "rust-ownership": {
    readTime: "8 mnt",
    concept: "Ownership adalah fondasi utama yang membuat Rust bebas dari garbage collector sekaligus aman dari use-after-free. Compiler memeriksa seluruh aturan kepemilikan dan peminjaman sebelum binary dijalankan.",
    points: [
      "Setiap nilai hanya punya satu owner pada satu waktu.",
      "Saat owner keluar dari scope, memori otomatis dibersihkan (drop).",
      "Boleh ada banyak immutable borrow (&T) secara bersamaan.",
      "Hanya boleh ada satu mutable borrow (&mut T) aktif dalam satu scope.",
      "Tipe primitif sederhana seperti i32 dan bool mengimplementasikan Copy."
    ],
    explanation: "Dengan menerima &str pada fungsi cetak, data String tetap dimiliki oleh main dan tidak terjadi alokasi ulang memori (heap clone) yang tidak perlu.",
    scenarios: [
      "Meneruskan buffer teks besar ke parser log tanpa menggandakan memori.",
      "Membagi akses state read-only ke beberapa fungsi utilitas.",
      "Memastikan mutasi data hanya terjadi di satu tempat terkontrol."
    ],
    checklist: [
      "Gunakan &str dibanding String pada parameter read-only.",
      "Hindari memakai .clone() sembarangan hanya untuk membungkam error borrow checker.",
      "Pecah scope blok jika mutable borrow perlu segera dilepas."
    ]
  },
  "rust-axum-api": {
    readTime: "7 mnt",
    concept: "Axum memanfaatkan type system Rust dan runtime async Tokio sehingga satu binary kecil mampu melayani banyak koneksi konkuren dengan konsumsi RAM sangat rendah.",
    points: [
      "Router memetakan path URL dan method HTTP ke handler async.",
      "Extractor seperti Json, Path, dan Query memvalidasi input otomatis.",
      "State bersama dapat dibagikan memakai Arc atau Extension.",
      "Gabungkan dengan tower-http untuk CORS, logging, dan kompresi."
    ],
    explanation: "Mengikat listener ke 127.0.0.1 memastikan port backend hanya bisa dijangkau lewat reverse proxy lokal seperti Nginx, sehingga lebih aman untuk produksi.",
    scenarios: [
      "Membangun backend API musik atau dashboard statistik di VPS hemat RAM.",
      "Membuat endpoint webhook untuk integrasi bot Telegram atau WhatsApp.",
      "Menyajikan file upload dan endpoint streaming secara efisien."
    ],
    checklist: [
      "Bind ke 127.0.0.1 jika berjalan di belakang Nginx.",
      "Tambahkan endpoint /health untuk memudahkan pengecekan service.",
      "Hindari unwrap() di handler produksi; kembalikan status HTTP yang tepat."
    ]
  },
  "kotlin-coroutines": {
    readTime: "7 mnt",
    concept: "Android akan memicu ANR (Application Not Responding) bila operasi lambat berjalan di main thread. Coroutine memindahkan pekerjaan I/O ke background thread tanpa callback bertumpuk.",
    points: [
      "Dispatchers.IO untuk request jaringan, baca file, dan database.",
      "Dispatchers.Main untuk memperbarui state antarmuka pengguna.",
      "Dispatchers.Default untuk komputasi CPU berat seperti sorting besar.",
      "Structured concurrency otomatis membatalkan job saat ViewModel dihancurkan."
    ],
    explanation: "Kata kunci suspend menandai fungsi yang boleh dijeda sementara dan dilanjutkan kembali tanpa menahan thread OS yang sedang berjalan.",
    scenarios: [
      "Mengambil daftar lagu dari backend saat user membuka tab baru.",
      "Membatalkan pencarian lama jika user mengetik kata kunci baru sebelum request selesai.",
      "Menjalankan beberapa request API paralel dengan async dan await."
    ],
    checklist: [
      "Jalankan request jaringan di viewModelScope atau lifecycleScope.",
      "Gunakan withContext(Dispatchers.IO) untuk operasi file/I/O.",
      "Tangani CancellationException dengan benar agar pembatalan tetap bersih."
    ]
  },
  "linux-systemd": {
    readTime: "6 mnt",
    concept: "Hampir semua distro modern memakai systemd sebagai init system. Memahami unit file dan journalctl mempercepat manajemen layanan server tanpa harus menebak penyebab crash.",
    points: [
      "start/stop/restart untuk kendali langsung layanan aktif.",
      "enable/disable untuk mengatur apakah layanan otomatis jalan saat boot.",
      "status menampilkan ringkasan PID, penggunaan memori, dan log terakhir.",
      "journalctl -f memantau output log baru secara langsung."
    ],
    explanation: "Setiap kali mengubah konfigurasi di /etc/systemd/system/*.service, daemon-reload wajib dijalankan agar systemd membaca perubahan terbaru sebelum service di-restart.",
    scenarios: [
      "Menjalankan binary backend Rust dan bot 24/7 di Ubuntu VPS.",
      "Memeriksa apakah layanan crash karena kehabisan memori atau error konfigurasi.",
      "Mengatur restart otomatis dengan Restart=always dan RestartSec=5."
    ],
    checklist: [
      "Selalu jalankan daemon-reload setelah mengedit file .service.",
      "Cek journalctl -u nama.service -n 50 saat layanan berstatus failed.",
      "Jalankan aplikasi web/bot memakai user non-root bila memungkinkan."
    ]
  },
  "sec-ssh-hardening": {
    readTime: "6 mnt",
    concept: "Port SSH publik menjadi sasaran pemindaian otomatis setiap hari. Menggabungkan autentikasi kunci ed25519, menonaktifkan login root, dan memasang Fail2ban memangkas risiko kompromi secara drastis.",
    points: [
      "Gunakan kunci SSH ed25519 karena lebih cepat dan aman dari RSA pendek.",
      "Nonaktifkan PermitRootLogin dan gunakan user biasa dengan hak sudo.",
      "Uji konfigurasi dengan sudo sshd -t sebelum reload sshd.",
      "Pertimbangkan membatasi percobaan login berulang memakai Fail2ban atau UFW limit."
    ],
    explanation: "Mematikan PasswordAuthentication memastikan penyerang tidak bisa masuk dengan menebak password meskipun mereka terus mengirim percobaan brute-force.",
    scenarios: [
      "Pengamanan awal segera setelah menyewa VPS Ubuntu baru.",
      "Menutup celah akses login langsung ke akun root.",
      "Audit rutin file ~/.ssh/authorized_keys agar hanya berisi perangkat aktif."
    ],
    checklist: [
      "Uji login dengan SSH key di terminal baru sebelum menutup sesi lama.",
      "Pastikan izin ~/.ssh adalah 700 dan authorized_keys adalah 600.",
      "Jalankan sudo sshd -t sebelum sudo systemctl reload ssh."
    ]
  },
  "cfg-ufw": {
    readTime: "6 mnt",
    concept: "Firewall bekerja berdasarkan prinsip default deny: semua koneksi masuk ditutup kecuali layanan yang secara eksplisit diizinkan.",
    points: [
      "default deny incoming menutup seluruh port yang tidak terdaftar.",
      "default allow outgoing tetap mengizinkan server mengunduh update dan akses API.",
      "ufw limit 22/tcp membantu menahan koneksi SSH berulang yang terlalu cepat.",
      "ufw status numbered memudahkan penghapusan aturan berdasarkan nomor urut."
    ],
    explanation: "Dengan hanya membuka 22, 80, dan 443, port internal seperti database atau backend dev tetap tersembunyi dari pemindaian internet publik.",
    scenarios: [
      "Menutup port backend aplikasi yang sudah lewat Nginx reverse proxy.",
      "Membatasi akses sementara hanya dari IP tertentu saat debugging.",
      "Meningkatkan keamanan laptop Linux ketika tersambung ke Wi-Fi publik."
    ],
    checklist: [
      "Izinkan port SSH terlebih dahulu sebelum ufw enable.",
      "Cek ufw status verbose secara berkala.",
      "Hapus aturan uji coba lama yang sudah tidak terpakai."
    ]
  }
};
