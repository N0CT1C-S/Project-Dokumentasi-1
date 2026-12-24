import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:sec-1",
    "slug": "sec-fundamentals-ethics",
    "title": "CIA Triad dan Etika Lab Keamanan",
    "excerpt": "Prinsip Confidentiality, Integrity, Availability serta batasan hukum pengujian keamanan.",
    "category": "Cybersecurity Notes",
    "level": "Beginner",
    "tags": [
      "Security",
      "Fundamentals",
      "Ethics"
    ],
    "date": "2026-12-15",
    "readTime": "5 mnt",
    "lang": "text",
    "objectives": [
      "Menjelaskan pilar Confidentiality, Integrity, dan Availability.",
      "Memahami batas otorisasi dalam ethical hacking dan defensive security.",
      "Menyiapkan lingkungan latihan legal yang terisolasi."
    ],
    "concept": "Keamanan informasi melindungi kerahasiaan data (Confidentiality), keutuhan data dari perubahan ilegal (Integrity), dan ketersediaan layanan bagi pengguna sah (Availability). Setiap aktivitas pengujian wajib dilakukan hanya pada aset sendiri atau platform lab resmi.",
    "syntax": "Otorisasi tertulis -> Scope jelas -> Uji terbatas -> Dokumentasi -> Remediasi",
    "code": "Platform legal: TryHackMe, PortSwigger Web Security Academy, DVWA lokal, VPS milik sendiri",
    "explanation": "Tanpa izin eksplisit dari pemilik sistem, pemindaian atau eksploitasi melanggar hukum dan etika profesi.",
    "output": "Checklist platform latihan legal siap dipakai: TryHackMe, PortSwigger Web Security Academy, DVWA lokal, dan VPS milik sendiri.",
    "usage": "Pedoman sebelum mengerjakan lab keamanan siber dan audit aplikasi pribadi.",
    "mistake": "Menguji tool recon atau exploit pada domain publik milik pihak lain tanpa izin.",
    "bestPractice": "Catat semua temuan dan langkah mitigasi dalam laporan teknis ringkas.",
    "exercise": "Tentukan pilar CIA mana yang paling terdampak oleh: (a) kebocoran file .env, (b) serangan DDoS, (c) modifikasi data nilai.",
    "officialUrl": "https://owasp.org/www-community/",
    "officialLabel": "OWASP Community Resources",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Cybersecurity%20Fundamentals%20CIA%20Triad%20NetworkChuck",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "Ringkasan OWASP Top 10",
      "Pengenalan Nmap (Lab Resmi)",
      "Analisis Log Autentikasi VPS"
    ]
  }),
  buildDoc({
    "id": "article:sec-2",
    "slug": "sec-owasp-top10",
    "title": "Ringkasan OWASP Web Security Top 10",
    "excerpt": "Daftar risiko aplikasi web utama dan langkah pencegahan inti di backend.",
    "category": "Cybersecurity Notes",
    "level": "Beginner",
    "tags": [
      "Security",
      "OWASP",
      "Web"
    ],
    "date": "2026-12-16",
    "readTime": "7 mnt",
    "lang": "text",
    "objectives": [
      "Mengenali Broken Access Control, Injection, dan Security Misconfiguration.",
      "Memahami prinsip zero trust terhadap input client.",
      "Menerapkan checklist dasar sebelum deploy aplikasi web."
    ],
    "concept": "OWASP Top 10 merangkum kategori celah paling berdampak di aplikasi web. Broken Access Control muncul ketika endpoint server hanya menyembunyikan tombol di frontend tanpa memverifikasi hak akses di backend.",
    "syntax": "AuthN (siapa kamu) -> AuthZ (apa izinmu) -> Validasi Input -> Logging Aman",
    "code": "Broken Access Control : cek kepemilikan data di backend\nInjection             : gunakan prepared statement\nMisconfiguration      : matikan debug mode dan directory listing\nVulnerable Deps       : jalankan npm audit / cargo audit rutin",
    "explanation": "Semua keputusan keamanan harus ditegakkan di server, bukan di JavaScript browser.",
    "output": "Daftar empat kategori risiko beserta kontrol dasarnya tampil sebagai checklist review keamanan.",
    "usage": "Checklist review kode aplikasi portfolio, API Rust, dan lab PortSwigger.",
    "mistake": "Mengandalkan ID yang disembunyikan atau tombol admin yang cuma di-disable di UI.",
    "bestPractice": "Terapkan least privilege, validasi ketat input di server, dan perbarui dependensi berkala.",
    "exercise": "Audit satu proyek web pribadi dan pastikan tidak ada file .env, stack trace produksi, atau endpoint admin terbuka.",
    "officialUrl": "https://owasp.org/www-project-top-ten/",
    "officialLabel": "OWASP Top Ten",
    "youtubeUrl": "https://www.youtube.com/results?search_query=OWASP%20Top%2010%20Explained%20FreeCodeCamp",
    "youtubeChannel": "freeCodeCamp.org",
    "relatedTopics": [
      "Pencegahan SQL Injection dan XSS",
      "CIA Triad dan Etika Lab",
      "Hardening Server Linux"
    ]
  }),
  buildDoc({
    "id": "article:sec-3",
    "slug": "sec-sqli-xss-defense",
    "title": "Pencegahan SQL Injection dan XSS",
    "excerpt": "Mengapa parameterized query dan output encoding menutup dua celah web paling klasik.",
    "category": "Cybersecurity Notes",
    "level": "Intermediate",
    "tags": [
      "Security",
      "SQLi",
      "XSS"
    ],
    "date": "2026-12-17",
    "readTime": "7 mnt",
    "lang": "js",
    "objectives": [
      "Membedakan string concatenation SQL yang rentan vs query terparameterisasi.",
      "Memahami mekanisme Reflected, Stored, dan DOM XSS.",
      "Mengamankan DOM rendering di frontend dan query di backend."
    ],
    "concept": "SQL Injection dan XSS punya akar masalah serupa: data input pengguna diperlakukan sebagai kode yang dieksekusi. Parameterized query memisahkan teks perintah SQL dari nilai datanya; output encoding memperlakukan input sebagai teks murni di browser.",
    "syntax": "db.query(\"SELECT id FROM users WHERE email = $1\", [email])",
    "code": "const safeRender = (el, userText) => {\n  el.textContent = userText;\n};\nconst querySql = \"SELECT id, title FROM docs WHERE slug = $1\";\nconst params = [\"css-box-model\"];\nconsole.log(querySql, params);",
    "explanation": "Placeholder $1 memastikan nilai params tidak pernah mengubah struktur sintaks perintah SQL meskipun mengandung tanda kutip.",
    "output": "SELECT id, title FROM docs WHERE slug = $1 [ 'css-box-model' ]",
    "usage": "Semua endpoint pencarian, form komentar, dan rendering teks pengguna.",
    "mistake": "Memakai blacklist kata seperti menghapus SELECT atau <script> yang sangat mudah di-bypass.",
    "bestPractice": "Gunakan ORM/prepared statement di backend, textContent di frontend, dan tambahkan header CSP.",
    "exercise": "Periksa seluruh file frontend milikmu dengan grep untuk mencari penggunaan innerHTML atau dangerouslySetInnerHTML.",
    "officialUrl": "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
    "officialLabel": "OWASP SQLi Prevention Cheat Sheet",
    "youtubeUrl": "https://www.youtube.com/results?search_query=SQL%20Injection%20XSS%20Prevention%20Web%20Dev%20Simplified",
    "youtubeChannel": "Web Dev Simplified",
    "relatedTopics": [
      "Ringkasan OWASP Web Security Top 10",
      "DOM Manipulation",
      "Storage dan Keamanan Frontend"
    ]
  }),
  buildDoc({
    "id": "article:sec-4",
    "slug": "sec-ssh-hardening",
    "title": "SSH Hardening di VPS Linux",
    "excerpt": "Mengamankan akses SSH memakai kunci ed25519, menonaktifkan root login, dan validasi sshd.",
    "category": "Cybersecurity Notes",
    "level": "Intermediate",
    "tags": [
      "Security",
      "SSH",
      "VPS"
    ],
    "date": "2026-12-18",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Membuat pasangan kunci ed25519 dan memasang public key di server.",
      "Menutup login password dan root langsung di sshd_config.",
      "Mencegah lockout diri sendiri memakai sshd -t dan sesi cadangan."
    ],
    "concept": "Layanan SSH publik dipindai bot otomatis terus-menerus. Beralih ke autentikasi kunci kriptografis ed25519 menutup serangan tebakan password secara menyeluruh.",
    "syntax": "ssh-keygen -t ed25519\nssh-copy-id user@ip_vps",
    "code": "sudo sshd -t\nsudo grep -E '^(PermitRootLogin|PasswordAuthentication|PubkeyAuthentication)' /etc/ssh/sshd_config /etc/ssh/sshd_config.d/* 2>/dev/null",
    "explanation": "Perintah grep menampilkan konfigurasi efektif dari file utama maupun override drop-in di sshd_config.d.",
    "output": "sshd -t selesai tanpa error dan grep menampilkan nilai konfigurasi PermitRootLogin, PasswordAuthentication, dan PubkeyAuthentication yang aktif.",
    "usage": "Wajib dilakukan tepat setelah deployment VPS Ubuntu baru.",
    "mistake": "Langsung mematikan PasswordAuthentication tanpa menguji login kunci dari tab terminal baru.",
    "bestPractice": "Biarkan satu sesi SSH aktif, jalankan sudo sshd -t sebelum reload ssh, dan siapkan Fail2ban.",
    "exercise": "Buat file drop-in rencana hardening yang berisi PermitRootLogin no dan PasswordAuthentication no lalu uji sintaksnya.",
    "officialUrl": "https://man7.org/linux/man-pages/man5/sshd_config.5.html",
    "officialLabel": "Linux man-pages: sshd_config",
    "youtubeUrl": "https://www.youtube.com/watch?v=xEOT79CQs80",
    "youtubeChannel": "Homelab Works",
    "relatedTopics": [
      "Hardening Server Linux",
      "Konfigurasi UFW Firewall",
      "Analisis Log Autentikasi VPS"
    ]
  }),
  buildDoc({
    "id": "article:sec-5",
    "slug": "sec-auth-log-triage",
    "title": "Analisis Log Autentikasi VPS",
    "excerpt": "Mendeteksi brute-force SSH, anomali login, dan memprioritaskan alert log.",
    "category": "Cybersecurity Notes",
    "level": "Intermediate",
    "tags": [
      "Security",
      "Logs",
      "Blue Team"
    ],
    "date": "2026-12-19",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Mengenali indikator percobaan brute-force di auth.log dan journald.",
      "Menggabungkan IP sumber dan cooldown alert agar tidak banjir notifikasi.",
      "Memverifikasi sesi login berhasil yang tidak dikenali."
    ],
    "concept": "Pemantauan defensif bertujuan mengenali anomali lebih awal: lonjakan Failed password, login dari IP tak dikenal (Accepted publickey/password), serta perubahan hak akses sudo.",
    "syntax": "sudo grep 'Failed password' /var/log/auth.log | tail -n 20",
    "code": "sudo journalctl -u ssh --since \"24 hours ago\" --no-pager | grep -E 'Failed|Accepted' | tail -n 25\nlast -n 10",
    "explanation": "Perintah last menampilkan riwayat sesi login sukses terakhir lengkap dengan waktu dan alamat IP sumber.",
    "output": "Ringkasan 25 baris terakhir event Failed/Accepted pada layanan SSH diikuti daftar 10 sesi login terakhir.",
    "usage": "Triage harian keamanan VPS dan dasar perancangan tool watcher log Rust.",
    "mistake": "Mengabaikan log Failed password hingga ada satu login sukses ilegal.",
    "bestPractice": "Terapkan rate-limit dengan Fail2ban atau UFW limit serta kirim ringkasan alert menggunakan cooldown per IP.",
    "exercise": "Buat perintah satu baris yang menghitung jumlah baris Accepted dan Failed pada journal ssh 24 jam terakhir.",
    "officialUrl": "https://man7.org/linux/man-pages/man1/journalctl.1.html",
    "officialLabel": "Linux man-pages: journalctl",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Linux%20Auth%20Log%20Security%20Monitoring%20John%20Hammond",
    "youtubeChannel": "John Hammond",
    "relatedTopics": [
      "Pipes, Redirection, dan Text Processing",
      "SSH Hardening di VPS Linux",
      "Hardening Server Linux"
    ]
  }),
  buildDoc({
    "id": "article:sec-6",
    "slug": "sec-nmap-lab",
    "title": "Pengenalan Nmap (Lab Resmi)",
    "excerpt": "Audit port terbuka, deteksi versi layanan, dan verifikasi firewall di lab legal.",
    "category": "Cybersecurity Notes",
    "level": "Advanced",
    "tags": [
      "Security",
      "Nmap",
      "Recon"
    ],
    "date": "2026-12-20",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Membedakan status port open, closed, dan filtered.",
      "Menggunakan -sV untuk mengecek versi layanan pada aset sendiri.",
      "Memvalidasi apakah aturan UFW benar-benar menutup port internal."
    ],
    "concept": "Nmap berguna baik bagi penguji lab legal maupun sysadmin untuk memverifikasi layanan mana yang benar-benar terekspos dari sisi jaringan luar.",
    "syntax": "nmap -sV -p 22,80,443 127.0.0.1",
    "code": "nmap -sT -p 22,80,443,3000 127.0.0.1\nnmap -sV -p 80,443 127.0.0.1",
    "explanation": "Flag -sT menjalankan TCP connect scan standar tanpa memerlukan hak akses root, sementara -sV membaca banner versi layanan.",
    "output": "Daftar port 22, 80, 443, dan 3000 pada 127.0.0.1 beserta status open, closed, atau filtered dan banner versi layanan.",
    "usage": "Memastikan port 3000 atau database tidak terbuka ke publik di VPS sendiri atau lab TryHackMe.",
    "mistake": "Memindai alamat IP atau domain yang bukan milik sendiri tanpa izin tertulis.",
    "bestPractice": "Bandingkan hasil ss -tulpn lokal dengan hasil Nmap terhadap IP lab milikmu.",
    "exercise": "Jalankan nmap -p 1-1024 127.0.0.1 di perangkat sendiri dan cocokkan setiap port open dengan output ss -tulpn.",
    "officialUrl": "https://nmap.org/book/man.html",
    "officialLabel": "Nmap Reference Guide",
    "youtubeUrl": "https://www.youtube.com/watch?v=4t4kBkMsDbQ",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "CIA Triad dan Etika Lab",
      "Keamanan Jaringan dan Firewalling",
      "DNS dan Port Layanan Penting"
    ]
  }),
  buildDoc({
    "id": "article:sec-7",
    "slug": "sec-linux-hardening",
    "title": "Hardening Server Linux Menyeluruh",
    "excerpt": "Checklist pertahanan berlapis: update, user non-root, UFW, Fail2ban, AppArmor, dan audit Lynis.",
    "category": "Cybersecurity Notes",
    "level": "Advanced",
    "tags": [
      "Security",
      "Hardening",
      "VPS"
    ],
    "date": "2026-12-21",
    "readTime": "7 mnt",
    "lang": "bash",
    "objectives": [
      "Menerapkan defense-in-depth pada server Ubuntu VPS.",
      "Mengurangi layanan tak terpakai dan memantau patch keamanan.",
      "Melakukan audit baseline keamanan berkala."
    ],
    "concept": "Tidak ada satu pengaturan tunggal yang menjamin server aman 100%. Pertahanan berlapis menggabungkan firewall, pembatasan SSH, user non-root, update patch otomatis, dan pemantauan log agar satu kegagalan tidak berujung kompromi total.",
    "syntax": "sudo apt update && sudo apt upgrade -y\nsudo ufw status verbose",
    "code": "sudo systemctl list-units --type=service --state=running\nsudo ufw status numbered\nsudo fail2ban-client status sshd 2>/dev/null || echo \"Fail2ban belum terpasang\"",
    "explanation": "Audit rutin layanan aktif membantu menemukan port atau daemon lama yang seharusnya sudah dimatikan.",
    "output": "Daftar service yang berjalan, aturan UFW bernomor, dan status jail sshd Fail2ban atau pesan 'Fail2ban belum terpasang'.",
    "usage": "Checklist produksi pasca setup VPS untuk semua layanan web, bot, dan API.",
    "mistake": "Membiarkan server berjalan berbulan-bulan tanpa patch kernel maupun pembersihan project uji coba lama.",
    "bestPractice": "Aktifkan unattended-upgrades untuk patch keamanan dan backup rutin ke lokasi terpisah.",
    "exercise": "Buat checklist hardening mingguan berisi pengecekan update, status UFW, login SSH terakhir, dan daftar service aktif.",
    "checklist": [
      "Akun admin non-root aktif dan PermitRootLogin no.",
      "UFW aktif dengan hanya port 22, 80, 443 terbuka.",
      "Semua aplikasi internal bind ke 127.0.0.1.",
      "File .env dan kunci SSH berizin 600.",
      "Backup teruji dapat dipulihkan."
    ],
    "officialUrl": "https://ubuntu.com/server/docs/security-introduction",
    "officialLabel": "Ubuntu Server Docs: Security",
    "youtubeUrl": "https://www.youtube.com/watch?v=xEOT79CQs80",
    "youtubeChannel": "Homelab Works",
    "relatedTopics": [
      "SSH Hardening di VPS Linux",
      "Konfigurasi UFW Firewall",
      "Hardening Unit Systemd"
    ]
  }),
];
