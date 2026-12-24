import { buildDoc } from "../catalogHelper";

export default [
  buildDoc({
    id: "article:net-8",
    slug: "net-ipv6-basics",
    title: "IPv6 Dasar dan Alamat Link-Local",
    excerpt: "Format alamat 128-bit, prefix /64, alamat link-local, dan perintah inspeksi IPv6 di Linux.",
    category: "Networking Notes",
    level: "Intermediate",
    tags: ["Networking", "IPv6", "Linux"],
    date: "2026-12-22",
    readTime: "6 mnt",
    lang: "text",
    objectives: [
      "Menjelaskan representasi alamat IPv6 dan aturan penyingkatan nol.",
      "Membedakan global unicast, link-local fe80::/10, dan loopback ::1.",
      "Memeriksa alamat serta rute IPv6 di Linux."
    ],
    concept: "IPv6 memakai 128 bit yang ditulis sebagai delapan kelompok heksadesimal. Satu rangkaian nol berurutan boleh dipadatkan dengan tanda dua titik dua kali atau satu kali. Prefix /64 lazim dipakai untuk satu segmen LAN sehingga 64 bit sisanya menjadi interface ID.",
    syntax: "ip -6 addr show\nip -6 route show\nping -6 -c 3 2001:4860:4860::8888",
    code: `2001:0db8:0000:0000:0000:0000:0000:0010
2001:db8::10
fe80::1%eth0
::1
ip -6 addr show dev eth0
ping -6 -c 3 2001:4860:4860::8888`,
    explanation: "Alamat lengkap 2001:0db8:0000:0000:0000:0000:0000:0010 disingkat menjadi 2001:db8::10. Alamat fe80::1%eth0 adalah link-local yang hanya berlaku di antarmuka eth0, sedangkan ::1 adalah loopback. Ping -6 menguji rute IPv6.",
    output: "Alamat 2001:0db8:0000:0000:0000:0000:0000:0010 disingkat menjadi 2001:db8::10, alamat link-local tampil dengan zona antarmuka, dan ping IPv6 menerima 3 balasan.",
    usage: "Menghubungkan server modern, membaca log firewall, dan menyiapkan jaringan lab dual-stack.",
    mistake: "Memakai pemadatan dua titik dua kali dalam satu alamat atau salah menentukan prefix /64 pada satu LAN.",
    bestPractice: "Gunakan prefix /64 per LAN dan uji konektivitas dengan ping -6 serta traceroute6.",
    exercise: "Tulis bentuk singkat dari 2001:0db8:0000:0001:0000:0000:0000:00ff lalu cek alamat IPv6 laptop dengan ip -6 addr.",
    officialUrl: "https://www.rfc-editor.org/rfc/rfc8200",
    officialLabel: "RFC 8200: IPv6 Specification",
    youtubeUrl: "https://www.youtube.com/results?search_query=IPv6+basics+tutorial+NetworkChuck",
    youtubeChannel: "NetworkChuck",
    relatedTopics: ["IP Address, Subnet, dan CIDR", "Model OSI dan TCP/IP", "Diagnostik Jaringan dan Latensi"]
  }),
  buildDoc({
    id: "article:net-9",
    slug: "net-ethernet-arp",
    title: "Ethernet, ARP, dan Dasar Switching",
    excerpt: "Membaca alamat MAC, tabel ARP atau neighbor, dan memahami cara switch meneruskan frame di LAN.",
    category: "Networking Notes",
    level: "Beginner",
    tags: ["Networking", "Ethernet", "ARP"],
    date: "2026-12-23",
    readTime: "6 mnt",
    lang: "bash",
    objectives: [
      "Membedakan alamat MAC dan alamat IP.",
      "Membaca tabel ARP atau neighbor untuk memetakan IP lokal ke MAC.",
      "Memahami peran switch dan VLAN dalam segmentasi LAN."
    ],
    concept: "Ethernet mengirim frame berdasarkan alamat MAC 48-bit. Switch mempelajari port sumber setiap frame dan meneruskan berdasarkan tabel MAC, sedangkan ARP menerjemahkan IP lokal ke MAC tujuan sebelum frame dikirim.",
    syntax: "ip link show\nip neigh show\nbridge link show",
    code: "ip link show eth0\nip neigh show\nbridge link show",
    explanation: "ip link menampilkan status fisik serta alamat MAC antarmuka. ip neigh memperlihatkan cache ARP atau neighbor discovery, dan bridge link memperlihatkan port bridge beserta informasi VLAN di Linux.",
    output: "eth0 menampilkan link/ether dengan alamat MAC perangkat, tabel neighbor memuat gateway 192.168.1.1 dengan status REACHABLE, dan bridge link menampilkan port fisik yang aktif.",
    usage: "Diagnosis perangkat yang tidak mendapat IP di LAN kantor, lab sekolah, atau hypervisor Linux.",
    mistake: "Mengira switch meneruskan frame berdasarkan alamat IP padahal forwarding Layer 2 memakai alamat MAC.",
    bestPractice: "Gunakan VLAN untuk memisahkan jaringan tamu dan perangkat penting, serta pantau adanya duplikasi MAC.",
    exercise: "Jalankan ip neigh show, cari pasangan IP dan MAC gateway, lalu cocokkan dengan ip link show pada antarmuka aktif.",
    officialUrl: "https://wiki.archlinux.org/title/Network_configuration",
    officialLabel: "Arch Wiki: Network Configuration",
    youtubeUrl: "https://www.youtube.com/results?search_query=Ethernet+ARP+switch+basics+NetworkChuck",
    youtubeChannel: "NetworkChuck",
    relatedTopics: ["Model OSI dan TCP/IP", "Routing, NAT, dan VLAN", "IP Address, Subnet, dan CIDR"]
  }),
  buildDoc({
    id: "article:net-10",
    slug: "net-wireguard-vpn",
    title: "VPN WireGuard Dasar",
    excerpt: "Menyiapkan antarmuka WireGuard, bertukar kunci publik, dan mengaktifkan tunnel VPN di Linux.",
    category: "Networking Notes",
    level: "Advanced",
    tags: ["Networking", "VPN", "WireGuard"],
    date: "2026-12-24",
    readTime: "7 mnt",
    lang: "bash",
    objectives: [
      "Menghasilkan pasangan private dan public key WireGuard.",
      "Mengaktifkan antarmuka wg0 melalui wg-quick dan memeriksa handshake peer.",
      "Memahami peran AllowedIPs dalam menentukan rute yang melewati tunnel."
    ],
    concept: "WireGuard membentuk tunnel UDP terenkripsi dengan pasangan kunci Curve25519. Setiap peer mengenali kunci publik lawan dan daftar AllowedIPs, sehingga konfigurasi ringan dan cepat dibanding VPN tradisional.",
    syntax: "wg genkey | tee private.key | wg pubkey > public.key\nsudo wg-quick up wg0\nsudo wg show",
    code: "sudo pacman -S wireguard-tools\nwg genkey | tee private.key | wg pubkey > public.key\nsudo wg-quick up wg0\nsudo wg show\nsudo wg-quick down wg0",
    explanation: "wg genkey membuat private key dan wg pubkey menurunkan public key. wg-quick membaca konfigurasi di /etc/wireguard/wg0.conf untuk alamat, peer, dan AllowedIPs. wg show memeriksa handshake serta transfer data peer.",
    output: "Antarmuka wg0 aktif, wg show menampilkan peer dengan handshake terbaru, dan tunnel tetap dapat diakses sampai wg-quick down dijalankan.",
    usage: "Mengakses layanan internal VPS dari laptop dan menghubungkan lab sekolah antar lokasi.",
    mistake: "Membagikan private key atau menulis AllowedIPs 0.0.0.0/0 tanpa mengatur routing dan DNS sehingga koneksi keluar gagal.",
    bestPractice: "Batasi AllowedIPs ke subnet yang dibutuhkan, simpan private key dengan izin 600, dan buka hanya port UDP WireGuard di firewall.",
    exercise: "Buat pasangan kunci baru, aktifkan tunnel wg0 dengan satu peer, lalu verifikasi handshake memakai sudo wg show.",
    officialUrl: "https://www.wireguard.com/quickstart/",
    officialLabel: "WireGuard Quick Start",
    youtubeUrl: "https://www.youtube.com/results?search_query=WireGuard+VPN+setup+tutorial+NetworkChuck",
    youtubeChannel: "NetworkChuck",
    relatedTopics: ["Routing, NAT, dan VLAN", "Keamanan Jaringan dan Firewalling", "SSH Key, Transfer File, dan Port Forwarding"]
  })
];
