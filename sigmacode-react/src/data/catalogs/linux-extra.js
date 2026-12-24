import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:linux-9",
    slug: "linux-ssh-transfer",
    title: "SSH Key, Transfer File, dan Port Forwarding",
    excerpt: "Mengelola kunci SSH, menyalin file dengan scp atau rsync, dan meneruskan port lokal lewat terowongan SSH.",
    category: "Linux Commands",
    level: "Intermediate",
    tags: ["Linux", "SSH", "Transfer"],
    date: "2026-12-23",
    readTime: "6 mnt",
    lang: "bash",
    objectives: [
      "Membuat dan menyalin kunci SSH ed25519 ke server.",
      "Memilih scp untuk transfer sekali jalan atau rsync untuk sinkronisasi inkremental.",
      "Meneruskan port database internal melalui local port forwarding."
    ],
    concept: "SSH tidak hanya membuka shell jarak jauh, tetapi juga menjadi kanal aman untuk transfer file dan terowongan TCP. Kunci publik disimpan di server, sedangkan private key tetap di laptop dan tidak boleh dibagikan.",
    syntax: "ssh-keygen -t ed25519\nscp file user@host:/path\nrsync -avz asal/ user@host:/tujuan/\nssh -N -L 5433:127.0.0.1:5432 user@host",
    code: 'ssh-keygen -t ed25519 -C "sigma@laptop"\nssh-copy-id deploy@203.0.113.10\nscp ./app.tar.gz deploy@203.0.113.10:/srv/releases/\nrsync -avz --delete ./dist/ deploy@203.0.113.10:/var/www/sigma/\nssh -N -L 5433:127.0.0.1:5432 deploy@203.0.113.10',
    explanation: "ssh-keygen membuat pasangan kunci dan ssh-copy-id menambahkan kunci publik ke authorized_keys server. scp cocok untuk satu arsip, sedangkan rsync hanya mengirim bagian yang berubah. Opsi -N -L membuat terowongan lokal port 5433 menuju PostgreSQL 127.0.0.1:5432 di sisi server.",
    output: "Kunci ed25519 dibuat, public key tersalin ke server, arsip terkirim ke /srv/releases/, folder dist tersinkron, dan port lokal 5433 meneruskan koneksi ke PostgreSQL di server.",
    usage: "Deploy artefak build ke VPS dan mengakses database internal tanpa membuka port publik.",
    mistake: "Membagikan private key atau mengulang scp untuk folder besar padahal rsync jauh lebih hemat bandwidth.",
    bestPractice: "Gunakan ssh-agent, simpan alias Host di ~/.ssh/config, dan gunakan rsync untuk sinkronisasi berulang.",
    exercise: "Buat alias Host vps di ~/.ssh/config, salin folder dist dengan rsync, lalu buka port forward 8080 ke layanan lokal server.",
    officialUrl: "https://www.openssh.com/manual.html",
    officialLabel: "OpenSSH Manual Pages",
    youtubeUrl: "https://www.youtube.com/results?search_query=SSH+Keys+SCP+RSYNC+Port+Forwarding+Learn+Linux+TV",
    youtubeChannel: "Learn Linux TV",
    relatedTopics: ["Navigasi dan Manajemen File", "Hak Akses (chmod dan chown)", "SSH Hardening di VPS Linux"]
  }),
  buildDoc({
    id: "article:linux-10",
    slug: "linux-background-jobs",
    title: "Proses Latar Belakang dan Sesi tmux",
    excerpt: "Menjalankan proses panjang dengan nohup, memantau jobs, dan menjaga sesi terminal tetap hidup memakai tmux.",
    category: "Linux Commands",
    level: "Advanced",
    tags: ["Linux", "Process", "tmux"],
    date: "2026-12-24",
    readTime: "6 mnt",
    lang: "bash",
    objectives: [
      "Menjalankan proses di latar belakang dengan operator ampersand dan nohup.",
      "Membaca PID serta status job dari shell interaktif.",
      "Membuat dan menyambung kembali sesi tmux yang persisten setelah logout."
    ],
    concept: "Shell mengirim sinyal SIGHUP ke proses anak saat sesi terminal berakhir. nohup mengabaikan sinyal tersebut, sedangkan tmux menyimpan shell dan proses di dalam server terminal terpisah yang tetap hidup meski koneksi SSH terputus.",
    syntax: "perintah &\njobs -l\nnohup perintah > out.log 2>&1 &\ntmux new -s nama\ntmux attach -t nama",
    code: 'nohup ./worker.sh > worker.log 2>&1 &\necho $!\njobs -l\ntmux new -d -s deploy "npm run build"\ntmux ls\ntmux attach -t deploy',
    explanation: "Tanda ampersand menjalankan proses di latar dan variabel $! menyimpan PID terakhir. nohup menjaga proses tetap hidup saat SSH putus. tmux new -d membuat sesi terlepas di latar, tmux ls mendaftar sesi, dan tmux attach menyambungkannya kembali.",
    output: "PID proses worker tercetak, jobs menampilkan status running, sesi tmux deploy berjalan di latar, dan tmux ls mendaftarkan sesi tersebut.",
    usage: "Menjalankan build, migrasi database, atau worker sementara lewat SSH yang koneksinya bisa terputus.",
    mistake: "Menjalankan proses panjang di terminal SSH tanpa nohup atau tmux lalu koneksi putus sehingga proses ikut berhenti.",
    bestPractice: "Untuk layanan permanen gunakan unit systemd; pakai nohup atau tmux untuk tugas sementara yang interaktif.",
    exercise: "Jalankan perintah sleep 300 di latar belakang dengan nohup, catat PID-nya, lalu hentikan memakai kill.",
    officialUrl: "https://www.gnu.org/software/coreutils/manual/html_node/nohup-invocation.html",
    officialLabel: "GNU Coreutils: nohup",
    youtubeUrl: "https://www.youtube.com/results?search_query=Linux+tmux+background+jobs+tutorial+Learn+Linux+TV",
    youtubeChannel: "Learn Linux TV",
    relatedTopics: ["Systemd dan Journalctl", "Monitoring Proses, RAM, dan Zram", "Bash Scripting dan Cron Automation"]
  })
];
