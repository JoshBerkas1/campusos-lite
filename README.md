# CampusOS Lite

Dashboard sekolah interaktif untuk memantau **gedung, ruangan, fasilitas, kondisi ruangan, dan laporan kerusakan**. Dibuat sebagai prototype yang siap didemokan (data demo + LocalStorage, tanpa backend).

![React](https://img.shields.io/badge/React-18-149eca)
![Vite](https://img.shields.io/badge/Vite-5-646cff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8)

## Fitur

- **Overview** — kartu statistik (gedung, ruangan, fasilitas, laporan), peta kampus, laporan terbaru, ringkasan kondisi & lingkungan.
- **Campus Map 2D** — peta SVG interaktif; klik gedung untuk melihat detail, klik ruangan untuk melihat fasilitas dan kondisi.
- **Buildings** — daftar seluruh gedung + pencarian nama gedung / ruangan / jenis ruangan.
- **Environment** — panel pemantauan simulasi (suhu, kelembapan, kebisingan, cahaya) dengan grafik Recharts dan label **Demo / Simulated Data**.
- **Facility Reports** — form laporan (gedung, ruangan, kategori, deskripsi, nama pelapor opsional), filter status, tandai selesai/proses, hapus laporan, dan penyimpanan **LocalStorage**.
- **Responsive** — sidebar drawer di HP, layout grid di laptop.

## Menjalankan

Butuh **Node.js LTS** (v18+).

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build produksi:

```bash
npm run build
npm run preview
```

## Struktur Project

```text
CampusOS/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   ├── CampusMap.jsx
│   │   ├── BuildingDetails.jsx
│   │   ├── RoomDetails.jsx
│   │   ├── IssueForm.jsx
│   │   └── RecentReports.jsx
│   ├── pages/
│   │   ├── Overview.jsx
│   │   ├── MapPage.jsx
│   │   ├── Buildings.jsx
│   │   ├── Environment.jsx
│   │   └── Reports.jsx
│   ├── data/
│   │   └── campusData.js      # data demo gedung, ruangan, lingkungan
│   ├── utils/
│   │   ├── storage.js         # LocalStorage + format tanggal
│   │   └── categoryMeta.js    # ikon & warna kategori/status
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── PROJECT_BRIEF.md
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Cara Test Demo

1. Buka **Overview** — cek angka statistik dan peta.
2. Klik salah satu gedung di peta → pindah ke **Campus Map** dan detail gedung muncul.
3. Klik salah satu ruangan → detail fasilitas dan kondisi tampil.
4. Buka **Facility Reports** → isi form → kirim → laporan muncul di daftar dan di Overview.
5. **Refresh halaman** → laporan tetap ada (LocalStorage).
6. Coba filter status, tombol **Proses**, **Tandai selesai**, dan **Hapus**.
7. Buka **Environment** → pastikan label **Demo / Simulated Data** terlihat.
8. Perkecil lebar browser / buka di HP → sidebar menjadi drawer, layout tetap rapi.

## Catatan Data

- Semua data gedung & ruangan ada di `src/data/campusData.js`.
- Data lingkungan **simulasi** ada di `environmentSeries` dan `environmentSummary`.
- Laporan disimpan di LocalStorage dengan key `campusos.reports.v1`.
- Tiga laporan awal adalah contoh demo (seed) yang dibuat otomatis saat pertama kali dibuka.

## Batasan (sesuai brief)

Tidak ada backend, login, database online, API AI, IoT sungguhan, atau 3D. Ini prototype untuk presentasi, bukan sistem produksi.
