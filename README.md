# portofolio-react

Portofolio Luky Irfandi, dipindahkan dari `portofolio-luky-v2.html` (v7) ke
React + TypeScript + Vite + Tailwind v4. Isinya sama: 15 proyek, tab, modal,
galeri, komentar demo, WhatsApp, dan tirai PORTOFOLIO.

## Versi

| Versi | Isi |
| --- | --- |
| **8.2.1** (ini) | Konsep `?konsep=1` disusun ulang mengikuti referensi orbit hero |
| 8.2.0 | Admin kontrol penuh (lokal) + folder melingkar di `?konsep=1` |
| 8.1.0 | Admin workspace terpisah + konsep tampilan `?konsep=1` |
| 8.0.2 | Film pembuka full-bleed (padding `section` v7 tidak bocor lagi) |
| 8.0.1 | Perbaikan layar kosong pada film pembuka, ErrorBoundary, meta OG |
| 8.0.0 | Migrasi v7 → React + film pembuka mode backdrop |
| 7.0.0 | Versi HTML tunggal (sumber desain) |

Riwayat lengkap ada di [`CHANGELOG.md`](./CHANGELOG.md).


## Menjalankan

```bash
npm run dev       # server pengembangan
npm run build     # tsc -b && vite build  -> dist/
npm run preview   # cek hasil build
npm run lint      # oxlint
```

`base: "./"` di `vite.config.ts`, jadi `dist/` bisa dibuka dari subfolder,
bukan hanya dari akar domain.

## Halaman

| URL | Isi |
| --- | --- |
| `/` | Portofolio lengkap, dibuka film + hero asli |
| `/?film=1` | Demo `stone-house-scroll-hero` utuh dari 21st.dev |
| `/?konsep=1` | Studi tampilan terang (Mindly) — belum final |
| `/admin.html` | Admin workspace, entry terpisah, `noindex` |

## Admin

`admin.html` adalah entry Vite sendiri. Portofolio publik tidak mengimpor apa pun
darinya, jadi bundle publik tetap sama. Isinya: ringkasan data nyata, daftar proyek
dengan pencarian/filter, panel detail, moderasi komentar demo, ekspor JSON, dan draf
lokal di `localStorage`.

Admin bisa mengedit, menambah, menghapus, mengganti foto, dan menggeser urutan
proyek. Hasilnya disimpan di browser (`luxky-content-v1`) dan langsung dipakai
situs publik di browser yang sama. Agar berlaku untuk semua pengunjung, salin
hasilnya ke `src/portfolio/data.ts` lalu commit/deploy.

Belum ada autentikasi: login masih eksternal (`login.php`).

## Film pembuka

Film dipakai sebagai pembuka lewat `mode="backdrop"`: kamera, grain, dan
handover-nya tetap, tetapi tidak satu pun teks fiktif komponen itu
direncanakan dirender ("Stone House", "Morne Clair", "Made for the heat",
empat "ruangan" karangan). Blok-blok itu benar-benar tidak ada di DOM, bukan
sekadar disembunyikan CSS, jadi tidak ikut terbaca pembaca layar atau mesin
pencari. Yang tampil hanya hero asli: judul v7, nama, peran, dan dua tombol.
Kredit kecil di bawah menyebut sumber filmnya.

Demo utuh tetap ada di `?film=1`, karena di situ teks fiktifnya memang
bagian dari demo.

## Struktur

```
src/
  portfolio/
    PortfolioPage.tsx        susunan halaman + state tab/modal + scroll UI
    data.ts                  15 PROJECTS asli, CERTS/AWARDS kosong
    assets.ts                impor gambar (URL ikut bundler)
    portfolio.css            CSS v7, dipisah dari halaman
    sections/                FilmHero, Nav, About, Journey, Skill, Work,
                             Transition, Detail, Gallery, Contact, Footer, Modal
                             (Hero.tsx = hero v7 lama, disimpan sebagai acuan)
  components/ui/
    stone-house-scroll-hero.tsx   komponen 21st.dev + prop mode="backdrop"
  assets/portfolio/          foto proyek asli
  index.css                  Tailwind v4 tanpa preflight
public/                      favicon, PORTOFOLIO-HRD.pdf
```

`src/components/ui` adalah path default shadcn, jadi `npx shadcn add <x>`
menaruh komponen baru di tempat yang sama dan alias `@/components/ui` di
`components.json` tetap menemukannya.

## Catatan teknis

- **Tailwind tanpa preflight.** `index.css` hanya mengimpor `theme.css` dan
  `utilities.css`. Preflight akan menimpa reset yang sudah dipakai desain v7
  (ukuran `h1`–`h4`, `button`, `img`).
- **Gambar lewat impor, bukan string `assets/...`.** Dengan `base: "./"`,
  path relatif yang ditulis sebagai string akan pecah saat dibuka dari
  subfolder. `url()` di CSS dan `img` di TSX sekarang diurus Vite.
- **TypeScript dipin ke 5.9.** `tsc` 7 butuh paket native
  `@typescript/typescript-android-arm64` yang tidak ada di Termux.
- **`prefers-reduced-motion` dihormati.** Tirai PORTOFOLIO jadi satu layar
  statis, dan komponen film memakai poster.
- **Tidak ada data palsu.** `CERTS = []`, `AWARDS = []`; komentar diberi
  label "Demo Lokal"; form kontak hanya membuka WhatsApp, tidak mengaku
  mengirim ke server.
- **Aset film memakai CDN 21st.dev** (`cdn.21st.dev`), jadi butuh internet
  saat runtime. Untuk produksi, film dan audio sebaiknya di-self-host.
