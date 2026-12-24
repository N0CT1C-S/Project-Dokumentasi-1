import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    "id": "article:net-1",
    "slug": "net-osi-tcpip",
    "title": "Model OSI dan TCP/IP",
    "excerpt": "Memetakan alur paket dari kabel fisik/Wi-Fi sampai protokol aplikasi HTTP dan SSH.",
    "category": "Networking Notes",
    "level": "Beginner",
    "tags": [
      "Networking",
      "OSI",
      "TCP/IP"
    ],
    "date": "2026-12-15",
    "readTime": "6 mnt",
    "lang": "text",
    "objectives": [
      "Memetakan 7 lapis OSI ke 4 lapis TCP/IP.",
      "Memahami kapan memakai TCP (reliable) vs UDP (latensi rendah).",
      "Mendiagnosa masalah jaringan terstruktur lapis demi lapis."
    ],
    "concept": "Enkapsulasi membungkus data aplikasi ke segmen TCP/UDP, paket IP, frame Ethernet/Wi-Fi, lalu sinyal fisik. Saat troubleshoot, ikuti urutan bawah ke atas agar tidak menebak-nebak.",
    "diagram": "OSI 7-5 Application/Session  <-> TCP/IP Application (HTTP, SSH, DNS)\nOSI 4   Transport            <-> TCP/IP Transport (TCP, UDP)\nOSI 3   Network              <-> TCP/IP Internet (IPv4, IPv6, ICMP)\nOSI 2-1 Data Link / Physical <-> TCP/IP Link (Ethernet, Wi-Fi)",
    "syntax": "Layer 1/2 -> Link/IP -> Transport (Port) -> Application",
    "code": "HTTPS (443) -> TCP Handshake (SYN, SYN-ACK, ACK) -> IP Routing -> Frame Wi-Fi/LAN",
    "explanation": "TCP menjamin paket tiba lengkap dan berurutan; UDP menghilangkan handshake agar game online, voice, dan DNS tetap cepat.",
    "output": "Diagram enkapsulasi menampilkan urutan HTTPS -> TCP handshake -> IP routing -> frame Wi-Fi/LAN.",
    "usage": "Fondasi lab TKJ, troubleshooting API gagal terhubung, dan analisis firewall.",
    "mistake": "Langsung menyalahkan kode aplikasi padahal link Wi-Fi, gateway, atau DNS belum berjalan.",
    "bestPractice": "Uji berurutan: ip link -> ping gateway -> ping IP publik -> dig DNS -> curl endpoint.",
    "exercise": "Kelompokkan protokol berikut ke layer TCP/IP: ARP, ICMP, UDP, DNS, SSH, dan Ethernet.",
    "officialUrl": "https://www.ietf.org/standards/rfcs/",
    "officialLabel": "IETF RFC Standards",
    "youtubeUrl": "https://www.youtube.com/results?search_query=OSI%20Model%20TCP%20IP%20Explained%20NetworkChuck",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "IP Address, Subnet, dan CIDR",
      "DNS dan Port Penting",
      "Diagnostik Jaringan dan Paket"
    ]
  }),
  buildDoc({
    "id": "article:net-2",
    "slug": "net-ip-subnet",
    "title": "IP Address, Subnet, dan CIDR",
    "excerpt": "Perhitungan prefix CIDR, blok host usable, dan segmentasi IP privat.",
    "category": "Networking Notes",
    "level": "Beginner",
    "tags": [
      "Networking",
      "IP",
      "CIDR"
    ],
    "date": "2026-12-16",
    "readTime": "7 mnt",
    "lang": "text",
    "objectives": [
      "Menghitung jumlah host usable dari prefix CIDR (/24 sampai /32).",
      "Membedakan alamat network, host, dan broadcast.",
      "Mengenali rentang IP privat RFC 1918."
    ],
    "concept": "Notasi CIDR /n menandakan n bit pertama adalah ID jaringan dan sisanya (32-n) bit untuk alamat host. Dua alamat dicadangkan untuk network ID dan broadcast (kecuali /31 point-to-point dan /32 single host).",
    "syntax": "Host usable = 2^(32 - prefix) - 2",
    "code": "/24  mask 255.255.255.0   -> 254 host usable\n/25  mask 255.255.255.128 -> 126 host usable\n/26  mask 255.255.255.192 -> 62 host usable\n/28  mask 255.255.255.240 -> 14 host usable\n/30  mask 255.255.255.252 -> 2 host usable\n/32  mask 255.255.255.255 -> 1 host spesifik",
    "explanation": "Pada 192.168.10.0/26, rentang pertama adalah .0 (network), .1-.62 (usable), dan .63 (broadcast).",
    "output": "Tabel prefix /24 sampai /32 tampil lengkap dengan subnet mask dan jumlah host usable-nya.",
    "usage": "Pembagian IP lab sekolah, allowlist /32 pada UFW, dan perencanaan subnet VLAN.",
    "mistake": "Memasukkan alamat network atau broadcast sebagai IP statis perangkat.",
    "bestPractice": "Gunakan rentang privat 10.0.0.0/8 atau 192.168.0.0/16 dan /32 untuk aturan firewall IP tunggal.",
    "exercise": "Tentukan alamat network, host usable pertama-terakhir, dan broadcast untuk 192.168.1.130/26.",
    "officialUrl": "https://www.arin.net/resources/guide/ipv4/",
    "officialLabel": "ARIN: IPv4 Addressing Guide",
    "youtubeUrl": "https://www.youtube.com/watch?v=5WfiTHiU4x8",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "Model OSI dan TCP/IP",
      "Routing, NAT, dan VLAN",
      "Keamanan Jaringan dan Firewalling"
    ]
  }),
  buildDoc({
    "id": "article:net-3",
    "slug": "net-dns-ports",
    "title": "DNS dan Port Layanan Penting",
    "excerpt": "Cara kerja record DNS (A, AAAA, CNAME, TXT) dan pemetaan port server.",
    "category": "Networking Notes",
    "level": "Intermediate",
    "tags": [
      "Networking",
      "DNS",
      "Ports"
    ],
    "date": "2026-12-17",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Membedakan record DNS A, AAAA, CNAME, MX, dan TXT.",
      "Menguji propagasi domain dengan dig dan memeriksa port lokal via ss.",
      "Mengetahui port well-known penting."
    ],
    "concept": "DNS menerjemahkan nama domain ke IP address melalui cache resolver rekursif. TTL menentukan berapa lama hasil DNS disimpan sementara sebelum dicek ulang.",
    "syntax": "dig domain.com A +short\nss -tulpn",
    "code": "dig example.com A +short\ndig example.com TXT +short\nss -tulpn | grep -E ':(22|80|443|3000)'",
    "explanation": "ss -tulpn menampilkan seluruh socket TCP/UDP berstatus LISTEN beserta PID/nama program yang membukanya.",
    "output": "IP publik example.com untuk record A, nilai TXT domain, dan daftar socket LISTEN pada port 22, 80, 443, atau 3000.",
    "usage": "Menghubungkan domain ke IP VPS, verifikasi SSL/TLS, dan cek bentrok port backend.",
    "mistake": "Langsung panik mengira server mati padahal propagasi TTL DNS belum selesai.",
    "bestPractice": "Turunkan TTL sebelum migrasi IP VPS dan batasi port publik hanya ke layanan yang memang dibutuhkan.",
    "exercise": "Cek IP publik domain favorit memakai dig +short dan identifikasi port lokal yang LISTEN di perangkat Anda.",
    "officialUrl": "https://www.cloudflare.com/learning/dns/what-is-dns/",
    "officialLabel": "Cloudflare Learning: DNS",
    "youtubeUrl": "https://www.youtube.com/results?search_query=DNS%20Explained%20Fireship%20NetworkChuck",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "HTTP, HTTPS, dan TLS",
      "Referensi Port Jaringan Umum",
      "Troubleshooting Jaringan, DNS, dan TLS"
    ]
  }),
  buildDoc({
    "id": "article:net-4",
    "slug": "net-http-tls",
    "title": "HTTP, HTTPS, dan TLS",
    "excerpt": "Anatomi request/response HTTP, headers penting, serta enkripsi sertifikat TLS.",
    "category": "Networking Notes",
    "level": "Intermediate",
    "tags": [
      "Networking",
      "HTTP",
      "TLS"
    ],
    "date": "2026-12-18",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Membaca headers request/response dan status kode HTTP.",
      "Memahami peran enkripsi dan verifikasi sertifikat pada HTTPS/TLS.",
      "Menguji endpoint cepat dengan curl -I dan curl -v."
    ],
    "concept": "HTTP mentransmisikan teks polos sehingga rentan disadap di Wi-Fi publik. HTTPS membungkus HTTP di dalam TLS yang menjamin kerahasiaan, integritas pesan, dan keaslian identitas server.",
    "syntax": "curl -sS -I https://example.com",
    "code": "curl -I https://example.com\ncurl -sS -o /dev/null -w \"%{http_code} %{time_total}s\\n\" https://example.com",
    "explanation": "Perintah kedua hanya mencetak status kode HTTP dan total waktu respons tanpa memenuhi terminal dengan HTML.",
    "output": "200 0.142s",
    "usage": "Debugging API Axum, verifikasi redirect HTTP ke HTTPS, dan audit header keamanan.",
    "mistake": "Mematikan verifikasi TLS (curl -k) di skrip produksi sehingga membuka celah serangan MitM.",
    "bestPractice": "Otomatiskan pembaruan sertifikat TLS memakai Certbot/ACME dan paksa redirect port 80 ke 443.",
    "exercise": "Jalankan curl -I pada satu domain HTTPS dan catat header server, content-type, serta cache-control.",
    "officialUrl": "https://www.cloudflare.com/learning/ssl/what-is-tls/",
    "officialLabel": "Cloudflare Learning: TLS",
    "youtubeUrl": "https://www.youtube.com/results?search_query=How%20HTTPS%20TLS%20Works%20Fireship",
    "youtubeChannel": "Fireship",
    "relatedTopics": [
      "Referensi HTTP Status Codes",
      "Konfigurasi Nginx Reverse Proxy",
      "Fetch API dan AbortController"
    ]
  }),
  buildDoc({
    "id": "article:net-5",
    "slug": "net-routing-nat-vlan",
    "title": "Routing, NAT, dan VLAN",
    "excerpt": "Memahami default gateway, translasi IP privat ke publik, serta segmentasi VLAN.",
    "category": "Networking Notes",
    "level": "Intermediate",
    "tags": [
      "Networking",
      "Routing",
      "VLAN"
    ],
    "date": "2026-12-19",
    "readTime": "7 mnt",
    "lang": "bash",
    "objectives": [
      "Membaca tabel routing Linux (ip route).",
      "Memahami peran NAT pada router ISP/rumah.",
      "Mengerti mengapa VLAN memisahkan trafik server, klien, dan IoT."
    ],
    "concept": "Router menentukan jalur keluar berdasarkan prefix paling spesifik (longest prefix match) di tabel routing. NAT menerjemahkan banyak IP privat ke satu IP publik, sedangkan VLAN memisahkan broadcast domain di satu switch fisik.",
    "syntax": "ip addr\nip route show",
    "code": "ip -br addr\nip route show\ntraceroute -n 1.1.1.1",
    "explanation": "ip -br addr menampilkan ringkasan interface dan IP secara ringkas satu baris per interface.",
    "output": "Ringkasan interface beserta IP, tabel route dengan default gateway, dan jejak hop menuju 1.1.1.1.",
    "usage": "Konfigurasi lab jaringan TKJ, troubleshooting koneksi gagal keluar LAN, dan isolasi server.",
    "mistake": "Membuat dua gateway default sekaligus tanpa mengatur metric yang menyebabkan trafik keluar tersasar.",
    "bestPractice": "Pisahkan segmen manajemen server dari perangkat tamu memakai VLAN dan ACL.",
    "exercise": "Catat default gateway dan IP interface aktif pada mesin Linux Anda memakai ip route.",
    "officialUrl": "https://man7.org/linux/man-pages/man8/ip-route.8.html",
    "officialLabel": "Linux man-pages: ip-route",
    "youtubeUrl": "https://www.youtube.com/watch?v=B1vqKQIPxr0",
    "youtubeChannel": "NetworkChuck",
    "relatedTopics": [
      "IP Address, Subnet, dan CIDR",
      "Diagnostik Jaringan dan Paket",
      "Keamanan Jaringan dan Firewalling"
    ]
  }),
  buildDoc({
    "id": "article:net-6",
    "slug": "net-diagnostics",
    "title": "Diagnostik Jaringan dan Latensi",
    "excerpt": "Melacak packet loss, latensi tinggi, dan jalur routing memakai ping, mtr, dan ss.",
    "category": "Networking Notes",
    "level": "Advanced",
    "tags": [
      "Networking",
      "Troubleshooting",
      "Diagnostics"
    ],
    "date": "2026-12-20",
    "readTime": "6 mnt",
    "lang": "bash",
    "objectives": [
      "Membedakan latensi Wi-Fi lokal, modem ISP, dan hop tujuan.",
      "Menguji konektivitas port TCP tanpa mengandalkan ICMP ping.",
      "Menemukan socket yang macet di server Linux."
    ],
    "concept": "Banyak VPS memblokir ICMP ping sehingga server terlihat mati walau port 443 sehat. Alat seperti nc -zv atau curl menguji port TCP layanan yang sebenarnya.",
    "syntax": "ping -c 4 gateway\nnc -zv host port",
    "code": "ping -c 4 1.1.1.1\nnc -zv -w 3 127.0.0.1 80\nss -s",
    "explanation": "ss -s menampilkan ringkasan jumlah total socket TCP/UDP yang aktif, established, maupun time-wait.",
    "output": "Empat balasan ping ke 1.1.1.1, status port 80 lokal (open atau refused), dan ringkasan jumlah socket TCP/UDP aktif.",
    "usage": "Mencari penyebab ping tinggi saat bermain game, lambatnya API VPS, atau port belum terbuka.",
    "mistake": "Menyimpulkan server down hanya karena ping RTO padahal firewall menolak ICMP.",
    "bestPractice": "Uji port target spesifik memakai nc -zv atau curl dan bandingkan latensi kabel Ethernet vs Wi-Fi.",
    "exercise": "Jalankan ss -s dan bandingkan waktu ping 4 kali ke gateway lokal vs 1.1.1.1.",
    "officialUrl": "https://man7.org/linux/man-pages/man8/ss.8.html",
    "officialLabel": "Linux man-pages: ss",
    "youtubeUrl": "https://www.youtube.com/results?search_query=Linux%20Networking%20Troubleshooting%20Commands%20Learn%20Linux%20TV",
    "youtubeChannel": "Learn Linux TV",
    "relatedTopics": [
      "Model OSI dan TCP/IP",
      "Troubleshooting Jaringan, DNS, dan TLS",
      "DNS dan Port Layanan Penting"
    ]
  }),
  buildDoc({
    "id": "article:net-7",
    "slug": "net-firewall-security",
    "title": "Keamanan Jaringan dan Firewalling",
    "excerpt": "Konsep stateful firewall, attack surface minimization, dan proteksi rate limiting.",
    "category": "Networking Notes",
    "level": "Advanced",
    "tags": [
      "Networking",
      "Firewall",
      "Security"
    ],
    "date": "2026-12-21",
    "readTime": "6 mnt",
    "lang": "text",
    "objectives": [
      "Memahami perbedaan stateless dan stateful firewall.",
      "Meminimalkan attack surface server produksi.",
      "Mengombinasikan UFW, reverse proxy, dan Fail2ban."
    ],
    "concept": "Firewall stateful melacak status koneksi sehingga balasan dari request keluar tetap diizinkan masuk. Prinsip utamanya adalah default deny incoming lalu membuka seminimal mungkin port publik.",
    "diagram": "Internet -> Firewall (izinkan 22/80/443 saja)\n              -> Port 80/443: Nginx Reverse Proxy\n                   -> 127.0.0.1:3000 (API Rust tertutup dari luar)\n                   -> 127.0.0.1:5432 (DB tertutup dari luar)",
    "syntax": "Default Deny Incoming + Explicit Allowlist + Internal Loopback Bind",
    "code": "Publik   : 22 (SSH key only / limit), 80 (redirect), 443 (HTTPS)\nInternal : 3000 (API), 5432 (DB), 6379 (Cache) -> bind 127.0.0.1",
    "explanation": "Mengikat database dan backend ke loopback mencegah akses langsung meskipun aturan firewall sempat mati saat maintenance.",
    "output": "Kebijakan port tampil: publik hanya 22, 80, 443; port 3000, 5432, dan 6379 dibatasi ke loopback 127.0.0.1.",
    "usage": "Arsitektur keamanan dasar VPS cloud dan jaringan server sekolah/lab.",
    "mistake": "Membuka port database 3306 atau 5432 ke 0.0.0.0/0 untuk memudahkan koneksi remote.",
    "bestPractice": "Gunakan SSH tunnel atau VPN privat (WireGuard) ketika perlu mengakses port administratif internal.",
    "exercise": "Buat diagram port publik dan port internal untuk server yang menjalankan website statis, API port 3000, dan database.",
    "officialUrl": "https://ubuntu.com/server/docs/firewalls",
    "officialLabel": "Ubuntu Server Docs: Firewalls",
    "youtubeUrl": "https://www.youtube.com/watch?v=-CzvPjZ9hp8",
    "youtubeChannel": "HackerSploit",
    "relatedTopics": [
      "Konfigurasi UFW Firewall",
      "SSH Hardening di VPS Linux",
      "Hardening Server Linux"
    ]
  }),
];
