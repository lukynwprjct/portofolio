# Changelog

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/), versi mengikuti
[SemVer](https://semver.org/lang/id/).

## [8.2.1] — 2026-12-15

### Changed
- Hero `?konsep=1` disusun ulang agar sesuai referensi orbit hero: potret
  besar di tengah-bawah, cincin kartu kaca 3D melengkung di sekitar kepala,
  tiga kartu foto (Esports FF, 3D Printing, SprayBot) bercampur kartu teks,
  plus dua kartu catatan di kiri/kanan dengan garis penghubung melengkung.
- Cincin miring dengan perspektif 3D dan bergoyang pelan; berhenti saat
  `prefers-reduced-motion`. Label, kategori, dan foto tetap 8 proyek nyata
  dari `data.ts`; tidak ada copy atau angka karangan dari referensi.

## [8.2.0] — 2026-12-15

### Changed
- **Admin sekarang benar-benar mengontrol**, bukan memantau. Ringkasan statistik
  diganti halaman Proyek yang bisa: mengedit semua field, mengganti foto dari
  aset yang ada, menghapus, menambah, dan menggeser urutan proyek.
- Perubahan admin disimpan sebagai salinan lokal (`luxky-content-v1`) dan
  **langsung dipakai portofolio publik di browser yang sama** lewat
  `applyLocalContent()` sebelum React mount.
- Tombol "Salin data.ts" / "Ekspor JSON" untuk memindahkan hasil kontrol agar
  permanen bagi semua pengunjung. Reset mengembalikan data asli.
- Folder proyek di `?konsep=1` kini **melingkar mengelilingi potret** di atas
  panggung 3D: tiap folder punya kedalaman depan/belakang dan sedikit menoleh
  ke arah potret, dengan bahan kaca buram, kilau, dan bayangan lembut. Diambil
  dari 8 proyek nyata di `data.ts` (7 berfoto + SprayBot). Tombol CTA dan pil
  navigasi ikut memakai gaya kaca; gerak berlebih tetap mati saat
  `prefers-reduced-motion`.
- Halaman admin tetap entry terpisah, `noindex`, dan tidak ditautkan dari situs.

### Notes
- Salinan lokal tidak mengubah server. Untuk publikasi, salin hasilnya ke
  `src/portfolio/data.ts` lalu commit/deploy.
- Belum ada autentikasi.

## [8.1.0] — 2026-12-14

### Added
- **Admin workspace di `/admin.html`** — entry Vite terpisah, jadi tidak ikut dimuat
  oleh portofolio publik dan tidak menambah bundle-nya. Berisi Ringkasan, Proyek,
  Komentar, dan Pengaturan.
- Statistik nyata dari `data.ts` (15 proyek, 6 resmi, 7 berfoto, 3 perlu konfirmasi),
  sebaran kategori, dan indikator kesiapan data.
- Pencarian + filter kategori, panel detail proyek, salin JSON, ekspor seluruh data,
  moderasi komentar demo, dan formulir **draf lokal** (tersimpan di `localStorage`,
  belum mengubah situs publik).
- `?konsep=1` — studi tampilan terang/editorial sebagai percobaan, dimuat malas
  (`lazy`) sehingga tidak membebani halaman utama. Slot `portrait-cutout.png`
  disiapkan untuk potret tanpa latar.
- Halaman admin memakai `noindex, nofollow` dan tidak ditautkan dari portofolio.

### Changed
- Komentar demo yang kosong (`[]`) sekarang dihormati; sebelumnya daftar contoh
  muncul lagi setelah semua komentar dihapus.

### Notes
- Admin belum punya autentikasi sendiri. Login masih mengarah ke `login.php` eksternal.
  Jangan menyimpan data sensitif di draf lokal.

## [8.0.2] — 2026-12-14

### Fixed
- **Film pembuka tidak full-bleed di HP.** Aturan v7 `section{padding:96px 22px}`
  (dan versi mobile `section{padding:72px 16px}`) ikut mengenai `<section class="stone-house">`,
  sehingga film menyusut 22px kiri-kanan dan turun 96px dari atas — terlihat seperti kartu.
  Padding sekarang dibatasi ke `main > section`, jadi film pembuka dan demo `?film=1` selebar layar.

## [8.0.1] — 2026-12-14

Rilis perbaikan. Tidak ada perubahan desain.

### Fixed
- **Layar navy kosong setelah film pembuka.** Aturan CSS hero v7 `#home{display:flex;
  overflow:clip}` ikut menempel ke pembungkus film yang memakai `id="home"`. `overflow:clip`
  pada leluhur mematikan `position:sticky` pada frame film, sehingga setelah satu layar
  scroll tersisa ±2 layar navy kosong. Aturan sekarang dibatasi ke `#home.hero` (hero v7
  lama) dan `.film-hero` diberi `display:block; overflow:visible`.
- `?film=1` tetap memakai komponen 21st.dev utuh, tidak terpengaruh perubahan di atas.

### Added
- `ErrorBoundary` di akar aplikasi: satu error render tidak lagi membuat halaman blank,
  melainkan menampilkan pesan, tombol muat ulang, dan tautan WhatsApp.
- Meta `og:*`, `twitter:card`, dan `author` untuk pratinjau tautan.
- `CHANGELOG.md` dan penanda versi di `package.json` / README.

### Changed
- `<html lang="en">` → `lang="id"` (isi portofolio berbahasa Indonesia).
- Aset yang tidak pernah dirujuk dihapus: `hero-landscape.jpg` (200 KB),
  `portrait-about.webp` (52 KB), `public/icons.svg` (8 KB).

## [8.0.0] — 2026-12-14

Migrasi desain v7 ke aplikasi React. v7 tetap menjadi sumber kebenaran desain.

### Added
- React 19 + Vite 8 + TypeScript 5.9 + Tailwind v4 (impor `theme.css` + `utilities.css`
  tanpa preflight, agar reset v7 tidak tertimpa).
- Seluruh bagian v7 sebagai komponen: Nav, Hero film, About, Journey, Skill, Work,
  Transition (tirai PORTOFOLIO), Detail (tab + carousel + 15 kartu), Gallery, Contact,
  Footer, Modal.
- Film pembuka memakai `stone-house-scroll-hero` dari 21st.dev dengan prop baru
  `mode="backdrop"`: kamera dan grain dipakai, semua teks fiktif ("Stone House",
  "Morne Clair", "Made for the heat") tidak dirender sama sekali.
- Route `?film=1` untuk demo 21st.dev apa adanya.
- Data asli dipindah ke `src/portfolio/data.ts`: 15 proyek, `CERTS = []`, `AWARDS = []`.
- Gambar diimpor lewat bundler (`src/portfolio/assets.ts`) supaya tetap benar saat
  dibuka dari subfolder maupun GitHub Pages.
- Komentar demo tersimpan di `localStorage`, form kontak membuka WhatsApp, modal dengan
  focus trap dan Esc.

### Kept
- `portofolio-luky-v2.html`, `portofolio-interaktif.html`, `portofolio-luky-v7.html`, dan
  `portofolio-luky-v7-standalone.html` tidak diubah.

## [7.0.0] — 2026-12-13

Versi HTML tunggal: desain lengkap dengan tirai PORTOFOLIO gelap→terang, 15 proyek,
galeri polaroid, dan komentar demo. Menjadi acuan desain untuk v8.
