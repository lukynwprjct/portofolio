import { IMG } from "./assets";

export type Badge = "official" | "local" | "draft";

export type Project = {
  title: string;
  role: string;
  cat: string;
  img: string | null;
  badge: Badge;
  desc: string;
  tech: string[];
  status: string;
  note: string;
};

export const PROJECTS: Project[] = [
  { title:"Kepemimpinan dan Manajemen Tim Esports Free Fire", role:"Team Captain (Kapten Tim Esports)", cat:"Kepemimpinan", img:IMG.esports, badge:"official",
    desc:"Terlibat dalam dunia kompetisi Esports Free Fire dengan mengikuti berbagai turnamen, termasuk FFML Nusantara Series – Malang Qualifier dan Clash Squad Whiz League (CSWL).",
    tech:["Esports","Team Management","Free Fire"], status:"Proyek resmi",
    note:"Turnamen: FFML Nusantara Series – Malang Qualifier, Clash Squad Whiz League (CSWL)." },
  { title:"Pengelolaan Usaha KOPI LOYO", role:"Owner & Founder — Business Manager", cat:"Bisnis", img:IMG.kopiLoyo, badge:"official",
    desc:"KOPI LOYO merupakan usaha di bidang Food & Beverage (F&B) yang berfokus pada penjualan berbagai minuman kopi dan non-kopi.",
    tech:["F&B","Branding","Operations"], status:"Proyek resmi",
    note:"Mengelola operasional, pemasaran, dan branding produk kopi." },
  { title:"Pengembangan Website UMKM dengan Fitur Layanan Pelanggan", role:"Full-Stack Web Developer & UI/UX Designer", cat:"Web", img:IMG.umkm, badge:"official",
    desc:"Banyak pelaku UMKM masih mengandalkan transaksi manual lewat pesan singkat tanpa katalog tertata. Pembeli sulit mengecek ketersediaan dan harga, dan respon admin yang lambat membuat calon pelanggan membatalkan pembelian.",
    tech:["Web","UI/UX","Customer Service"], status:"Proyek resmi",
    note:"Menyelesaikan masalah katalog manual dan respon admin lambat." },
  { title:"3D Printing & Desain Kustom (Gantungan Kunci & Merchandise)", role:"3D Printing Specialist & CAD Designer", cat:"Kreatif & 3D", img:IMG.print3d, badge:"official",
    desc:"Pembuatan produk fisik kustom yang fungsional dan personal—mulai dari komponen mekanik hingga merchandise seperti gantungan kunci—dengan tingkat presisi tinggi.",
    tech:["3D Printing","CAD","Bambu Lab P1S"], status:"Proyek resmi",
    note:"Mesin 3D printer profesional Bambu Lab P1S." },
  { title:"Produksi Radio Vintage & Speaker Bluetooth Kustom", role:"Hardware Developer", cat:"IoT & Hardware", img:IMG.radio, badge:"official",
    desc:"Proyek inovasi pembuatan perangkat audio fungsional berdesain retro, termasuk pesanan institusi seperti UPT PTKK Jakarta.",
    tech:["Hardware","Audio","Bluetooth"], status:"Proyek resmi",
    note:"Pesanan institusi (UPT PTKK Jakarta)." },
  { title:"Sistem Smart Farming & Irigasi Otomatis (ESP32)", role:"IoT & Embedded Systems Engineer", cat:"IoT & Hardware", img:IMG.smartfarm, badge:"official",
    desc:"Sistem otomatisasi penyiraman tanaman berbasis mikrokontroler ESP32 yang dapat dipantau real-time dari jarak jauh. Dashboard memiliki 4 zona lahan, kontrol pompa, threshold kelembapan, telemetry ThingsBoard, dan RPC.",
    tech:["ESP32","ThingsBoard","REST/RPC","Chart.js"], status:"Proyek resmi",
    note:"Dashboard 4 zona: kelembapan tanah, suhu, kontrol relay per lahan, histori." },
  { title:"LUXKY RC Spray Car (SprayBot)", role:"Hardware & Firmware Developer", cat:"IoT & Hardware", img:null, badge:"local",
    desc:"Modul penyemprot tanaman otomatis yang dipasang di belakang mobil RC. Dua kepala semprot bergerak naik-turun berlawanan arah, dikonfigurasi lewat halaman web.",
    tech:["ESP32","A4988","NEMA 17","DHT22","LittleFS","mDNS"], status:"Desain + firmware siap",
    note:"BOM 31 komponen (Rp2.329.000). Uji hardware lapangan belum terverifikasi." },
  { title:"Stoplamp Astrea Grand — Matrix WS2812B", role:"Firmware & Web Configurator", cat:"IoT & Hardware", img:null, badge:"local",
    desc:"Stoplamp custom untuk Honda Astrea Grand memakai matriks WS2812B 12×5 (60 LED) dengan ESP32. Ada configurator web dengan preview Canvas dan 12 mode lampu.",
    tech:["ESP32","WS2812B","FastLED","Vanilla JS","Canvas"], status:"Configurator siap, firmware prototipe",
    note:"Mode: Running, Rem, Sein, Hazard, Knight, Napas, Sapu, Strobo, Teks, Custom. BOM ±Rp230.000." },
  { title:"Luxky E-commerce — Platform Katalog & Dashboard", role:"Full-Stack Web Developer", cat:"Web", img:null, badge:"local",
    desc:"Platform e-commerce dark premium dengan katalog produk, inquiry WhatsApp, autentikasi, dan dashboard admin. Ada dua varian: React/Vite + Supabase dan versi Node.js local-store.",
    tech:["React","Vite","Tailwind","Supabase","Zustand"], status:"Prototipe / siap testing",
    note:"Produk, cart, order masih LocalStorage pada versi lokal. Deploy belum terverifikasi." },
  { title:"Athenk Feeder — Pemberi Pakan Ikan Otomatis", role:"IoT Firmware Developer", cat:"IoT & Hardware", img:null, badge:"local",
    desc:"Firmware ESP32 untuk pemberi pakan ikan terjadwal dengan monitoring stok pakan dalam tabung. Jadwal tetap jalan offline lewat RTC + NVS.",
    tech:["ESP32","DS3231","HC-SR04","LCD I2C","Servo","MQTT WSS"], status:"Firmware tersedia",
    note:"Batas 6 pemberian/jam, anti-dobel perintah via ID, telemetry fallback HTTPS." },
  { title:"ESP32 MQTT 8-Relay Controller", role:"Embedded Developer", cat:"IoT & Hardware", img:null, badge:"local",
    desc:"Kontrol 8 relay lewat MQTT dengan retained state dan status online/offline perangkat (LWT), cocok dipadukan dengan dashboard web.",
    tech:["ESP32","MQTT","PubSubClient","Wi-Fi"], status:"Sketch tersedia",
    note:"8 relay (GPIO 23,22,21,19,18,5,4,2), retained state + Last Will status." },
  { title:"Lithophane 3D from Photo", role:"3D & Creative Developer", cat:"Kreatif & 3D", img:IMG.lithophane, badge:"local",
    desc:"Konversi foto menjadi model 3D printable lithophane. STL binary sekitar 331.196 segitiga dengan preview PNG.",
    tech:["3D Modeling","STL","Lithophane"], status:"STL tersedia",
    note:"File: figure_lithophane.stl + preview lithophane_preview.png." },
  { title:"AI Company OS — Task Scheduler", role:"Backend Developer", cat:"Web", img:null, badge:"draft",
    desc:"Platform 'perusahaan AI' dengan scheduler tugas: antrian atomic, retry/backoff, idempotency, dan pembagian concurrency.",
    tech:["Node.js","SQLite","REST API"], status:"Perlu konfirmasi source",
    note:"Source & output test belum ditemukan di folder lokal. Status menunggu konfirmasi pemilik." },
  { title:"LUXKY Bot v4 — WhatsApp AI Assistant", role:"Bot Developer", cat:"Web", img:null, badge:"draft",
    desc:"Asisten WhatsApp AI dua peran: admin (akses database) dan customer (negosiasi + persetujuan deal), dengan katalog anti-halusinasi.",
    tech:["Baileys","Supabase","Node.js","LLM"], status:"Perlu konfirmasi source",
    note:"Source bot & screenshot belum ditemukan di folder lokal. Status menunggu konfirmasi pemilik." },
  { title:"Remotion Video — Programmatic Video", role:"Creative Developer", cat:"Kreatif & 3D", img:null, badge:"draft",
    desc:"Video yang dibuat secara programatik memakai Remotion (React).",
    tech:["React","Remotion","TypeScript"], status:"Perlu konfirmasi source",
    note:"Folder proyek kosong di lokal. Status menunggu konfirmasi pemilik." }
];

