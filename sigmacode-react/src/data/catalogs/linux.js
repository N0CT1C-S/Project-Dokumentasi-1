import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:linux-1",
    "slug": "linux-file-nav",
    "title": "Navigasi dan Manajemen File",
    "excerpt": "Perintah inti terminal Linux untuk berpindah folder, menyalin, memindah, dan menghapus aman.",
    "category": "Linux Commands",
    "level": "Beginner",
    "tags": [
      "Linux",
      "CLI",
      "File"
    ],
    "date": "2026-12-15",
    "readTime": "5 mnt",
    "lang": "bash",
    "objectives": [
      "Menguasai pwd, ls, cd, mkdir, cp, mv, dan rm dengan aman.",
      "Membedakan path absolut dan relatif.",
      "Mencari file dengan cepat memakai find."
    ],
    "concept": "Seluruh berkas di Linux tersusun dalam satu pohon direktori berakar di /. Navigasi lewat terminal jauh lebih cepat, konsisten di semua distro, dan mudah diotomatisasi.",
    "syntax": "ls -lah\nmkdir -p a/b/c\ncp -r asal tujuan\nmv lama baru",
    "code": "pwd\nmkdir -p ~/latihan/docs\ncd ~/latihan/docs\ntouch catatan.md\nls -lh",
    "explanation": "Flag -p pada mkdir membuat direktori induk secara otomatis tanpa error bila sudah ada.",
    "output": "total 0\n-rw-r--r-- 1 user user 0 Dec 24 14:00 catatan.md",
    "usage": "Pengelolaan file harian di EndeavourOS dan server Ubuntu VPS.",
    "mistake": "Menjalankan rm -rf dengan wildcard tanpa memverifikasi direktori aktif melalui pwd.",
    "bestPractice": "Cek path menggunakan ls terlebih dahulu sebelum memindah atau menghapus direktori besar.",
    "exercise": "Buat folder ~/latihan/a/b, buat file test.txt di dalamnya, salin ke ~/latihan/backup.txt, lalu hapus folder a.",
    "officialUrl": "https://man7.org/linux/man-pages/man1/ls.1.html",
    "officialLabel": "Linux man-pages: ls",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Linux%20Command%20Line%20Basics%20Learn%20Linux%20TV",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Pipes, Redirection, dan Text Processing",
      "Hak Akses chmod dan chown",
      "Linux CLI Cheat Sheet"
    ]
  }),
  buildDoc({
    "id": "article:linux-2",
    "slug": "linux-pipes-text",
    "title": "Pipes, Redirection, dan Text Processing",
    "excerpt": "Memahami stdin, stdout, stderr, pipe (|), grep, awk, sed, dan sort.",
    "category": "Linux Commands",
    "level": "Beginner",
    "tags": [
      "Linux",
      "Pipes",
      "Text"
    ],
    "date": "2026-12-16",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Memisahkan output normal (stdout, fd 1) dan error (stderr, fd 2).",
      "Merangkai beberapa perintah kecil menggunakan operator pipe |.",
      "Mencari pola teks dan merangkum log dengan grep, sort, dan uniq."
    ],
    "concept": "Filosofi Unix memadukan alat kecil yang masing-masing ahli di satu tugas. Output satu perintah dapat langsung dialirkan sebagai input perintah berikutnya lewat pipe |.",
    "diagram": "stdin (0) -> [ Perintah ] -> stdout (1) -> | [ Perintah berikut ]\n                          -> stderr (2) -> file error / terminal",
    "syntax": "grep -rn 'pola' src/\nperintah > out.txt 2> err.txt",
    "code": "grep -rn \"catalogs/\" src/data/\ngrep -i \"failed\" /var/log/auth.log | awk '{print $11}' | sort | uniq -c | sort -rn | head -n 5",
    "explanation": "Rangkaian kedua mengekstrak kolom IP percobaan login gagal, menghitung jumlah kemunculan unik, lalu menampilkan 5 IP teratas.",
    "output": "grep menampilkan baris yang cocok di src/data/; pipeline log menampilkan lima IP dengan percobaan login gagal terbanyak.",
    "usage": "Audit log autentikasi VPS, pencarian kode sumber, dan ekstraksi CSV.",
    "mistake": "Memakai > pada file yang sama yang sedang dibaca sebagai input sehingga isi file terhapus menjadi kosong.",
    "bestPractice": "Gunakan >> untuk append dan 2>&1 untuk menggabungkan stderr ke stdout saat logging cron.",
    "exercise": "Hitung berapa banyak file .js di folder src/ menggunakan find dan wc -l.",
    "officialUrl": "https://man7.org/linux/man-pages/man1/grep.1.html",
    "officialLabel": "Linux man-pages: grep",
    "youtubeUrl": "https://www.youtube.com/watch?v=zMKacHGuIHI",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Navigasi dan Manajemen File",
      "Analisis Log Autentikasi VPS",
      "Bash Scripting dan Cron"
    ]
  }),
  buildDoc({
    "id": "article:linux-3",
    "slug": "linux-permissions",
    "title": "Hak Akses (chmod dan chown)",
    "excerpt": "Sistem izin read, write, execute dalam format simbolik maupun oktal.",
    "category": "Linux Commands",
    "level": "Intermediate",
    "tags": [
      "Linux",
      "Permissions",
      "Security"
    ],
    "date": "2026-12-17",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Membaca string izin seperti -rw-r--r-- dan drwxr-xr-x.",
      "Menghitung nilai oktal r=4, w=2, x=1.",
      "Mengatur pemilik file dan grup memakai chown."
    ],
    "concept": "Izin Linux terbagi atas tiga kelompok: user (pemilik), group, dan others. Direktori membutuhkan izin x agar pengguna bisa masuk (cd) ke dalamnya.",
    "syntax": "chmod 755 script.sh\nchmod 600 ~/.ssh/authorized_keys\nchown user:group file",
    "code": "chmod 700 ~/.ssh\nchmod 600 ~/.ssh/authorized_keys\nchmod 644 index.html\nls -ld ~/.ssh ~/.ssh/authorized_keys",
    "explanation": "700 mengunci folder ~/.ssh khusus untuk pemilik; 600 memastikan kunci SSH ditolak bila bisa dibaca user lain.",
    "output": "drwx------ 2 user user 4096 Dec 24 14:00 /home/user/.ssh\n-rw------- 1 user user  410 Dec 24 14:00 /home/user/.ssh/authorized_keys",
    "usage": "Mengamankan file .env, kunci SSH, web root Nginx, dan script eksekusi.",
    "mistake": "Memasang chmod 777 sebagai jalan pintas saat muncul Permission denied.",
    "bestPractice": "Terapkan least privilege: 644 untuk file biasa, 755 untuk folder/script, 600 untuk file rahasia.",
    "exercise": "Buat file secret.txt, ubah izin menjadi hanya baca-tulis pemilik, lalu verifikasi nilai oktalnya dengan stat -c '%a %n' secret.txt.",
    "officialUrl": "https://man7.org/linux/man-pages/man1/chmod.1.html",
    "officialLabel": "Linux man-pages: chmod",
    "youtubeUrl": "https://www.youtube.com/watch?v=4e669hSjaX8",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Users, Groups, dan Sudo",
      "SSH Hardening di VPS Linux",
      "Referensi chmod dan Regex"
    ]
  }),
  buildDoc({
    "id": "article:linux-4",
    "slug": "linux-users-sudo",
    "title": "Users, Groups, dan Prinsip Sudo",
    "excerpt": "Membuat akun non-root aman untuk layanan server dan membatasi hak administratif.",
    "category": "Linux Commands",
    "level": "Intermediate",
    "tags": [
      "Linux",
      "Users",
      "Security"
    ],
    "date": "2026-12-18",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Menambah user biasa dengan hak sudo dan user sistem tanpa shell login.",
      "Memahami peran /etc/passwd, /etc/group, dan visudo.",
      "Mengurangi risiko dengan tidak menjalankan bot/API sebagai root."
    ],
    "concept": "Menjalankan aplikasi internet sebagai root memberi penyerang kendali penuh bila terjadi celah RCE. User terisolasi membatasi kerusakan hanya pada direktori layanan tersebut.",
    "syntax": "sudo adduser namauser\nsudo usermod -aG sudo namauser\nsudo useradd -r -s /usr/sbin/nologin svcapp",
    "code": "id\nsudo adduser deploy\nsudo usermod -aG sudo deploy\ngroups deploy",
    "explanation": "Flag -aG wajib dipakai bersamaan agar user ditambahkan ke grup baru tanpa menghapus keanggotaan grup sebelumnya.",
    "output": "uid=1000(user) gid=1000(user) groups=1000(user),27(sudo)\ndeploy : deploy sudo",
    "usage": "Membuat akun admin harian VPS serta user terpisah untuk bot dan API Rust.",
    "mistake": "Memakai usermod -G tanpa -a sehingga seluruh grup sebelumnya (termasuk sudo) terhapus.",
    "bestPractice": "Edit /etc/sudoers selalu lewat visudo agar sintaks tervalidasi otomatis.",
    "exercise": "Buat user non-login percobaan dengan -s /usr/sbin/nologin atau inspeksi akun sistem di /etc/passwd.",
    "officialUrl": "https://man7.org/linux/man-pages/man8/useradd.8.html",
    "officialLabel": "Linux man-pages: useradd",
    "youtubeUrl": "https://www.youtube.com/watch?v=19WOD84JFxA",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Hak Akses chmod dan chown",
      "SSH Hardening di VPS Linux",
      "Hardening Server Linux"
    ]
  }),
  buildDoc({
    "id": "article:linux-5",
    "slug": "linux-packages-storage",
    "title": "Package Manager dan Storage (pacman, apt, df, du)",
    "excerpt": "Memperbarui sistem dan melacak folder pemakan ruang disk di Arch dan Ubuntu.",
    "category": "Linux Commands",
    "level": "Intermediate",
    "tags": [
      "Linux",
      "Packages",
      "Storage"
    ],
    "date": "2026-12-19",
    "readTime": "5 mnt",
    "lang": "bash",
    "objectives": [
      "Menjalankan update dan cleanup paket di EndeavourOS (pacman) dan Ubuntu (apt).",
      "Menganalisis pemakaian partisi memakai df dan folder terbesar dengan du.",
      "Mencegah partial upgrade di distro berbasis Arch."
    ],
    "concept": "Manajemen disk yang rutin mencegah service crash karena partisi / penuh (100% disk full) akibat log, cache build target/, atau node_modules lama.",
    "syntax": "df -h\ndu -sh * | sort -h",
    "code": "df -h /\ndu -sh ~/Documents/* 2>/dev/null | sort -h\nsudo journalctl --vacuum-time=7d",
    "explanation": "journalctl --vacuum-time=7d memangkas arsip log sistem lebih tua dari 7 hari secara aman.",
    "output": "Ringkasan kapasitas partisi /, daftar ukuran folder Documents terurut dari terkecil, dan arsip journal lebih dari 7 hari dibersihkan.",
    "usage": "Perawatan berkala laptop EndeavourOS dan pembersihan VPS produksi.",
    "mistake": "Menjalankan pacman -Sy nama_paket tanpa -u (partial upgrade) di Arch/EndeavourOS.",
    "bestPractice": "Di Arch/EndeavourOS selalu pakai pacman -Syu; di Ubuntu gunakan apt update && apt upgrade.",
    "exercise": "Periksa 5 folder terbesar di direktori home atau project Anda memakai du -sh dan sort -h.",
    "officialUrl": "https://wiki.archlinux.org/title/Pacman",
    "officialLabel": "Arch Wiki: pacman",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Linux%20Disk%20Usage%20df%20du%20Learn%20Linux%20TV",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Monitoring Proses, RAM, dan Zram",
      "Systemd dan Journalctl",
      "Mengatasi RAM Penuh"
    ]
  }),
  buildDoc({
    "id": "article:linux-6",
    "slug": "linux-systemd-journal",
    "title": "Systemd dan Journalctl",
    "excerpt": "Mengelola unit layanan 24/7, autostart saat boot, dan audit log real-time.",
    "category": "Linux Commands",
    "level": "Advanced",
    "tags": [
      "Linux",
      "Systemd",
      "Logs"
    ],
    "date": "2026-12-20",
    "readTime": "7 mnt",
    "lang": "bash",
    "objectives": [
      "Memahami siklus hidup unit systemd (start, enable, reload, restart).",
      "Memfilter log berdasarkan service dan rentang waktu via journalctl.",
      "Memeriksa kegagalan unit dan exit code."
    ],
    "concept": "Hampir seluruh distro modern menggunakan systemd. Unit file di /etc/systemd/system/ mengatur command start, restart otomatis saat crash, batasan resource, dan user pelaksana layanan.",
    "syntax": "sudo systemctl daemon-reload\nsudo systemctl enable --now app.service\nsudo journalctl -u app.service -f",
    "code": "sudo systemctl status sigmabot.service --no-pager\nsudo journalctl -u sigmabot.service -n 40 --no-pager\nsudo journalctl -u sigmabot.service --since \"1 hour ago\"",
    "explanation": "--no-pager menampilkan teks langsung ke terminal tanpa masuk mode less; --since mempermudah isolasi insiden terbaru.",
    "output": "Status sigmabot.service aktif (running) beserta 40 baris log terakhir dan log sejak satu jam terakhir.",
    "usage": "Menjalankan backend Axum, bot WhatsApp/Telegram, dan Nginx di Ubuntu VPS.",
    "mistake": "Lupa menjalankan systemctl daemon-reload setelah menyunting file .service.",
    "bestPractice": "Cek systemctl list-units --failed secara rutin untuk mendeteksi daemon bermasalah.",
    "exercise": "Tampilkan 20 log error prioritas tinggi dari boot saat ini memakai journalctl -b -p err -n 20.",
    "officialUrl": "https://man7.org/linux/man-pages/man1/systemctl.1.html",
    "officialLabel": "Linux man-pages: systemctl",
    "youtubeUrl": "https://www.youtube.com/watch?v=Kzpm-rGAXos",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Mengatasi Service Gagal Start",
      "Hardening Unit Systemd",
      "Monitoring Proses, RAM, dan Zram"
    ]
  }),
  buildDoc({
    "id": "article:linux-7",
    "slug": "linux-monitoring-zram",
    "title": "Monitoring Proses, RAM, dan Zram",
    "excerpt": "Membaca metrik memori asli (available), CPU, socket aktif, dan kompresi zram.",
    "category": "Linux Commands",
    "level": "Advanced",
    "tags": [
      "Linux",
      "RAM",
      "Performance"
    ],
    "date": "2026-12-21",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Membedakan RAM terpakai (used), page cache, dan available pada free -h.",
      "Mengidentifikasi proses pemakan CPU/RAM terbesar.",
      "Memantau rasio kompresi zram pada laptop 8 GB."
    ],
    "concept": "Linux memanfaatkan RAM menganggur untuk disk cache sehingga angka free terlihat kecil. Indikator sebenarnya adalah kolom available. Pada mesin RAM 8 GB, zram mengompres halaman memori lama langsung di RAM agar tidak cepat macet.",
    "syntax": "free -h\nzramctl\nps aux --sort=-%mem | head -n 10\nss -tulpn",
    "code": "free -h\nzramctl\nps -eo pid,comm,%mem,%cpu --sort=-%mem | head -n 8\nss -tulpn",
    "explanation": "ps -eo mencetak format ringkas khusus PID, nama perintah, persen RAM, dan persen CPU agar cepat dibaca.",
    "output": "Ringkasan RAM (total, used, free, buff/cache, available), tabel perangkat zram, 8 proses terbesar pemakai RAM, dan daftar port TCP/UDP yang LISTEN.",
    "usage": "Audit efisiensi RAM VPS dan optimasi workflow multitasking di ThinkPad 8 GB.",
    "mistake": "Memaksa drop_caches secara rutin karena mengira buff/cache memperlambat sistem.",
    "bestPractice": "Pantau tren available RAM dan load average terhadap jumlah core CPU (nproc).",
    "exercise": "Jalankan perintah ps di atas untuk mengidentifikasi 5 proses pemakan RAM terbesar di sistem Anda sekarang.",
    "officialUrl": "https://www.kernel.org/doc/html/latest/admin-guide/blockdev/zram.html",
    "officialLabel": "Linux Kernel Docs: zram",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Linux%20Zram%20Monitoring%20Performance%20Chris%20Titus%20Tech",
    "youtubeChannel": "Chris Titus Tech",
    "relatedTopics": [
      "Mengatasi RAM Penuh",
      "Systemd dan Journalctl",
      "Package Manager dan Storage"
    ]
  }),
  buildDoc({
    "id": "article:linux-8",
    "slug": "linux-bash-automation",
    "title": "Bash Scripting dan Cron Automation",
    "excerpt": "Menulis skrip shell defensif (set -euo pipefail) dan menjadwalkan tugas berkala.",
    "category": "Linux Commands",
    "level": "Advanced",
    "tags": [
      "Linux",
      "Bash",
      "Automation"
    ],
    "date": "2026-12-22",
    "readTime": "7 mnt",
    "lang": "bash",
    "objectives": [
      "Menerapkan set -euo pipefail agar skrip langsung berhenti saat ada kegagalan.",
      "Menggunakan variable quoting aman terhadap spasi.",
      "Menulis jadwal cron atau systemd timer yang mudah diaudit."
    ],
    "concept": "Skrip backup dan audit otomatis harus bersifat fail-fast. Tanpa set -euo pipefail, perintah gagal di baris atas tidak menghentikan baris berikutnya dan bisa merusak data.",
    "syntax": "set -euo pipefail\ncrontab -e",
    "code": "set -euo pipefail\nBACKUP_DIR=\"/var/backups/app\"\nSTAMP=\"$(date +%Y%m%d)\"\nmkdir -p \"$BACKUP_DIR\"\ntar -czf \"$BACKUP_DIR/data-$STAMP.tar.gz\" /srv/app/data\necho \"Backup selesai: $STAMP\"",
    "explanation": "Tanda kutip ganda di sekitar variabel mencegah error ketika path mengandung spasi atau karakter khusus.",
    "output": "Backup selesai: 20261224",
    "usage": "Backup harian VPS, rotasi log kustom, dan healthcheck berkala.",
    "mistake": "Lupa path absolut di cron karena environment PATH cron jauh lebih sempit dibanding shell interaktif.",
    "bestPractice": "Arahkan output cron ke file log atau journal dan uji skrip manual sebelum dijadwalkan.",
    "exercise": "Tulis jadwal cron yang menjalankan skrip backup setiap pukul 03.00 pagi (0 3 * * *).",
    "officialUrl": "https://www.gnu.org/software/bash/manual/bash.html",
    "officialLabel": "GNU Bash Reference Manual",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Bash%20Scripting%20Full%20Course%20Learn%20Linux%20TV",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Pipes, Redirection, dan Text Processing",
      "Systemd dan Journalctl",
      "Linux CLI Cheat Sheet"
    ]
  }),
];
