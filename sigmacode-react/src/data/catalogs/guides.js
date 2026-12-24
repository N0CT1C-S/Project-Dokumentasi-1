import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:tut-1",
    "slug": "tut-git-workflow",
    "title": "Alur Kerja Git dan GitHub Dasar",
    "excerpt": "Init, stage, commit bersih, push/pull, dan pengamanan file sensitif lewat .gitignore.",
    "category": "Programming Tutorials",
    "level": "Beginner",
    "tags": [
      "Git",
      "GitHub",
      "Workflow"
    ],
    "date": "2026-12-15",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Menjalankan siklus edit -> status -> add -> commit -> push dengan aman.",
      "Mencegah kebocoran .env dan folder build memakai .gitignore.",
      "Menulis pesan commit singkat yang jelas."
    ],
    "concept": "Git melacak riwayat perubahan kode secara lokal, sedangkan GitHub menyimpan salinan remote dan histori kolaborasi. Selalu periksa perubahan sebelum commit.",
    "syntax": "git status\ngit add .\ngit commit -m \"pesan\"\ngit push",
    "code": "git status\ngit diff --stat\ngit add .\ngit commit -m \"rapihin docs dan cek build\"\ngit push origin main",
    "explanation": "git diff --stat menampilkan ringkasan file apa saja yang berubah sebelum masuk ke staging area.",
    "output": "Daftar perubahan tampil dari git status dan git diff --stat; commit 'rapihin docs dan cek build' terkirim ke branch main di remote origin.",
    "usage": "Semua project web, bot, Rust, dan Android.",
    "mistake": "Meng-commit file .env, token API, atau node_modules ke repository publik.",
    "bestPractice": "Cek git ls-files secara berkala dan biasakan membuat commit kecil sesuai topik perubahan.",
    "exercise": "Buat file .gitignore berisi .env, node_modules/, dan dist/, lalu verifikasi dengan git status.",
    "officialUrl": "https://git-scm.com/docs",
    "officialLabel": "Git Official Documentation",
    "youtubeUrl": "https://www.youtube.com/watch?v=vA5TTz6BXhY",
    "youtubeChannel": "Traversy Media",
    "relatedTopics": [
      "Git Cheat Sheet",
      "Membuat App React dengan Vite",
      "Integrasi Frontend React dan Rust Axum"
    ]
  }),
  buildDoc({
    "id": "article:tut-2",
    "slug": "tut-react-vite",
    "title": "Membuat Aplikasi React dengan Vite",
    "excerpt": "Inisialisasi, struktur folder bersih, build produksi, dan linting project React.",
    "category": "Programming Tutorials",
    "level": "Intermediate",
    "tags": [
      "React",
      "Vite",
      "Frontend"
    ],
    "date": "2026-12-16",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Membuat project React baru memakai template Vite.",
      "Memisahkan folder data, components, dan hooks.",
      "Menjalankan build produksi dan linter sebelum push."
    ],
    "concept": "Vite memakai ES Modules native saat development sehingga startup sangat cepat dan membundel aset efisien untuk folder dist/ saat produksi.",
    "syntax": "npm create vite@latest nama-app -- --template react",
    "code": "npm create vite@latest docs-app -- --template react\ncd docs-app\nnpm install\nnpm run build\nnpm run lint",
    "explanation": "npm run build memastikan seluruh impor, chunk splitting, dan sintaks JSX valid untuk lingkungan produksi.",
    "output": "Project docs-app dibuat dari template React, dependensi terpasang, build produksi masuk ke folder dist/, dan lint selesai tanpa error.",
    "usage": "Website dokumentasi, portofolio, dan dashboard statistik.",
    "mistake": "Hanya menguji di npm run dev tanpa pernah mengecek error build produksi.",
    "bestPractice": "Selalu jalankan npm run build && npm run lint sebelum melakukan git push.",
    "exercise": "Pindahkan data array statis ke file terpisah src/data/items.js lalu impor menggunakan import.meta.glob.",
    "officialUrl": "https://vite.dev/guide/",
    "officialLabel": "Vite Official Guide",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Vite%20React%20Setup%20Tutorial%20Traversy%20Media",
    "youtubeChannel": "Traversy Media",
    "relatedTopics": [
      "Install Node.js LTS",
      "Alur Kerja Git Dasar",
      "Integrasi Frontend React dan Rust Axum"
    ]
  }),
  buildDoc({
    "id": "article:tut-3",
    "slug": "tut-react-axum-integration",
    "title": "Integrasi Frontend React dan Backend Rust Axum",
    "excerpt": "Menghubungkan client React/Vite ke REST API Axum dengan CORS, proxy dev, dan penanganan error.",
    "category": "Programming Tutorials",
    "level": "Advanced",
    "tags": [
      "React",
      "Rust",
      "Fullstack"
    ],
    "date": "2026-12-17",
    "readTime": "7 mnt",
    "lang": "js",
    "objectives": [
      "Menghindari error CORS saat development dengan Vite proxy.",
      "Menyusun kontrak endpoint JSON konsisten antara backend dan frontend.",
      "Menangani status loading, error, dan pembatalan request."
    ],
    "concept": "Saat development, frontend biasanya berjalan di port 5173 dan API Axum di 3000. Menggunakan server.proxy di Vite menghilangkan kendala CORS lokal dan meniru arsitektur Nginx produksi.",
    "syntax": "server: { proxy: { \"/api\": \"http://127.0.0.1:3000\" } }",
    "code": "export default {\n  server: {\n    proxy: {\n      \"/api\": \"http://127.0.0.1:3000\"\n    }\n  }\n};\nasync function loadHealth() {\n  const res = await fetch(\"/api/health\");\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}",
    "explanation": "Semua request /api dari React otomatis diteruskan ke API lokal tanpa mengubah base URL saat dipindah ke balik Nginx.",
    "output": "Request fetch('/api/health') diteruskan Vite ke http://127.0.0.1:3000/health dan mengembalikan JSON health dari Axum; status non-2xx melempar Error.",
    "usage": "Dashboard statistik bot, aplikasi streaming musik, dan admin panel.",
    "mistake": "Meng-hardcode alamat http://localhost:3000 di kode produksi yang gagal diakses dari perangkat lain.",
    "bestPractice": "Gunakan path relatif /api atau environment variable VITE_API_BASE.",
    "exercise": "Siapkan endpoint /api/health pada Axum lalu panggil dari React melalui Vite proxy.",
    "officialUrl": "https://react.dev/learn",
    "officialLabel": "React Official Docs",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Rust%20Axum%20React%20Fullstack%20Tutorial",
    "youtubeChannel": "Jeremy Chone",
    "relatedTopics": [
      "Axum API, Testing, dan Produksi",
      "Fetch API dan AbortController",
      "Konfigurasi Nginx Reverse Proxy"
    ]
  }),
  buildDoc({
    "id": "article:inst-1",
    "slug": "inst-rustup",
    "title": "Install Rust dan Cargo di Linux",
    "excerpt": "Memasang toolchain resmi rustc dan cargo menggunakan rustup di Arch/EndeavourOS dan Ubuntu.",
    "category": "Installation Guides",
    "level": "Beginner",
    "tags": [
      "Rust",
      "Install",
      "Linux"
    ],
    "date": "2026-12-15",
    "readTime": "4 mnt",
    "lang": "bash",
    "objectives": [
      "Memasang rustup dan Cargo tanpa bentrok paket sistem.",
      "Memverifikasi versi rustc dan cargo.",
      "Memperbarui toolchain serta menambah komponen clippy/rustfmt."
    ],
    "concept": "rustup mengelola versi Rust di direktori home pengguna sehingga pembaruan stabil jauh lebih cepat dibanding menunggu repositori distro.",
    "syntax": "curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh",
    "code": "source \"$HOME/.cargo/env\"\nrustc --version\ncargo --version\nrustup component add clippy rustfmt",
    "explanation": "clippy membantu mendeteksi pola kurang optimal dan rustfmt menjaga format kode selalu konsisten.",
    "output": "rustc --version dan cargo --version menampilkan versi Rust terbaru; komponen clippy dan rustfmt berhasil ditambahkan.",
    "usage": "Persiapan awal backend Axum dan tool CLI di laptop Linux maupun VPS.",
    "mistake": "Menjalankan cargo di terminal lama sebelum memuat $HOME/.cargo/env.",
    "bestPractice": "Jalankan rustup update secara berkala agar mendapat perbaikan keamanan compiler.",
    "exercise": "Verifikasi rustc --version, cargo clippy --version, dan rustfmt --version di terminal.",
    "officialUrl": "https://rustup.rs/",
    "officialLabel": "rustup Official Installer",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Install%20Rust%20Cargo%20Linux%20Tutorial",
    "youtubeChannel": "Let's Get Rusty",
    "relatedTopics": [
      "Pengenalan Rust dan Cargo",
      "Install Node.js LTS",
      "Rust dan Kotlin Cheat Sheet"
    ]
  }),
  buildDoc({
    "id": "article:inst-2",
    "slug": "inst-node-lts",
    "title": "Install Node.js LTS dan npm di Linux",
    "excerpt": "Instalasi Node.js versi LTS di EndeavourOS/Arch dan Ubuntu untuk tooling React dan Vite.",
    "category": "Installation Guides",
    "level": "Beginner",
    "tags": [
      "Node.js",
      "Install",
      "Linux"
    ],
    "date": "2026-12-16",
    "readTime": "4 mnt",
    "lang": "bash",
    "objectives": [
      "Memilih jalur rilis LTS yang stabil.",
      "Memverifikasi versi node dan npm.",
      "Mengetahui perbedaan paket sistem vs version manager (nvm/fnm)."
    ],
    "concept": "Library modern seperti Vite dan oxlint membutuhkan Node.js LTS terbaru agar fitur ESM dan API standar didukung penuh.",
    "syntax": "sudo pacman -S nodejs npm\nsudo apt install -y nodejs npm",
    "code": "node -v\nnpm -v\nnpm config get prefix",
    "explanation": "Memeriksa prefix memastikan instalasi paket global tidak memerlukan sudo bila memakai nvm/fnm.",
    "output": "Versi Node.js, npm, dan path prefix instalasi global tercetak di terminal.",
    "usage": "Pengembangan aplikasi frontend React/Vite dan runtime skrip utilitas.",
    "mistake": "Memasang paket Node.js bawaan Ubuntu lama yang versinya tertinggal jauh dari kebutuhan Vite.",
    "bestPractice": "Gunakan fnm atau nvm pada workstation pengembangan untuk berganti versi LTS dengan cepat.",
    "exercise": "Cek versi node -v dan pastikan paket npm berjalan normal tanpa izin root.",
    "officialUrl": "https://nodejs.org/docs/latest/api/",
    "officialLabel": "Node.js Official Docs",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Install%20Node.js%20Linux%20nvm%20Tutorial",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Membuat Aplikasi React dengan Vite",
      "Package Manager dan Storage",
      "Install Rust dan Cargo"
    ]
  }),
  buildDoc({
    "id": "article:inst-3",
    "slug": "inst-android-kotlin",
    "title": "Setup JDK, Android SDK, dan Kotlin di Linux Hemat RAM",
    "excerpt": "Persiapan ringan build Gradle/Kotlin di mesin Linux 8 GB tanpa membebani memori.",
    "category": "Installation Guides",
    "level": "Intermediate",
    "tags": [
      "Kotlin",
      "Android",
      "Setup"
    ],
    "date": "2026-12-17",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Memasang JDK 17/21 yang kompatibel dengan Android Gradle Plugin.",
      "Membatasi memori daemon Gradle agar ramah RAM 8 GB.",
      "Menjalankan build APK debug dari terminal."
    ],
    "concept": "Pada laptop 8 GB RAM, IDE berat dan Gradle daemon paralel dapat memicu swap tinggi. Menjalankan build lewat ./gradlew dengan batas heap terukur menjaga sistem tetap responsif.",
    "syntax": "java -version\n./gradlew assembleDebug",
    "code": "java -version\necho \"org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8\" >> ~/.gradle/gradle.properties\n./gradlew --stop",
    "explanation": "Perintah ./gradlew --stop menghentikan daemon Gradle latar belakang untuk membebaskan RAM segera setelah selesai build.",
    "output": "Versi Java tampil, batas heap Gradle 2048m tersimpan di gradle.properties, dan daemon Gradle dihentikan sehingga RAM kembali lega.",
    "usage": "Kompilasi aplikasi Android Kotlin dari VSCodium/Kitty atau Android Studio.",
    "mistake": "Membiarkan Gradle daemon berjalan terus bersamaan dengan browser banyak tab di laptop 8 GB.",
    "bestPractice": "Batasi -Xmx ke 2048m dan hentikan daemon setelah build selesai.",
    "exercise": "Cek penggunaan RAM sebelum dan sesudah menjalankan ./gradlew --stop memakai free -h.",
    "officialUrl": "https://kotlinlang.org/docs/getting-started.html",
    "officialLabel": "Kotlin Docs: Getting Started",
    "youtubeUrl": "https://www.youtube.com/watch?v=6_wK_Ud8--0",
    "youtubeChannel": "Philipp Lackner",
    "relatedTopics": [
      "Pengenalan Kotlin",
      "Mengatasi RAM Penuh",
      "Rust dan Kotlin Cheat Sheet"
    ]
  }),
  buildDoc({
    "id": "article:cfg-1",
    "slug": "cfg-ufw",
    "title": "Konfigurasi UFW Firewall",
    "excerpt": "Membuka port esensial, rate-limiting SSH, dan menutup seluruh port lain secara default.",
    "category": "Configuration Guides",
    "level": "Beginner",
    "tags": [
      "UFW",
      "Firewall",
      "Linux"
    ],
    "date": "2026-12-15",
    "readTime": "5 mnt",
    "lang": "bash",
    "objectives": [
      "Menerapkan default deny incoming dengan aman.",
      "Membuka port 22, 80, dan 443 tanpa mengunci akses SSH.",
      "Menghapus aturan lama menggunakan nomor urut."
    ],
    "concept": "UFW menyediakan antarmuka sederhana untuk mengelola aturan firewall Netfilter/iptables tanpa menulis rantai rule panjang.",
    "syntax": "sudo ufw allow 22/tcp\nsudo ufw enable",
    "code": "sudo ufw default deny incoming\nsudo ufw default allow outgoing\nsudo ufw limit 22/tcp\nsudo ufw allow 80/tcp\nsudo ufw allow 443/tcp\nsudo ufw enable\nsudo ufw status numbered",
    "explanation": "ufw limit membatasi percobaan koneksi SSH baru yang terlalu cepat dari satu IP yang sama.",
    "output": "UFW aktif dengan kebijakan default deny incoming, allow outgoing, limit SSH 22, serta allow port 80 dan 443; status numbered menampilkan aturan berurutan.",
    "usage": "Pengamanan standar VPS Ubuntu dan workstation Linux saat terhubung ke Wi-Fi publik.",
    "mistake": "Menjalankan ufw enable sebelum mengizinkan port SSH sehingga akses remote langsung putus.",
    "bestPractice": "Selalu periksa ufw status verbose dan hapus rule uji coba yang tidak terpakai.",
    "exercise": "Simulasikan daftar aturan firewall untuk web server HTTPS dan verifikasi urutannya dengan status numbered.",
    "officialUrl": "https://help.ubuntu.com/community/UFW",
    "officialLabel": "Ubuntu Community Docs: UFW",
    "youtubeUrl": "https://www.youtube.com/watch?v=-CzvPjZ9hp8",
    "youtubeChannel": "HackerSploit",
    "relatedTopics": [
      "Keamanan Jaringan dan Firewalling",
      "SSH Hardening di VPS Linux",
      "Hardening Server Linux"
    ]
  }),
  buildDoc({
    "id": "article:cfg-2",
    "slug": "cfg-nginx-proxy",
    "title": "Konfigurasi Nginx Reverse Proxy",
    "excerpt": "Meneruskan trafik domain publik ke aplikasi internal 127.0.0.1 serta validasi nginx -t.",
    "category": "Configuration Guides",
    "level": "Intermediate",
    "tags": [
      "Nginx",
      "VPS",
      "Proxy"
    ],
    "date": "2026-12-16",
    "readTime": "6 mnt",
    "lang": "text",
    "objectives": [
      "Mengarahkan subdomain berbeda ke port backend lokal berbeda.",
      "Meneruskan header Host dan X-Real-IP dengan benar.",
      "Menguji sintaks sebelum reload agar server tidak downtime."
    ],
    "concept": "Nginx bertindak sebagai gerbang tunggal di port 80/443 yang menangani TLS, file statis, dan meneruskan request dinamis ke aplikasi internal.",
    "syntax": "proxy_pass http://127.0.0.1:3000;",
    "code": "server {\n    listen 80;\n    server_name api.domain.com;\n    location / {\n        proxy_pass http://127.0.0.1:3000;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n}",
    "explanation": "Setelah mengubah file di /etc/nginx/sites-available/, selalu jalankan sudo nginx -t sebelum sudo systemctl reload nginx.",
    "output": "Nginx meneruskan semua request domain api.domain.com ke backend 127.0.0.1:3000 sambil meneruskan header Host, IP klien, dan protokol asli.",
    "usage": "Menghosting beberapa situs statis, bot dashboard, dan API Rust di satu VPS.",
    "mistake": "Memakai restart alih-alih reload atau lupa menguji sintaks sehingga seluruh situs ikut turun.",
    "bestPractice": "Tambahkan header keamanan dasar dan otomatis perbarui sertifikat TLS via Certbot.",
    "exercise": "Tulis blok location kedua untuk menyajikan folder dist/ statis di path / dan API di path /api/.",
    "officialUrl": "https://nginx.org/en/docs/",
    "officialLabel": "Nginx Official Documentation",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Nginx%20Reverse%20Proxy%20Tutorial%20NetworkChuck",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "HTTP, HTTPS, dan TLS",
      "Axum API, Testing, dan Produksi",
      "Troubleshooting Jaringan, DNS, dan TLS"
    ]
  }),
  buildDoc({
    "id": "article:cfg-3",
    "slug": "cfg-systemd-hardening",
    "title": "Konfigurasi dan Hardening Unit Systemd",
    "excerpt": "Menulis file .service untuk binary Rust/Node dengan restart otomatis dan batasan hak akses.",
    "category": "Configuration Guides",
    "level": "Advanced",
    "tags": [
      "Systemd",
      "Hardening",
      "VPS"
    ],
    "date": "2026-12-17",
    "readTime": "7 mnt",
    "lang": "text",
    "objectives": [
      "Menulis unit .service lengkap dengan WorkingDirectory dan EnvironmentFile.",
      "Mengatur Restart=on-failure agar service pulih otomatis.",
      "Menambahkan isolasi NoNewPrivileges dan ProtectSystem."
    ],
    "concept": "Unit file systemd yang dirancang baik tidak hanya menghidupkan aplikasi, tetapi juga membatasi izin kernelnya jika aplikasi mengalami kompromi.",
    "syntax": "/etc/systemd/system/nama-app.service",
    "code": "[Unit]\nDescription=Sigma Rust API\nAfter=network.target\n\n[Service]\nUser=deploy\nWorkingDirectory=/srv/sigma-api\nEnvironmentFile=/srv/sigma-api/.env\nExecStart=/srv/sigma-api/sigma-api\nRestart=on-failure\nRestartSec=5\nNoNewPrivileges=true\nProtectSystem=strict\nPrivateTmp=true\n\n[Install]\nWantedBy=multi-user.target",
    "explanation": "NoNewPrivileges mencegah proses memperoleh hak root baru; ProtectSystem=strict membuat direktori sistem read-only bagi proses.",
    "output": "Unit sigma-api.service berhasil dimuat systemd dan saat enabled akan berjalan sebagai user deploy setelah network.target siap.",
    "usage": "Menjalankan backend produksi 24/7 di Ubuntu VPS secara terisolasi.",
    "mistake": "Menulis password atau API key langsung di baris ExecStart sehingga terlihat di ps aux.",
    "bestPractice": "Taruh rahasia di EnvironmentFile berizin 600 dan jalankan daemon-reload setelah menyunting unit.",
    "exercise": "Tentukan folder ReadWritePaths yang perlu ditambahkan bila aplikasi Anda menulis file upload ke /srv/sigma-api/uploads.",
    "officialUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemd.exec.html",
    "officialLabel": "systemd.exec Official Manual",
    "youtubeUrl": "https://www.youtube.com/watch?v=Kzpm-rGAXos",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Systemd dan Journalctl",
      "Mengatasi Service Gagal Start",
      "Hardening Server Linux"
    ]
  }),
  buildDoc({
    "id": "article:trb-1",
    "slug": "trb-service-failed",
    "title": "Mengatasi Service Systemd Gagal Start",
    "excerpt": "Alur cepat menemukan akar masalah status failed, port bentrok, dan error environment.",
    "category": "Troubleshooting",
    "level": "Beginner",
    "tags": [
      "Troubleshooting",
      "Systemd",
      "Linux"
    ],
    "date": "2026-12-15",
    "readTime": "5 mnt",
    "lang": "bash",
    "objectives": [
      "Membaca exit code dan pesan terakhir unit yang gagal.",
      "Mendeteksi bentrok port atau izin file EnvironmentFile.",
      "Memulihkan service tanpa menebak-nebak."
    ],
    "concept": "Mayoritas kegagalan service disebabkan empat hal: port sudah dipakai proses lain, file .env hilang/izin salah, path ExecStart keliru, atau binary crash karena dependensi hilang.",
    "syntax": "sudo systemctl status app.service\nsudo journalctl -u app.service -n 40",
    "code": "sudo systemctl status app.service --no-pager\nsudo journalctl -u app.service -n 50 --no-pager\nss -tulpn | grep 3000\nsudo systemd-analyze verify /etc/systemd/system/app.service",
    "explanation": "systemd-analyze verify memeriksa kesalahan sintaks dan path pada file unit sebelum dijalankan.",
    "output": "Status app.service, 50 baris log terakhir, pemilik port 3000, dan hasil verifikasi unit tampil sehingga sumber kegagalan start terlihat.",
    "usage": "Investigasi cepat saat bot atau API VPS berhenti merespons.",
    "mistake": "Me-reboot seluruh VPS tanpa membaca pesan error di journalctl terlebih dahulu.",
    "bestPractice": "Periksa status -> journalctl -> cek port -> uji jalankan binary manual sebagai user service.",
    "exercise": "Buat daftar 3 langkah verifikasi pertama saat status service menunjukkan status=203/EXEC.",
    "officialUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemd-analyze.html",
    "officialLabel": "systemd-analyze Manual",
    "youtubeUrl": "https://www.youtube.com/watch?v=Kzpm-rGAXos",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Systemd dan Journalctl",
      "Konfigurasi dan Hardening Unit Systemd",
      "Monitoring Proses, RAM, dan Zram"
    ]
  }),
  buildDoc({
    "id": "article:trb-2",
    "slug": "trb-ram-zram",
    "title": "Mengatasi RAM Penuh di Linux 8 GB",
    "excerpt": "Melacak proses boros memori, menghentikan daemon menganggur, dan mengecek kesehatan zram.",
    "category": "Troubleshooting",
    "level": "Intermediate",
    "tags": [
      "Troubleshooting",
      "RAM",
      "Zram"
    ],
    "date": "2026-12-16",
    "readTime": "5 mnt",
    "lang": "bash",
    "objectives": [
      "Menemukan proses penyebab tekanan RAM tinggi.",
      "Memverifikasi zram aktif dan rasio kompresinya.",
      "Mengurangi beban memori saat coding web dan Android."
    ],
    "concept": "Kombinasi tab browser berat, language server IDE, dan Gradle daemon cepat menghabiskan 8 GB RAM fisik. Mematikan daemon selesai pakai dan memastikan zram aktif menjaga laptop tetap gesit.",
    "syntax": "free -h\nzramctl\nps aux --sort=-%mem | head -n 8",
    "code": "free -h\nzramctl\nps -eo pid,comm,%mem --sort=-%mem | head -n 8\nswapon --show",
    "explanation": "swapon --show memastikan perangkat /dev/zram0 benar-benar terdaftar sebagai swap aktif.",
    "output": "Pemakaian RAM dan swap, tabel zram, 8 proses pemakai memori terbesar, dan status swap aktif tampil untuk analisis.",
    "usage": "Saat laptop melambat ketika membuka browser, editor, dan emulator/build.",
    "mistake": "Menutup proses kritis desktop tanpa mengecek PID dan nama binary terlebih dahulu.",
    "bestPractice": "Gunakan distro ringan, hentikan Gradle daemon setelah build, dan pantau kolom available pada free -h.",
    "exercise": "Catat sisa RAM available sebelum dan sesudah menutup tab browser berat atau build server.",
    "officialUrl": "https://wiki.archlinux.org/title/Zram",
    "officialLabel": "Arch Wiki: Zram",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Linux%20Zram%20Swap%20Optimization%20Chris%20Titus%20Tech",
    "youtubeChannel": "Chris Titus Tech",
    "relatedTopics": [
      "Monitoring Proses, RAM, dan Zram",
      "Setup JDK, Android SDK, dan Kotlin",
      "Package Manager dan Storage"
    ]
  }),
  buildDoc({
    "id": "article:trb-3",
    "slug": "trb-network-dns-tls",
    "title": "Troubleshooting Jaringan, DNS, dan TLS",
    "excerpt": "Diagnosa bertahap ketika domain tidak dapat diakses, 502 Bad Gateway, atau error sertifikat.",
    "category": "Troubleshooting",
    "level": "Advanced",
    "tags": [
      "Troubleshooting",
      "DNS",
      "TLS"
    ],
    "date": "2026-12-17",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Membedakan error DNS, port firewall, 502 proxy, dan sertifikat expired.",
      "Menguji TLS handshake langsung dari CLI.",
      "Memperbaiki akar masalah 502 Bad Gateway di Nginx."
    ],
    "concept": "502 Bad Gateway hampir selalu berarti Nginx sehat tetapi backend tujuan (misal 127.0.0.1:3000) mati atau beda port. Error sertifikat TLS disebabkan rantai tidak lengkap, domain salah, atau sertifikat kedaluwarsa.",
    "syntax": "dig domain +short\ncurl -vI https://domain\nsudo tail -n 30 /var/log/nginx/error.log",
    "code": "dig api.domain.com +short\ncurl -sS -I http://127.0.0.1:3000/health\nsudo tail -n 20 /var/log/nginx/error.log\nopenssl s_client -connect api.domain.com:443 -servername api.domain.com </dev/null 2>/dev/null | openssl x509 -noout -dates",
    "explanation": "Perintah openssl menampilkan tanggal mulai dan kedaluwarsa sertifikat TLS secara langsung tanpa browser.",
    "output": "IP DNS api.domain.com, respons /health lokal, 20 baris log error Nginx, dan tanggal berlaku sertifikat TLS tampil dalam satu alur diagnosa.",
    "usage": "Investigasi downtime website atau API setelah perubahan DNS/server.",
    "mistake": "Langsung mengubah konfigurasi DNS berulang kali padahal masalahnya ada di backend 127.0.0.1 mati.",
    "bestPractice": "Selalu uji backend lokal dulu (localhost), baru Nginx, baru domain publik dan TLS.",
    "exercise": "Cek tanggal masa berlaku sertifikat TLS satu domain aktif memakai perintah openssl di atas.",
    "officialUrl": "https://nginx.org/en/docs/debugging_log.html",
    "officialLabel": "Nginx Docs: Debugging Log",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Fix%20502%20Bad%20Gateway%20Nginx%20Troubleshooting",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Konfigurasi Nginx Reverse Proxy",
      "HTTP, HTTPS, dan TLS",
      "Diagnostik Jaringan dan Latensi"
    ]
  }),
  buildDoc({
    "id": "article:ref-1",
    "slug": "ref-ports-table",
    "title": "Referensi Port Jaringan Umum",
    "excerpt": "Tabel cepat nomor port standar TCP/UDP untuk remote, web, DNS, database, dan dev server.",
    "category": "Technical References",
    "level": "Beginner",
    "tags": [
      "Reference",
      "Ports",
      "Networking"
    ],
    "date": "2026-12-15",
    "readTime": "3 mnt",
    "lang": "text",
    "objectives": [
      "Mengenali rentang port well-known, registered, dan ephemeral.",
      "Menemukan nomor port standar layanan server tanpa mencari ulang."
    ],
    "concept": "Port 1 sampai 1023 adalah well-known ports. Port layanan backend internal disarankan memakai rentang di atas 1024 agar dapat berjalan tanpa hak root.",
    "syntax": "Port | Protokol | Layanan",
    "code": "22   | TCP      | SSH\n53   | UDP/TCP  | DNS\n80   | TCP      | HTTP\n443  | TCP/UDP  | HTTPS / QUIC\n3000 | TCP      | API / Backend Dev\n3306 | TCP      | MySQL / MariaDB\n5173 | TCP      | Vite Dev Server\n5432 | TCP      | PostgreSQL\n6379 | TCP      | Redis\n8080 | TCP      | HTTP Alternatif",
    "explanation": "Di balik reverse proxy, hanya port 80 dan 443 (serta 22 terbatas) yang umumnya terbuka ke internet.",
    "output": "Tabel referensi menampilkan port umum beserta protokol dan layanannya, dari SSH 22 sampai HTTP alternatif 8080.",
    "usage": "Rujukan saat menyusun aturan UFW, Nginx, dan audit Nmap lokal.",
    "mistake": "Menjalankan dua layanan berbeda pada port yang sama sehingga gagal bind (address already in use).",
    "bestPractice": "Simpan alokasi port internal VPS dalam satu catatan rapi agar tidak bentrok.",
    "exercise": "Cocokkan daftar port di atas dengan output ss -tulpn pada perangkat atau server Anda.",
    "officialUrl": "https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml",
    "officialLabel": "IANA Service Name & Port Registry",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Common%20Network%20Ports%20Explained%20PowerCert",
    "youtubeChannel": "PowerCert Animated Videos",
    "relatedTopics": [
      "DNS dan Port Layanan Penting",
      "Konfigurasi UFW Firewall",
      "Pengenalan Nmap (Lab Resmi)"
    ]
  }),
  buildDoc({
    "id": "article:ref-2",
    "slug": "ref-http-status",
    "title": "Referensi HTTP Status Codes",
    "excerpt": "Arti kode respons 2xx, 3xx, 4xx, dan 5xx beserta tindakan perbaikan umumnya.",
    "category": "Technical References",
    "level": "Intermediate",
    "tags": [
      "Reference",
      "HTTP",
      "API"
    ],
    "date": "2026-12-16",
    "readTime": "4 mnt",
    "lang": "text",
    "objectives": [
      "Membedakan kesalahan di sisi client (4xx) dan server (5xx).",
      "Memilih kode respons tepat ketika merancang REST API."
    ],
    "concept": "Kode status HTTP adalah kontrak komunikasi pertama antara server dan client sebelum body JSON dibaca.",
    "syntax": "2xx Sukses | 3xx Redirect | 4xx Error Client | 5xx Error Server",
    "code": "200 OK                    : Permintaan berhasil\n201 Created               : Resource baru berhasil dibuat\n204 No Content            : Berhasil tanpa isi body\n301 Moved Permanently     : Redirect permanen\n400 Bad Request           : Format input tidak valid\n401 Unauthorized          : Belum terautentikasi\n403 Forbidden             : Terautentikasi tapi tidak berhak\n404 Not Found             : Endpoint/resource tidak ada\n429 Too Many Requests     : Kena rate limit\n500 Internal Server Error : Error runtime backend\n502 Bad Gateway           : Reverse proxy gagal kontak upstream\n503 Service Unavailable   : Layanan sementara penuh/maintenance",
    "explanation": "Membedakan 401 (belum login) dan 403 (tidak punya izin) memperjelas logika redirect maupun pesan UI.",
    "output": "Daftar status code HTTP 2xx, 3xx, 4xx, dan 5xx tampil lengkap dengan arti singkatnya.",
    "usage": "Debugging fetch frontend, perancangan handler Axum, dan analisis access.log Nginx.",
    "mistake": "Mengirim 200 OK berisi { error: true } sehingga res.ok selalu lolos.",
    "bestPractice": "Kembalikan status kode HTTP akurat diikuti JSON pesan error yang konsisten.",
    "exercise": "Tentukan status kode yang tepat untuk: password salah, user biasa mengakses menu admin, dan payload JSON kurang field wajib.",
    "officialUrl": "https://httpwg.org/specs/rfc9110.html#status.codes",
    "officialLabel": "RFC 9110: HTTP Status Codes",
    "youtubeUrl": "https://www.youtube.com/results?search_query=HTTP%20Status%20Codes%20Explained%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "HTTP, HTTPS, dan TLS",
      "Fetch API dan AbortController",
      "Troubleshooting Jaringan, DNS, dan TLS"
    ]
  }),
  buildDoc({
    "id": "article:ref-3",
    "slug": "ref-chmod-regex",
    "title": "Referensi Oktal chmod dan Regex Cepat",
    "excerpt": "Ringkasan izin file Linux serta karakter pola regex paling sering dipakai di grep dan JS.",
    "category": "Technical References",
    "level": "Advanced",
    "tags": [
      "Reference",
      "chmod",
      "Regex"
    ],
    "date": "2026-12-17",
    "readTime": "4 mnt",
    "lang": "text",
    "objectives": [
      "Menerjemahkan angka chmod tanpa menghafal kombinasi acak.",
      "Membaca dan menulis pola regex dasar untuk log maupun validasi."
    ],
    "concept": "Izin chmod menjumlahkan 4 (r), 2 (w), 1 (x) untuk tiap kelompok. Regex mempermudah pencarian pola dinamis seperti IP, timestamp, atau kode error.",
    "syntax": "r=4 w=2 x=1 | ^ awal $ akhir \\d angka + satu atau lebih",
    "code": "chmod 600 : rw------- (kunci SSH, .env)\nchmod 644 : rw-r--r-- (file web, dokumen)\nchmod 700 : rwx------ (folder privat)\nchmod 755 : rwxr-xr-x (script, folder publik)\n\nRegex:\n^abc      : diawali abc\nxyz$      : diakhiri xyz\n[0-9]+    : satu atau lebih digit\n(foo|bar) : cocok foo atau bar\n\\bword\\b  : batas kata utuh",
    "explanation": "Pada JavaScript selalu berhati-hati dengan quantifier bersarang yang rawan ReDoS pada input panjang.",
    "output": "Tabel izin oktal chmod dan contoh pola regex tampil sebagai referensi cepat.",
    "usage": "Audit izin file VPS, parsing log pakai grep -E, dan validasi string.",
    "mistake": "Memakai titik . tanpa escape saat ingin mencari titik literal (contoh alamat IP).",
    "bestPractice": "Uji pola regex dengan input ekstrem (kosong dan sangat panjang) sebelum masuk kode produksi.",
    "exercise": "Tulis perintah grep -E untuk mencari baris yang mengandung HTTP status 4xx atau 5xx di access.log.",
    "officialUrl": "https://man7.org/linux/man-pages/man7/regex.7.html",
    "officialLabel": "Linux man-pages: regex",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Regex%20Crash%20Course%20Traversy%20Media",
    "youtubeChannel": "Traversy Media",
    "relatedTopics": [
      "Hak Akses chmod dan chown",
      "Pipes, Redirection, dan Text Processing",
      "Analisis Log Autentikasi VPS"
    ]
  }),
  buildDoc({
    "id": "article:cs-1",
    "slug": "cs-git-quick",
    "title": "Git Cheat Sheet",
    "excerpt": "Kumpulan perintah Git esensial untuk workflow harian, branch, undo aman, dan histori.",
    "category": "Cheat Sheets",
    "level": "Beginner",
    "tags": [
      "Cheat Sheet",
      "Git",
      "CLI"
    ],
    "date": "2026-12-15",
    "readTime": "3 mnt",
    "lang": "bash",
    "objectives": [
      "Mengingat kembali perintah Git harian dan rollback aman dalam hitungan detik."
    ],
    "concept": "Ringkasan satu halaman untuk memeriksa status, membuat commit, berpindah branch, dan membatalkan perubahan tanpa kehilangan histori.",
    "syntax": "status | diff | add | commit | push | pull | switch",
    "code": "git status\ngit diff\ngit add .\ngit commit -m \"pesan singkat\"\ngit push\ngit pull --rebase\ngit log --oneline -n 10\ngit switch -c fitur-baru\ngit restore nama_file",
    "explanation": "git restore mengembalikan perubahan yang belum di-commit pada satu file; git pull --rebase menjaga riwayat commit tetap lurus.",
    "output": "Ringkasan perintah Git dari cek status hingga restore tampil sebagai referensi cepat satu halaman.",
    "usage": "Rujukan cepat di samping terminal saat mengelola repo.",
    "mistake": "Memakai git push --force di branch utama yang sedang dipakai bersama.",
    "bestPractice": "Gunakan git restore --staged file untuk mengeluarkan file dari staging tanpa menghapus isi editannya.",
    "exercise": "Jalankan git log --oneline -n 5 di repository project Anda untuk meninjau pesan commit terbaru.",
    "officialUrl": "https://git-scm.com/docs",
    "officialLabel": "Git Reference",
    "youtubeUrl": "https://www.youtube.com/watch?v=vA5TTz6BXhY",
    "youtubeChannel": "Traversy Media",
    "relatedTopics": [
      "Alur Kerja Git dan GitHub Dasar",
      "Linux CLI Cheat Sheet",
      "Membuat Aplikasi React dengan Vite"
    ]
  }),
  buildDoc({
    "id": "article:cs-2",
    "slug": "cs-linux-quick",
    "title": "Linux CLI Cheat Sheet",
    "excerpt": "Perintah cepat navigasi, pencarian teks, monitoring proses, jaringan, dan systemd.",
    "category": "Cheat Sheets",
    "level": "Intermediate",
    "tags": [
      "Cheat Sheet",
      "Linux",
      "CLI"
    ],
    "date": "2026-12-16",
    "readTime": "3 mnt",
    "lang": "bash",
    "objectives": [
      "Menemukan perintah admin Linux paling sering dipakai secara instan."
    ],
    "concept": "Referensi padat untuk operasional harian workstation EndeavourOS maupun Ubuntu VPS.",
    "syntax": "ls | grep | find | free | df | ss | journalctl",
    "code": "ls -lah\ngrep -rn \"kata\" src/\nfind . -name \"*.js\" -maxdepth 4\ndf -h\nfree -h\nzramctl\nss -tulpn\nsudo systemctl status app.service --no-pager\nsudo journalctl -u app.service -n 30 --no-pager",
    "explanation": "Opsi -maxdepth 4 mencegah find menelusuri folder dalam seperti node_modules bila dikombinasikan dengan filter path.",
    "output": "Ringkasan perintah Linux untuk file, teks, resource, socket, systemd, dan journal tampil sebagai referensi satu halaman.",
    "usage": "Debugging server, audit cepat resource, dan pencarian file.",
    "mistake": "Salah mengetik path absolut pada perintah penghapusan atau pemindahan.",
    "bestPractice": "Gunakan Tab autocomplete dan history search Ctrl+R di Zsh/Bash.",
    "exercise": "Coba pintasan Ctrl+R lalu ketik journalctl untuk memanggil perintah log terakhir tanpa mengetik ulang.",
    "officialUrl": "https://man7.org/linux/man-pages/",
    "officialLabel": "Linux man-pages Index",
    "youtubeUrl": "https://www.youtube.com/watch?v=LnKoncbQBsM",
    "youtubeChannel": "Travis Media",
    "relatedTopics": [
      "Navigasi dan Manajemen File",
      "Systemd dan Journalctl",
      "Git Cheat Sheet"
    ]
  }),
  buildDoc({
    "id": "article:cs-3",
    "slug": "cs-rust-kotlin-quick",
    "title": "Rust Cargo dan Kotlin Gradle Cheat Sheet",
    "excerpt": "Perintah build, check, lint, test, dan release cepat untuk Rust serta Kotlin Android.",
    "category": "Cheat Sheets",
    "level": "Advanced",
    "tags": [
      "Cheat Sheet",
      "Rust",
      "Kotlin"
    ],
    "date": "2026-12-17",
    "readTime": "3 mnt",
    "lang": "bash",
    "objectives": [
      "Mempercepat siklus compile, lint, dan release pada project backend Rust dan Android Kotlin."
    ],
    "concept": "Ringkasan perintah Cargo dan Gradle yang paling sering dipakai saat membangun aplikasi lintas backend dan mobile.",
    "syntax": "cargo check | clippy | test | build --release",
    "code": "cargo check\ncargo clippy\ncargo test\ncargo build --release\n\n./gradlew assembleDebug\n./gradlew testDebugUnitTest\n./gradlew --stop",
    "explanation": "Gunakan cargo check dan clippy sebelum build release; jalankan ./gradlew --stop setelah selesai di laptop 8 GB RAM.",
    "output": "Daftar perintah Cargo dan Gradle untuk pengecekan, pengujian, build release, serta penghentian daemon tampil ringkas.",
    "usage": "Workflow pengembangan backend Rust Axum dan aplikasi Android Kotlin.",
    "mistake": "Lupa menjalankan cargo test atau clippy sebelum menyalin binary ke VPS.",
    "bestPractice": "Pastikan tidak ada warning penting dari clippy dan periksa ukuran binary release setelah compile.",
    "exercise": "Jalankan cargo check dan cargo fmt --check di salah satu project Rust lokal Anda.",
    "officialUrl": "https://doc.rust-lang.org/cargo/commands/",
    "officialLabel": "Cargo Commands Reference",
    "youtubeUrl": "https://www.youtube.com/watch?v=0y6RKiIk6cs",
    "youtubeChannel": "Let's Get Rusty",
    "relatedTopics": [
      "Pengenalan Rust dan Cargo",
      "Setup JDK, Android SDK, dan Kotlin",
      "Axum API, Testing, dan Produksi"
    ]
  }),
  buildDoc({
    "id": "article:tut-4",
    "slug": "tut-vitest-unit-test",
    "title": "Unit Testing Frontend dengan Vitest",
    "excerpt": "Menulis test cepat untuk utilitas dan komponen React memakai Vitest.",
    "category": "Programming Tutorials",
    "level": "Intermediate",
    "tags": [
      "Testing",
      "Vitest",
      "JavaScript"
    ],
    "date": "2026-12-18",
    "readTime": "6 mnt",
    "lang": "js",
    "objectives": [
      "Memasang dan menjalankan Vitest pada project berbasis Vite.",
      "Menguji fungsi murni memakai describe, it, dan expect.",
      "Menentukan kasus normal, batas, dan input kosong dalam test."
    ],
    "concept": "Vitest memakai pipeline transform Vite sehingga alias, ES Modules, dan JSX dapat diuji tanpa konfigurasi Babel terpisah. Test berjalan cepat di Node dan dapat mensimulasikan DOM dengan jsdom bila dibutuhkan.",
    "syntax": "npm install -D vitest\nnpx vitest run",
    "code": "import { describe, expect, it } from \"vitest\";\n\nconst slugify = (text) =>\n  text.trim().toLowerCase().replace(/[^a-z0-9]+/g, \"-\").replace(/^-|-$/g, \"\");\n\ndescribe(\"slugify\", () => {\n  it(\"mengubah judul menjadi slug huruf kecil\", () => {\n    expect(slugify(\"CSS Box Model\")).toBe(\"css-box-model\");\n  });\n\n  it(\"menggabungkan spasi berulang\", () => {\n    expect(slugify(\"  Rust   Ownership  \")).toBe(\"rust-ownership\");\n  });\n\n  it(\"mengembalikan string kosong untuk input kosong\", () => {\n    expect(slugify(\"\")).toBe(\"\");\n  });\n});",
    "explanation": "describe mengelompokkan test untuk satu fungsi. Setiap it memeriksa satu perilaku spesifik dengan expect sehingga kegagalan langsung menunjuk kasus yang rusak.",
    "output": "PASS src/slugify.test.js\n  slugify\n    OK mengubah judul menjadi slug huruf kecil\n    OK menggabungkan spasi berulang\n    OK mengembalikan string kosong untuk input kosong\n\nTests  3 passed (3)",
    "usage": "Mengunci perilaku formatter, validator, dan reducer sebelum melakukan refactor.",
    "mistake": "Menulis test yang saling bergantung pada urutan eksekusi atau memanggil jaringan sungguhan tanpa mock.",
    "bestPractice": "Uji satu perilaku per test, beri nama yang menjelaskan ekspektasi, dan jalankan vitest di CI.",
    "exercise": "Tambahkan test untuk memastikan slugify menghapus tanda baca dan tidak menyisakan tanda hubung di awal atau akhir.",
    "officialUrl": "https://vitest.dev/guide/",
    "officialLabel": "Vitest Guide",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Vitest%20React%20unit%20testing%20tutorial",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Membuat Aplikasi React dengan Vite",
      "Alur Kerja Git dan GitHub Dasar",
      "Refactor Komponen dan Code Splitting React"
    ]
  }),
  buildDoc({
    "id": "article:tut-5",
    "slug": "tut-refactor-code-splitting-react",
    "title": "Refactor Komponen dan Code Splitting React",
    "excerpt": "Memecah halaman berat dengan React.lazy dan Suspense agar bundle awal tetap ringan.",
    "category": "Programming Tutorials",
    "level": "Intermediate",
    "tags": [
      "React",
      "Code Splitting",
      "Performance"
    ],
    "date": "2026-12-19",
    "readTime": "6 mnt",
    "lang": "jsx",
    "objectives": [
      "Memisahkan komponen berat menjadi file yang dimuat dinamis.",
      "Membungkus komponen lazy dengan Suspense dan fallback loading.",
      "Membaca ukuran chunk hasil build untuk memverifikasi pemisahan."
    ],
    "concept": "Bundler menggabungkan semua import statis ke bundle awal. React.lazy dengan dynamic import menunda pengunduhan komponen sampai pertama kali dibutuhkan sehingga waktu muat halaman awal lebih cepat.",
    "syntax": "const Panel = lazy(() => import(\"./Panel.jsx\"));\n<Suspense fallback={<p>Memuat...</p>}><Panel /></Suspense>",
    "code": "import { lazy, Suspense, useState } from \"react\";\n\nconst AnalyticsPanel = lazy(() => import(\"./AnalyticsPanel.jsx\"));\n\nexport default function App() {\n  const [open, setOpen] = useState(false);\n  return (\n    <main>\n      <button type=\"button\" onClick={() => setOpen(true)}>\n        Buka Analytics\n      </button>\n      {open && (\n        <Suspense fallback={<p>Memuat analytics...</p>}>\n          <AnalyticsPanel />\n        </Suspense>\n      )}\n    </main>\n  );\n}",
    "explanation": "Selama chunk AnalyticsPanel belum selesai diunduh, Suspense menampilkan fallback. Setelah selesai, komponen dirender dan baru diunduh saat pengguna menekan tombol.",
    "output": "Tombol 'Buka Analytics' tampil lebih dulu; setelah diklik muncul teks 'Memuat analytics...' lalu panel grafik dimuat.",
    "usage": "Dashboard dengan halaman grafik berat, halaman admin, editor kode, dan modal berisi library besar.",
    "mistake": "Membungkus komponen kecil yang dipakai di layar pertama dengan lazy sehingga justru menambah waterfall request.",
    "bestPractice": "Lazy-load batas route atau panel yang jarang dibuka, sediakan fallback sesuai ukuran konten, dan periksa output chunk saat build.",
    "exercise": "Pindahkan satu halaman pengaturan ke file terpisah lalu muat dengan lazy saat menu Pengaturan dipilih.",
    "officialUrl": "https://react.dev/reference/react/lazy",
    "officialLabel": "React Docs: lazy",
    "youtubeUrl": "https://www.youtube.com/results?search_query=React%20lazy%20Suspense%20code%20splitting%20tutorial",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Membuat Aplikasi React dengan Vite",
      "Unit Testing Frontend dengan Vitest",
      "Integrasi Frontend React dan Backend Rust Axum"
    ]
  }),
  buildDoc({
    "id": "article:inst-4",
    "slug": "inst-postgresql-redis-ubuntu",
    "title": "Install PostgreSQL dan Redis di Ubuntu VPS",
    "excerpt": "Memasang database PostgreSQL dan cache Redis, lalu memastikan layanannya aktif.",
    "category": "Installation Guides",
    "level": "Intermediate",
    "tags": [
      "PostgreSQL",
      "Redis",
      "Ubuntu"
    ],
    "date": "2026-12-20",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Memasang PostgreSQL dan Redis dari repositori resmi Ubuntu.",
      "Mengaktifkan kedua service agar berjalan otomatis saat boot.",
      "Memverifikasi port database hanya mendengarkan alamat lokal."
    ],
    "concept": "PostgreSQL menyimpan data relasional secara persisten, sedangkan Redis menyimpan data sementara di memori untuk cache dan antrean. Keduanya berjalan sebagai service systemd dan secara default hanya mendengarkan alamat lokal.",
    "syntax": "sudo apt install -y postgresql redis-server\nsudo systemctl enable --now postgresql redis-server",
    "code": "sudo apt update\nsudo apt install -y postgresql redis-server\nsudo systemctl enable --now postgresql redis-server\nsudo systemctl is-active postgresql redis-server\npsql --version\nredis-cli ping\nss -tulpn | grep -E ':(5432|6379)'",
    "explanation": "systemctl is-active memastikan kedua service berstatus active. redis-cli ping mengembalikan PONG bila Redis merespons, dan ss memastikan port 5432 serta 6379 hanya mendengarkan alamat yang diinginkan.",
    "output": "active\nactive\npsql (PostgreSQL) 16.4\nPONG\ntcp LISTEN 127.0.0.1:5432\ntcp LISTEN 127.0.0.1:6379",
    "usage": "Backend Rust Axum atau Go yang membutuhkan database relasional dan cache sesi.",
    "mistake": "Mengubah bind address PostgreSQL atau Redis ke 0.0.0.0 dan membuka port ke internet tanpa TLS maupun kata sandi kuat.",
    "bestPractice": "Biarkan layanan mendengarkan 127.0.0.1, gunakan kata sandi kuat di .env, dan akses dari luar lewat SSH tunnel.",
    "exercise": "Masuk ke psql sebagai user postgres, buat database bernama sigma_docs, lalu periksa daftar database dengan perintah \\l.",
    "officialUrl": "https://www.postgresql.org/docs/current/tutorial-install.html",
    "officialLabel": "PostgreSQL: Installation",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Install%20PostgreSQL%20Redis%20Ubuntu%20VPS",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Konfigurasi Nginx Reverse Proxy",
      "Konfigurasi dan Hardening Unit Systemd",
      "Referensi Port Jaringan Umum"
    ]
  }),
  buildDoc({
    "id": "article:inst-5",
    "slug": "inst-docker-compose-ubuntu",
    "title": "Install Docker Engine dan Compose di Ubuntu",
    "excerpt": "Menyiapkan Docker dan plugin Compose untuk menjalankan layanan dalam container.",
    "category": "Installation Guides",
    "level": "Intermediate",
    "tags": [
      "Docker",
      "Compose",
      "Ubuntu"
    ],
    "date": "2026-12-21",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Memasang Docker Engine dan plugin Docker Compose di Ubuntu.",
      "Menjalankan service Docker otomatis saat boot.",
      "Memverifikasi instalasi container memakai image hello-world."
    ],
    "concept": "Docker mengisolasi aplikasi beserta dependensinya dalam container yang berbagi kernel host. Plugin Docker Compose mendefinisikan beberapa service, network, dan volume dalam satu file YAML sehingga lingkungan lokal dan VPS lebih mudah direplikasi.",
    "syntax": "docker --version\ndocker compose version\ndocker run --rm hello-world",
    "code": "sudo apt update\nsudo apt install -y docker.io docker-compose-v2\nsudo systemctl enable --now docker\ndocker --version\ndocker compose version\ndocker run --rm hello-world",
    "explanation": "Setelah paket terpasang, service docker diaktifkan dan dijalankan. Perintah docker run mengunduh image hello-world, menjalankan container sementara, lalu menghapusnya setelah selesai.",
    "output": "Docker version 27.3.1, build ce12230\nDocker Compose version v2.29.7\nHello from Docker!\nThis message shows that your installation appears to be working correctly.",
    "usage": "Menjalankan Nginx, database, dan backend API dalam satu compose.yaml di VPS maupun laptop.",
    "mistake": "Menjalankan container produksi dengan akses ke /var/run/docker.sock atau membuka port database ke host tanpa firewall.",
    "bestPractice": "Gunakan volume bernama untuk data persisten, ikat port ke 127.0.0.1:port:port, dan pin versi image di compose.yaml.",
    "exercise": "Buat compose.yaml berisi service nginx dengan volume HTML statis dan port 8080:80, lalu jalankan docker compose up -d.",
    "officialUrl": "https://docs.docker.com/engine/install/ubuntu/",
    "officialLabel": "Docker Docs: Install on Ubuntu",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Docker%20Compose%20Ubuntu%20tutorial",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "Konfigurasi Nginx Reverse Proxy",
      "Install PostgreSQL dan Redis di Ubuntu VPS",
      "Konfigurasi dan Hardening Unit Systemd"
    ]
  }),
  buildDoc({
    "id": "article:cfg-4",
    "slug": "cfg-nginx-certbot-https",
    "title": "Konfigurasi HTTPS Nginx dengan Certbot",
    "excerpt": "Menerbitkan dan memperbarui sertifikat Let's Encrypt untuk domain yang dilayani Nginx.",
    "category": "Configuration Guides",
    "level": "Intermediate",
    "tags": [
      "Nginx",
      "HTTPS",
      "Certbot"
    ],
    "date": "2026-12-22",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Memasang plugin Certbot untuk Nginx.",
      "Menerbitkan sertifikat TLS dan mengaktifkan redirect HTTP ke HTTPS.",
      "Menguji pembaruan sertifikat otomatis memakai dry-run."
    ],
    "concept": "Let's Encrypt menerbitkan sertifikat TLS gratis melalui validasi ACME. Plugin Nginx milik Certbot otomatis menambahkan blok server port 443, mengalihkan HTTP ke HTTPS, dan memasang timer pembaruan sertifikat.",
    "syntax": "sudo certbot --nginx -d domain.com -d www.domain.com",
    "code": "sudo apt install -y certbot python3-certbot-nginx\nsudo nginx -t\nsudo certbot --nginx -d api.domain.com --redirect -m admin@domain.com --agree-tos --no-eff-email\nsudo certbot renew --dry-run\nsudo systemctl list-timers | grep certbot",
    "explanation": "Flag --redirect membuat Certbot menambahkan pengalihan 301 dari port 80 ke 443. Perintah renew --dry-run menguji pembaruan otomatis tanpa benar-benar mengganti sertifikat.",
    "output": "Successfully deployed certificate for api.domain.com to /etc/nginx/sites-enabled/api.conf\nCongratulations! You have successfully enabled HTTPS on https://api.domain.com\nSimulating renewal of an existing certificate ... succeeded",
    "usage": "Mengamankan API Rust Axum, dashboard React, dan situs statis di VPS yang sama.",
    "mistake": "Menjalankan Certbot sebelum DNS A domain mengarah ke IP VPS atau sebelum Nginx lolos nginx -t.",
    "bestPractice": "Pastikan port 80 dan 443 terbuka di UFW, gunakan email aktif, dan uji pembaruan berkala dengan --dry-run.",
    "exercise": "Terbitkan sertifikat untuk satu subdomain milikmu lalu pastikan http:// otomatis dialihkan ke https:// dengan curl -I.",
    "officialUrl": "https://certbot.eff.org/instructions",
    "officialLabel": "Certbot Instructions",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Nginx%20Certbot%20HTTPS%20Let's%20Encrypt%20tutorial",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "Konfigurasi Nginx Reverse Proxy",
      "HTTP, HTTPS, dan TLS",
      "Troubleshooting Jaringan, DNS, dan TLS"
    ]
  }),
  buildDoc({
    "id": "article:cfg-5",
    "slug": "cfg-nginx-security-headers-ratelimit",
    "title": "Rate Limit dan Header Keamanan Nginx",
    "excerpt": "Membatasi request berlebih dan menambahkan header proteksi dasar pada respons Nginx.",
    "category": "Configuration Guides",
    "level": "Advanced",
    "tags": [
      "Nginx",
      "Security",
      "Rate Limit"
    ],
    "date": "2026-12-23",
    "readTime": "7 mnt",
    "lang": "nginx",
    "objectives": [
      "Mendefinisikan zona limit_req berdasarkan alamat IP klien.",
      "Menerapkan limit_req dengan burst dan status 429 pada endpoint API.",
      "Menambahkan header keamanan dasar pada respons."
    ],
    "concept": "limit_req_zone menyimpan penghitung request per alamat IP di memori bersama. Zona ini dipakai pada location dengan limit_req burst agar lonjakan wajar tetap dilayani tetapi banjir request berulang mendapat 429 atau 503.",
    "syntax": "limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;",
    "code": "limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;\n\nserver {\n    listen 443 ssl;\n    server_name api.domain.com;\n\n    add_header X-Content-Type-Options nosniff always;\n    add_header X-Frame-Options DENY always;\n    add_header Referrer-Policy strict-origin-when-cross-origin always;\n\n    location /api/ {\n        limit_req zone=api_limit burst=20 nodelay;\n        limit_req_status 429;\n        proxy_pass http://127.0.0.1:3000;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n    }\n}",
    "explanation": "burst=20 nodelay mengizinkan hingga 20 request tambahan dalam antrean tanpa menunda yang masih dalam batas. Header add_header with always memastikan header tetap terkirim pada respons error.",
    "output": "Request normal ke /api/ mendapat 200; lonjakan di luar burst menerima HTTP 429. Respons menyertakan X-Content-Type-Options, X-Frame-Options, dan Referrer-Policy.",
    "usage": "Melindungi endpoint login, pencarian, dan API publik dari brute force ringan serta clickjacking.",
    "mistake": "Mendefinisikan limit_req_zone di dalam blok server sehingga konfigurasi ditolak karena zona wajib berada di konteks http.",
    "bestPractice": "Letakkan header keamanan di include terpisah, uji nginx -t sebelum reload, dan sesuaikan rate dengan pola trafik nyata.",
    "exercise": "Tambahkan limit_req untuk location /login dengan rate 5r/s dan burst 10, lalu uji request berulang memakai curl hingga mendapat status 429.",
    "officialUrl": "https://nginx.org/en/docs/http/ngx_http_limit_req_module.html",
    "officialLabel": "Nginx Docs: limit_req",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Nginx%20rate%20limiting%20security%20headers%20tutorial",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "Konfigurasi Nginx Reverse Proxy",
      "Konfigurasi HTTPS Nginx dengan Certbot",
      "Keamanan Jaringan dan Firewalling"
    ]
  }),
  buildDoc({
    "id": "article:trb-4",
    "slug": "trb-port-already-in-use",
    "title": "Mengatasi Port Already in Use di Linux",
    "excerpt": "Menemukan proses yang menahan port 3000 atau 8080 lalu menghentikannya dengan aman.",
    "category": "Troubleshooting",
    "level": "Beginner",
    "tags": [
      "Linux",
      "Port",
      "Troubleshooting"
    ],
    "date": "2026-12-18",
    "readTime": "5 mnt",
    "lang": "bash",
    "objectives": [
      "Menemukan PID proses yang menahan port tertentu.",
      "Menghentikan proses pemakai port tanpa mematikan proses lain.",
      "Memastikan port kembali bebas setelah proses berhenti."
    ],
    "concept": "Setiap socket TCP yang LISTEN terikat pada pasangan alamat dan port. Bila proses baru mencoba bind ke pasangan yang sama tanpa opsi reuse, kernel menolak dengan error Address already in use.",
    "syntax": "ss -tulpn | grep :3000\nsudo lsof -i :3000",
    "code": "ss -tulpn | grep ':3000'\nsudo lsof -i :3000\nsudo fuser -v 3000/tcp\nsudo kill 12345\nss -tulpn | grep ':3000' || echo \"Port 3000 sudah bebas\"",
    "explanation": "ss dan lsof menunjukkan PID serta nama proses pemegang port. fuser -v menampilkan user pemilik proses sebelum sinyal kill dikirim ke PID tersebut.",
    "output": "tcp LISTEN 0 128 127.0.0.1:3000 0.0.0.0:* users:((\"node\",pid=12345,fd=21))\nCOMMAND PID USER FD TYPE DEVICE SIZE/OFF NODE NAME\nnode 12345 user 21u IPv4 ... TCP 127.0.0.1:3000 (LISTEN)\nPort 3000 sudah bebas",
    "usage": "Saat Vite dev server, backend Axum, atau service systemd gagal start karena port terpakai instance lama.",
    "mistake": "Membunuh semua proses node dengan pkill -f node sehingga editor atau tooling lain ikut berhenti.",
    "bestPractice": "Periksa PID pemilik port, hentikan lewat systemctl stop bila service, dan pakai kill -TERM sebelum kill -9.",
    "exercise": "Jalankan server sementara di port 8080, cari PID-nya dengan ss atau lsof, hentikan prosesnya, dan buktikan port kembali bebas.",
    "officialUrl": "https://man7.org/linux/man-pages/man8/ss.8.html",
    "officialLabel": "Linux man-pages: ss",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Linux%20port%20already%20in%20use%20ss%20lsof%20fix",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Referensi Port Jaringan Umum",
      "Systemd dan Journalctl",
      "Mengatasi Service Systemd Gagal Start"
    ]
  }),
  buildDoc({
    "id": "article:trb-5",
    "slug": "trb-vite-build-memory",
    "title": "Mengatasi Build Vite Gagal atau Kehabisan Memori",
    "excerpt": "Membersihkan cache, menaikkan batas heap Node, dan membangun ulang dengan dependensi bersih.",
    "category": "Troubleshooting",
    "level": "Intermediate",
    "tags": [
      "Vite",
      "Node.js",
      "Memory"
    ],
    "date": "2026-12-19",
    "readTime": "5 mnt",
    "lang": "bash",
    "objectives": [
      "Mengenali gejala JavaScript heap out of memory saat build.",
      "Memasang ulang dependensi secara bersih dengan npm ci.",
      "Mengatur batas heap Node sesuai kapasitas RAM."
    ],
    "concept": "Build produksi Vite menjalankan bundler di Node.js dengan batas heap default. Saat proyek membesar atau banyak tab browser terbuka di RAM 8 GB, proses bisa berhenti dengan JavaScript heap out of memory.",
    "syntax": "NODE_OPTIONS=--max-old-space-size=3072 npm run build",
    "code": "free -h\nrm -rf node_modules dist\nnpm ci\nNODE_OPTIONS=--max-old-space-size=3072 npm run build\ndu -sh dist",
    "explanation": "npm ci memasang dependensi tepat sesuai package-lock.json sehingga cache lama tidak terbawa. Batas heap 3072 MB memberi ruang lebih saat proses build berjalan.",
    "output": "vite v8.x building for production...\ntransform modules selesai\ndist/index.html 0.48 kB\ndist/assets/index-xxxx.js 245.10 kB\n1.25M dist",
    "usage": "Deploy manual ke VPS, build CI yang gagal dengan exit code 134, atau build lambat setelah menambah banyak rute.",
    "mistake": "Menghapus package-lock.json sehingga versi dependensi berubah bebas dan error build sulit direproduksi.",
    "bestPractice": "Tutup aplikasi berat sebelum build, simpan lockfile di Git, dan atur NODE_OPTIONS hanya secukupnya.",
    "exercise": "Catat pemakaian RAM available, jalankan build dengan batas heap 2048m, lalu bandingkan waktunya dengan build tanpa batas heap.",
    "officialUrl": "https://vite.dev/guide/build.html",
    "officialLabel": "Vite: Building for Production",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Vite%20build%20out%20of%20memory%20Node%20heap%20fix",
    "youtubeChannel": "Traversy Media",
    "relatedTopics": [
      "Membuat Aplikasi React dengan Vite",
      "Mengatasi RAM Penuh di Linux 8 GB",
      "Unit Testing Frontend dengan Vitest"
    ]
  }),
  buildDoc({
    "id": "article:ref-4",
    "slug": "ref-http-methods-headers",
    "title": "Referensi HTTP Methods dan Header API",
    "excerpt": "Ringkasan method REST, status penting, dan header request maupun response yang sering dipakai.",
    "category": "Technical References",
    "level": "Intermediate",
    "tags": [
      "HTTP",
      "REST",
      "API"
    ],
    "date": "2026-12-20",
    "readTime": "6 mnt",
    "lang": "http",
    "objectives": [
      "Membedakan method GET, POST, PUT, PATCH, dan DELETE.",
      "Mengenali header request penting untuk autentikasi dan tipe konten.",
      "Memahami header response untuk caching dan retry."
    ],
    "concept": "HTTP memakai method untuk menyatakan maksud operasi dan header untuk membawa metadata negosiasi. Method GET seharusnya aman tanpa efek samping, sedangkan POST dan PATCH mengubah state di server.",
    "syntax": "GET /docs?limit=10 HTTP/1.1\nAccept: application/json",
    "code": "GET    /docs          : ambil daftar, aman diulang\nGET    /docs/{slug}   : ambil satu resource\nPOST   /docs          : buat resource baru\nPATCH  /docs/{id}     : ubah sebagian field\nPUT    /docs/{id}     : ganti seluruh representasi\nDELETE /docs/{id}     : hapus resource\n\nRequest headers penting:\nContent-Type: application/json\nAuthorization: Bearer token_rahasia\nAccept: application/json\nIf-None-Match: \"etag-lama\"\n\nResponse headers penting:\nContent-Type: application/json; charset=utf-8\nCache-Control: public, max-age=300\nETag: \"abc123\"\nRetry-After: 60",
    "explanation": "PATCH hanya mengirim field yang berubah, sedangkan PUT mengganti keseluruhan representasi resource. Header Cache-Control dan ETag dipakai klien untuk caching.",
    "output": "Referensi menampilkan perbedaan method GET, POST, PATCH, PUT, DELETE beserta header request dan response penting.",
    "usage": "Merancang endpoint Axum atau ASP.NET, menulis dokumentasi API, dan membaca request di DevTools.",
    "mistake": "Memakai GET untuk operasi yang mengubah data sehingga crawler atau prefetch bisa memicu perubahan tanpa sengaja.",
    "bestPractice": "Gunakan kata benda jamak untuk path, status code yang akurat, dan konsisten mengembalikan JSON.",
    "exercise": "Tulis rancangan method dan path untuk resource artikel: daftar, detail, buat, ubah judul saja, dan hapus.",
    "officialUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "officialLabel": "RFC 9110: HTTP Semantics",
    "youtubeUrl": "https://www.youtube.com/results?search_query=HTTP%20methods%20headers%20REST%20API%20explained",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Referensi HTTP Status Codes",
      "HTTP, HTTPS, dan TLS",
      "Fetch API dan AbortController"
    ]
  }),
  buildDoc({
    "id": "article:ref-5",
    "slug": "ref-package-manager-linux",
    "title": "Referensi Manajemen Paket Linux (apt, pacman, dnf)",
    "excerpt": "Tabel padanan perintah update, install, hapus, dan pencarian paket di tiga distro populer.",
    "category": "Technical References",
    "level": "Beginner",
    "tags": [
      "Linux",
      "apt",
      "pacman"
    ],
    "date": "2026-12-21",
    "readTime": "5 mnt",
    "lang": "bash",
    "objectives": [
      "Memetakan perintah setara antara apt, pacman, dan dnf.",
      "Memahami kebijakan sinkronisasi indeks dan upgrade tiap distro.",
      "Menghapus paket beserta dependensi yang tidak lagi dibutuhkan."
    ],
    "concept": "Package manager menyimpan basis data paket terpasang dan repositori remote berisi metadata dependensi. Perbedaan utama terletak pada nama perintah dan kebijakan sinkronisasi indeks.",
    "syntax": "sudo apt update && sudo apt upgrade\nsudo pacman -Syu\nsudo dnf upgrade",
    "code": "Tugas              : apt (Ubuntu/Debian)      | pacman (Arch/EndeavourOS) | dnf (Fedora)\nUpdate indeks      : sudo apt update           | sudo pacman -Sy          | sudo dnf check-update\nUpgrade sistem     : sudo apt upgrade          | sudo pacman -Syu         | sudo dnf upgrade\nInstall paket      : sudo apt install git      | sudo pacman -S git       | sudo dnf install git\nHapus paket        : sudo apt remove git       | sudo pacman -R git       | sudo dnf remove git\nHapus + dependensi : sudo apt autoremove       | sudo pacman -Rns git     | sudo dnf autoremove\nCari paket         : apt search ripgrep        | pacman -Ss ripgrep       | dnf search ripgrep\nInfo paket         : apt show ripgrep          | pacman -Si ripgrep       | dnf info ripgrep\nDaftar terpasang   : apt list --installed      | pacman -Q                | dnf list installed\nBersihkan cache    : sudo apt clean            | sudo pacman -Sc          | sudo dnf clean all",
    "explanation": "Di Arch dan EndeavourOS, jangan menjalankan pacman -Sy diikuti install terpisah karena dapat menyebabkan partial upgrade. Selalu gunakan -Syu untuk sinkronisasi dan upgrade sekaligus.",
    "output": "Tabel padanan perintah manajemen paket untuk apt, pacman, dan dnf tampil lengkap.",
    "usage": "Referensi cepat saat berpindah antara laptop EndeavourOS dan VPS Ubuntu.",
    "mistake": "Menjalankan apt upgrade tanpa update terlebih dahulu atau pacman -Sy tanpa -u sehingga versi library tidak sinkron.",
    "bestPractice": "Baca daftar paket yang akan dihapus sebelum konfirmasi dan hindari mencampur repositori pihak ketiga yang tidak tepercaya.",
    "exercise": "Cari paket ripgrep di distro yang kamu pakai, lihat informasinya, lalu pasang dan cek versinya.",
    "officialUrl": "https://wiki.archlinux.org/title/Pacman",
    "officialLabel": "Arch Wiki: Pacman",
    "youtubeUrl": "https://www.youtube.com/results?search_query=apt%20pacman%20dnf%20package%20manager%20comparison",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Package Manager dan Storage (pacman, apt, df, du)",
      "Install Rust dan Cargo di Linux",
      "Install Node.js LTS dan npm di Linux"
    ]
  }),
  buildDoc({
    "id": "article:cs-4",
    "slug": "cs-flexbox-grid-cheatsheet",
    "title": "CSS Flexbox dan Grid Cheat Sheet",
    "excerpt": "Pola properti container dan item untuk Flexbox satu dimensi maupun Grid dua dimensi.",
    "category": "Cheat Sheets",
    "level": "Intermediate",
    "tags": [
      "CSS",
      "Flexbox",
      "Grid"
    ],
    "date": "2026-12-22",
    "readTime": "5 mnt",
    "lang": "css",
    "objectives": [
      "Mengingat properti utama container dan item Flexbox.",
      "Mengingat pola Grid untuk layout kartu responsif.",
      "Memilih Flexbox atau Grid sesuai kebutuhan dimensi layout."
    ],
    "concept": "Flexbox mengatur distribusi anak pada satu sumbu, sedangkan Grid mengatur baris dan kolom sekaligus. Menghafal beberapa properti container utama cukup untuk sebagian besar layout UI.",
    "syntax": ".container { display: flex | grid; gap: 16px; }",
    "code": "Flexbox container:\ndisplay: flex\nflex-direction: row | column\nflex-wrap: wrap\njustify-content: flex-start | center | space-between\nalign-items: stretch | center | flex-start\ngap: 12px\n\nFlexbox item:\nflex: 1 1 240px\nflex-grow: 1\nflex-shrink: 0\nalign-self: center\nmin-width: 0\n\nGrid container:\ndisplay: grid\ngrid-template-columns: repeat(auto-fill, minmax(260px, 1fr))\ngrid-template-rows: auto 1fr auto\ngap: 16px\nplace-items: center\n\nGrid item:\ngrid-column: span 2\ngrid-row: 1 / 3\njustify-self: end\nalign-self: start",
    "explanation": "repeat(auto-fill, minmax(260px, 1fr)) membuat kartu minimal 260px dan menambah kolom otomatis saat ruang mencukupi. min-width: 0 pada item flex mencegah overflow teks panjang.",
    "output": "Ringkasan properti Flexbox dan Grid tampil sebagai referensi satu halaman.",
    "usage": "Menyusun toolbar, kartu katalog, dashboard, dan layout responsif tanpa mengingat-ingat dokumentasi.",
    "mistake": "Menggunakan justify-content untuk mengatur posisi vertikal pada flex-direction row; untuk sumbu silang pakai align-items.",
    "bestPractice": "Pilih Grid untuk layout dua dimensi dan Flexbox untuk baris atau kolom tunggal, lalu gunakan gap daripada margin antar item.",
    "exercise": "Buat kartu responsif dengan Grid auto-fill, lalu susun header kartu memakai Flexbox space-between.",
    "officialUrl": "https://web.dev/learn/css/flexbox",
    "officialLabel": "web.dev Learn CSS: Flexbox",
    "youtubeUrl": "https://www.youtube.com/results?search_query=CSS%20Flexbox%20Grid%20cheat%20sheet",
    "youtubeChannel": "Kevin Powell",
    "relatedTopics": [
      "CSS Flexbox Patterns",
      "CSS Grid Patterns",
      "CSS Box Model"
    ]
  }),
  buildDoc({
    "id": "article:cs-5",
    "slug": "cs-js-array-methods",
    "title": "JavaScript Array Methods Cheat Sheet",
    "excerpt": "Rujukan cepat method array non-mutating dan mutating beserta kegunaannya.",
    "category": "Cheat Sheets",
    "level": "Beginner",
    "tags": [
      "JavaScript",
      "Array",
      "Cheat Sheet"
    ],
    "date": "2026-12-23",
    "readTime": "5 mnt",
    "lang": "js",
    "objectives": [
      "Membedakan method array yang membuat salinan dan yang mengubah array asli.",
      "Memilih map, filter, reduce, find, some, atau every sesuai kasus.",
      "Merangkai method array untuk mengolah koleksi objek."
    ],
    "concept": "Method array non-mutating mengembalikan array atau nilai baru sehingga aman untuk state immutable, sedangkan method mutating seperti sort dan splice mengubah array asli di tempat.",
    "syntax": "const hasil = arr.filter(fn).map(fn);",
    "code": "Non-mutating:\nmap(fn)          : ubah setiap elemen\nfilter(fn)       : ambil elemen yang lolos\nreduce(fn, init) : gabungkan menjadi satu nilai\nfind(fn)         : elemen pertama yang cocok\nsome(fn)         : true bila ada yang cocok\nevery(fn)        : true bila semua cocok\nincludes(nilai)  : cek keberadaan nilai\nslice(a, b)      : salin potongan array\ntoSorted(fn)     : salinan array terurut\ntoReversed()     : salinan array terbalik\n\nMutating:\npush(x)          : tambah di akhir\npop()            : ambil dari akhir\nshift()          : ambil dari awal\nunshift(x)       : tambah di awal\nsplice(i, n)     : hapus atau sisipkan di indeks\nsort(fn)         : urutkan array asli\n\nContoh rantai:\ndata.filter((d) => d.aktif).map((d) => d.slug).join(\", \")",
    "explanation": "Rantai filter lalu map sering dipakai untuk menurunkan daftar artikel menjadi daftar slug. reduce membutuhkan nilai awal agar aman saat array kosong.",
    "output": "Daftar method array untuk transformasi, pencarian, pengurutan, dan mutasi tampil sebagai referensi cepat.",
    "usage": "Mengolah data dokumentasi, grafik analytics, respons API, dan state React.",
    "mistake": "Memanggil sort pada state React langsung sehingga urutan array asli berubah tanpa disadari.",
    "bestPractice": "Utamakan map, filter, reduce, toSorted, dan spread; beri nilai awal pada reduce; dan uji kasus array kosong.",
    "exercise": "Dari array objek artikel, ambil judul artikel kategori CSS yang menitnya lebih dari 5 dengan filter dan map.",
    "officialUrl": "https://javascript.info/array-methods",
    "officialLabel": "javascript.info: Array Methods",
    "youtubeUrl": "https://www.youtube.com/results?search_query=JavaScript%20array%20methods%20cheat%20sheet",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Arrays dan Methods (map, filter, reduce)",
      "Objects, Destructuring, dan Spread",
      "Operators dan Coercion"
    ]
  }),
];