export const CERTS: Project[] = [];
export const AWARDS: Project[] = [];

export const badgeLabel: Record<Badge, string> = {
  official: "Resmi",
  local: "Lokal",
  draft: "Draft",
};

export type TabKey = "projects" | "certs" | "awards";

export const TAB_META: Record<TabKey, { title: string; sub: string; data: Project[] }> = {
  projects: {
    title: "Projects",
    sub: "Semua proyek yang sudah dibuat dan diverifikasi.",
    data: PROJECTS,
  },
  certs: {
    title: "Certificates",
    sub: "Belum ada sertifikat yang bisa diverifikasi.",
    data: CERTS,
  },
  awards: {
    title: "Awards",
    sub: "Belum ada penghargaan yang bisa diverifikasi.",
    data: AWARDS,
  },
};

export type CommentItem = { name: string; text: string; time: string; avatar: string | null };

export const SEED_COMMENTS: CommentItem[] = [
  { name: "Rina", text: "Desainnya rapi, suka bagian portfolio-nya.", time: "2 hari lalu", avatar: null },
  { name: "Bagas", text: "Proyek IoT-nya keren, lanjutkan!", time: "5 hari lalu", avatar: null },
  { name: "Sinta", text: "Semoga makin banyak proyek nyata.", time: "1 minggu lalu", avatar: null },
];

export const WHATSAPP = "6285755970913";
