import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:sec-8",
    slug: "sec-password-sessions",
    title: "Password Hashing dan Manajemen Sesi Aman",
    excerpt: "Menyimpan hash password memakai salt serta mengamankan cookie sesi dengan HttpOnly, Secure, dan SameSite.",
    category: "Cybersecurity Notes",
    level: "Intermediate",
    tags: ["Security", "Auth", "Sessions"],
    date: "2026-12-22",
    readTime: "6 mnt",
    lang: "python",
    objectives: [
      "Membedakan password hashing dengan enkripsi yang dapat didekripsi.",
      "Menggunakan salt unik dan fungsi lambat seperti scrypt atau Argon2id.",
      "Mengatur atribut cookie sesi yang aman terhadap XSS dan CSRF."
    ],
    concept: "Password tidak boleh disimpan dalam bentuk teks asli atau hash cepat seperti MD5. Gunakan fungsi lambat dengan salt unik seperti Argon2id, bcrypt, atau scrypt. Sesi dikelola lewat token acak di cookie HttpOnly, Secure, dan SameSite agar tidak mudah dicuri JavaScript atau situs lain.",
    syntax: "hash = scrypt(password, salt, n=2**14, r=8, p=1)\nSet-Cookie: session=token; HttpOnly; Secure; SameSite=Lax",
    code: `import hashlib
import secrets

salt = secrets.token_bytes(16)
hash_value = hashlib.scrypt(
    b"kata-sandi-kuat",
    salt=salt,
    n=2**14,
    r=8,
    p=1,
)
print(salt.hex()[:8], hash_value.hex()[:16])`,
    explanation: "secrets.token_bytes menghasilkan salt acak unik per pengguna sehingga dua password identik memiliki hash berbeda. scrypt sengaja lambat dan boros memori untuk mempersulit brute force, sedangkan verifikasi harus memakai perbandingan constant-time.",
    output: "Salt 8 karakter heksadesimal dan potongan hash scrypt 16 karakter tampil berbeda setiap kali kode dijalankan.",
    usage: "Registrasi dan login aplikasi web, reset password, serta manajemen sesi dashboard admin.",
    mistake: "Menyimpan password sebagai SHA-256 tanpa salt atau menaruh token sesi di localStorage yang rentan XSS.",
    bestPractice: "Gunakan Argon2id atau bcrypt dari library teruji, terapkan rate limit login, rotasi sesi setelah login, dan set cookie HttpOnly Secure SameSite.",
    exercise: "Tambahkan fungsi verifikasi yang membandingkan hash tersimpan memakai hmac.compare_digest dan uji dengan password benar serta salah.",
    officialUrl: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
    officialLabel: "OWASP Password Storage Cheat Sheet",
    youtubeUrl: "https://www.youtube.com/results?search_query=Password+hashing+and+session+security+explained",
    youtubeChannel: "Fireship",
    relatedTopics: ["Pencegahan SQL Injection dan XSS", "Ringkasan OWASP Web Security Top 10", "SSH Hardening di VPS Linux"]
  }),
  buildDoc({
    id: "article:sec-9",
    slug: "sec-http-headers-cors",
    title: "Header Keamanan HTTP dan Kebijakan CORS",
    excerpt: "Menambahkan header CSP, HSTS, nosniff, dan allowlist origin CORS yang ketat di server web.",
    category: "Cybersecurity Notes",
    level: "Intermediate",
    tags: ["Security", "HTTP", "Headers", "CORS"],
    date: "2026-12-23",
    readTime: "6 mnt",
    lang: "nginx",
    objectives: [
      "Memahami fungsi nosniff, X-Frame-Options, HSTS, dan CSP.",
      "Membatasi CORS hanya ke origin yang tepercaya.",
      "Memeriksa header respons memakai curl -I."
    ],
    concept: "Header keamanan membatasi perilaku browser seperti mengeksekusi skrip asing, membingkai halaman di iframe, atau mengirim cookie lintas situs. CORS harus dibatasi ke origin tepercaya di server dan tidak memakai wildcard bila kredensial diaktifkan.",
    syntax: 'add_header X-Content-Type-Options "nosniff" always;\nadd_header Content-Security-Policy "default-src \'self\'" always;',
    code: `add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;
add_header Content-Security-Policy "default-src 'self'; img-src 'self' data:; object-src 'none'" always;`,
    explanation: "nosniff mencegah browser menebak MIME type, X-Frame-Options menolak iframe lintas situs, HSTS memaksa HTTPS, dan CSP membatasi sumber skrip serta gambar. Untuk CORS, backend hanya boleh mengembalikan Access-Control-Allow-Origin berisi domain frontend yang terdaftar.",
    output: "curl -I https://example.com menampilkan header nosniff, DENY, HSTS, dan CSP pada setiap respons termasuk halaman error.",
    usage: "Aplikasi React yang memanggil API Rust atau Go serta situs dokumentasi yang memakai CDN terbatas.",
    mistake: "Memasang Access-Control-Allow-Origin wildcard bersamaan dengan Allow-Credentials true atau melonggarkan CSP dengan unsafe-inline tanpa kebutuhan.",
    bestPractice: "Mulai CSP dari default-src self, uji laporan CSP sebelum enforce, dan daftarkan origin CORS secara eksplisit.",
    exercise: "Periksa header respons sebuah situs dengan curl -I, lalu tentukan satu header yang belum ada dan tambahkan di konfigurasi Nginx.",
    officialUrl: "https://owasp.org/www-project-secure-headers/",
    officialLabel: "OWASP Secure Headers Project",
    youtubeUrl: "https://www.youtube.com/results?search_query=HTTP+security+headers+CORS+explained",
    youtubeChannel: "Web Dev Simplified",
    relatedTopics: ["Pencegahan SQL Injection dan XSS", "HTTP, HTTPS, dan TLS", "Konfigurasi Nginx HTTPS dengan Certbot"]
  }),
  buildDoc({
    id: "article:sec-10",
    slug: "sec-incident-response",
    title: "Respons Insiden dan Responsible Disclosure",
    excerpt: "Langkah triase awal, pengumpulan bukti log, dan pelaporan celah secara etis setelah insiden keamanan.",
    category: "Cybersecurity Notes",
    level: "Advanced",
    tags: ["Security", "Incident Response", "Logging"],
    date: "2026-12-24",
    readTime: "7 mnt",
    lang: "bash",
    objectives: [
      "Menyusun urutan triase insiden dari isolasi sampai pemulihan.",
      "Mengumpulkan bukti log dan koneksi tanpa merusak data.",
      "Melaporkan celah secara bertanggung jawab kepada pemilik sistem."
    ],
    concept: "Respons insiden berfokus pada penghentian dampak, preservasi bukti, akar masalah, dan pemulihan yang terverifikasi. Responsible disclosure mengharuskan peneliti memberi waktu wajar kepada pemilik sebelum mempublikasikan detail teknis.",
    syntax: "Identifikasi -> Isolasi -> Kumpulkan bukti -> Eradikasi -> Pulihkan -> Evaluasi",
    code: 'date -u\nlast -n 10\nsudo journalctl -u ssh --since "24 hours ago" --no-pager\nsudo ss -tulpn\nsudo ufw status verbose',
    explanation: "Catat waktu UTC sebelum perubahan, tinjau sesi login terakhir dan log SSH, lalu periksa port listening serta aturan firewall untuk menemukan akses atau layanan tak dikenal.",
    output: "Ringkasan waktu UTC, sepuluh sesi login terakhir, log SSH 24 jam, daftar port listening, dan status UFW siap dianalisis tanpa mengubah layanan.",
    usage: "Menangani kredensial bocor, brute force SSH, malware di VPS, dan pelaporan celah ke tim pengelola.",
    mistake: "Menghapus log atau langsung reboot server sebelum bukti dikumpulkan sehingga akar masalah hilang.",
    bestPractice: "Simpan salinan log di luar server, dokumentasikan timeline, dan gunakan kanal terenkripsi saat melaporkan celah.",
    exercise: "Buat template laporan singkat berisi waktu kejadian, aset terdampak, bukti log, dampak, dan langkah perbaikan.",
    officialUrl: "https://www.cisa.gov/topics/cybersecurity-best-practices",
    officialLabel: "CISA Cybersecurity Best Practices",
    youtubeUrl: "https://www.youtube.com/results?search_query=Incident+response+basics+cybersecurity",
    youtubeChannel: "NetworkChuck",
    relatedTopics: ["Analisis Log Autentikasi VPS", "Hardening Server Linux Menyeluruh", "Pengenalan Nmap (Lab Resmi)"]
  })
];
