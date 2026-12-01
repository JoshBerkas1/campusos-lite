# CampusOS Lite --- Master Project & AI Collaboration Brief

**Versi:** Emergency Edition\
**Deadline:** 24 jam / harus siap dipresentasikan besok\
**Tim:** 2 siswa yang memahami coding + AI assistants\
**Tujuan:** Membuat prototype website yang terlihat profesional,
berjalan, dan bisa didemonstrasikan. Bukan membangun Digital Twin penuh.

------------------------------------------------------------------------

## 1. Ringkasan Project

CampusOS Lite adalah dashboard sekolah interaktif yang memberi gambaran
digital tentang gedung, ruangan, fasilitas, dan laporan kerusakan.

Bayangkan peta sekolah yang bisa diklik. Pengguna memilih gedung atau
ruangan, melihat informasi fasilitas, lalu melaporkan masalah seperti AC
rusak atau lampu mati.

### Tujuan

-   Menampilkan sekolah melalui peta kampus digital sederhana.
-   Memudahkan pengguna menemukan informasi gedung dan ruangan.
-   Menyediakan laporan kerusakan fasilitas.
-   Menampilkan statistik dan data lingkungan demo.
-   Menunjukkan bagaimana teknologi dapat membantu pengelolaan fasilitas
    sekolah.

### Batasan penting

Deadline sangat dekat. Buat prototype kecil yang selesai, bukan sistem
besar yang setengah jadi.

**Prioritas:** 1. Aplikasi bisa berjalan. 2. Peta kampus interaktif. 3.
Detail gedung dan ruangan. 4. Form laporan yang berfungsi. 5. Data
tersimpan setelah refresh. 6. UI rapi dan responsif.

------------------------------------------------------------------------

## 2. Fitur MVP (Minimum Viable Product)

### A. Dashboard

Tampilkan: - Jumlah gedung - Jumlah ruangan - Jumlah fasilitas - Jumlah
laporan masalah - Peta kampus - Laporan terbaru - Ringkasan lingkungan

### B. Peta Kampus 2D

-   Tampilkan beberapa gedung sekolah.
-   Setiap gedung bisa diklik.
-   Gedung terpilih terlihat berbeda.
-   Klik gedung menampilkan informasi.
-   Gunakan peta sederhana; tidak perlu akurat 100%.

**Jangan buat 3D untuk versi deadline ini.**

### C. Room Explorer

Untuk setiap ruangan, tampilkan: - Nama/nomor ruangan - Gedung dan
lantai - Jenis ruangan - Fasilitas - Kondisi ruangan

Contoh data: - Ruang 305 - Gedung A, Lantai 3 - Kelas - AC, proyektor,
papan tulis - Kondisi: Normal

### D. Facility Issue Reporting

Form laporan berisi: - Gedung - Ruangan - Kategori masalah - Deskripsi -
Nama pelapor (opsional)

Kategori: - Listrik - AC - Furnitur - Plumbing - Lainnya

Setelah submit: - Tampilkan pesan berhasil. - Tambahkan laporan ke
daftar terbaru. - Perbarui jumlah laporan. - Simpan laporan di
LocalStorage.

### E. Environment Monitor

Tampilkan contoh: - Suhu - Kelembapan - Intensitas cahaya atau
kebisingan

Gunakan data simulasi dan beri label **Demo / Simulated Data**. Jangan
mengaku data berasal dari sensor sungguhan jika tidak ada sensor.

### F. Navigasi

Menu: - Overview - Campus Map - Buildings - Environment - Facility
Reports

Semua menu dan tombol utama harus bekerja. Hindari tombol hiasan yang
tidak melakukan apa-apa.

------------------------------------------------------------------------

## 3. Design Direction

Buat tampilan dashboard modern, premium, bersih, dan
profesional---seperti aplikasi SaaS atau smart building management.

### Rekomendasi visual

-   Warna utama: navy / biru tua
-   Warna pendukung: slate / abu-abu
-   Background: off-white atau abu-abu muda
-   Accent: cyan atau biru
-   Status: hijau, kuning, merah

### Prinsip UI

-   Peta kampus menjadi pusat visual homepage.
-   Gunakan typography yang jelas.
-   Beri ruang antar elemen.
-   Gunakan shadow dan border halus.
-   Animasi ringan saja.
-   Pastikan responsive di laptop dan HP.

Hindari: - Template website sekolah biasa. - Terlalu banyak gradient. -
Dashboard terlalu penuh. - Animasi berlebihan. - Komponen yang tidak
berfungsi.

------------------------------------------------------------------------

## 4. Teknologi (Sederhanakan)

Gunakan: - **VS Code:** editor utama untuk membuka dan melihat kode. -
**Node.js LTS:** menjalankan tool pengembangan website. - **Git:**
membuat checkpoint dan mengembalikan kode ke versi aman. - **React +
Vite:** membuat aplikasi web. - **Tailwind CSS:** mengatur tampilan
dengan cepat, jika sudah berhasil dipasang. - **Lucide React:** ikon. -
**Recharts:** grafik jika diperlukan. - **LocalStorage:** menyimpan
laporan di browser.

Jangan tambahkan backend, login, database online, API AI, atau IoT
sungguhan kecuali semuanya sudah siap dan tidak mengancam deadline.

### Arti istilah sederhana

-   React: alat untuk menyusun bagian-bagian website.
-   Vite: alat untuk menjalankan website saat development.
-   JavaScript: bahasa yang membuat website bisa melakukan aksi.
-   LocalStorage: penyimpanan kecil di browser.
-   Database: tempat menyimpan informasi dalam jumlah lebih besar.

------------------------------------------------------------------------

## 5. Struktur Project yang Disarankan

Struktur sederhana; agent boleh menyesuaikan dengan starter project yang
sudah ada.

``` text
CampusOS/
├── public/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   ├── CampusMap.jsx
│   │   ├── BuildingDetails.jsx
│   │   ├── RoomDetails.jsx
│   │   ├── IssueForm.jsx
│   │   └── RecentReports.jsx
│   ├── data/
│   │   └── campusData.js
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

Jangan habiskan waktu memaksa struktur ini jika project yang dibuat
agent sudah berjalan dengan struktur lain yang masuk akal.

------------------------------------------------------------------------

## 6. Pembagian Tugas Tim

### Pemilik project / Product & Frontend Lead

-   Menentukan fitur yang masuk MVP.
-   Menjaga desain dan konsistensi tampilan.
-   Mengintegrasikan komponen.
-   Menjalankan website.
-   Memeriksa hasil kerja AI.
-   Menyiapkan presentasi.

### Anggota tim / Feature Developer

-   Membuat peta kampus dan data gedung.
-   Membuat detail ruangan.
-   Membuat form laporan.
-   Menguji fitur.
-   Melaporkan file yang diubah agar integrasi mudah.

### Aturan kerja

-   Sepakati satu folder project utama.
-   Jangan membuat project terpisah tanpa alasan.
-   Jangan biarkan dua agent mengedit file yang sama bersamaan.
-   Jika bekerja paralel, bagi berdasarkan file/komponen.
-   Gunakan Git untuk checkpoint sebelum perubahan besar.

------------------------------------------------------------------------

## 7. Peran Setiap AI

AI adalah anggota tim yang membantu, bukan pengganti pengecekan manusia.
Kemampuan dan akses fitur dapat berbeda sesuai versi dan akun.

### ChatGPT --- Project Manager / Tutor / Debugging Partner

Gunakan untuk: - Menyusun spesifikasi. - Memecah tugas menjadi langkah
kecil. - Menjelaskan istilah coding dengan bahasa sederhana. - Membantu
membaca error. - Membuat prompt tugas spesifik untuk coding agent. -
Menyiapkan presentasi dan dokumentasi.

Jangan gunakan untuk meminta seluruh project ditulis ulang setiap kali
ada bug.

### Antigravity --- Main Coding Agent

Jadikan agent utama jika sudah terpasang dan berjalan.

Gunakan untuk: - Membaca workspace. - Membuat atau mengubah file. -
Menyiapkan React/Vite. - Membuat komponen. - Menjalankan command. -
Memperbaiki error. - Menguji alur utama melalui browser jika tersedia.

**Antigravity adalah pelaksana utama.** Agent lain sebaiknya tidak
mengubah file yang sama pada waktu bersamaan.

### Claude --- Reviewer / Architect

Gunakan untuk: - Memeriksa struktur kode. - Meninjau desain dan UX. -
Menemukan bug atau bagian yang terlalu rumit. - Memberi saran perbaikan
yang spesifik.

Minta Claude memberikan review dan daftar perubahan; jangan otomatis
meminta rewrite seluruh project.

### Gemini --- Visual & Ide Assistant

Gunakan untuk: - Memberi feedback pada screenshot. - Membantu mencari
ide layout. - Membandingkan alternatif visual. - Meninjau apakah UI
mudah dipahami.

### OpenCode --- Backup Coding Agent

Gunakan jika: - Antigravity mengalami masalah. - Ada bug terisolasi. -
Perlu mengerjakan komponen yang jelas batasnya. - Perlu review atau
perubahan kecil di codebase.

Jangan jalankan dua agent yang mengedit file yang sama secara bersamaan.

### DeepSeek --- Alternative Reasoning / Debugging

Gunakan untuk: - Mencari kemungkinan penyebab error. - Meminta
penjelasan kode. - Membandingkan pendekatan solusi.

### DeepSeek Harness --- Tunda

Untuk deadline 24 jam, jangan jadikan alat wajib. Setup dan eksplorasi
tool baru dapat menghabiskan waktu. Gunakan setelah prototype selesai
jika ingin bereksperimen.

### Cursor --- Opsional

Cursor adalah alternatif editor berbantuan AI. Tidak perlu menginstal
Cursor jika VS Code + Antigravity sudah memenuhi kebutuhan.

------------------------------------------------------------------------

## 8. Cara Membuat Semua AI "Tahu" Mereka Bekerja Sama

AI tidak otomatis mengetahui percakapan atau perubahan yang dilakukan AI
lain. Karena itu, gunakan dokumen ini sebagai **shared project brief**.

### Aturan kolaborasi

1.  Simpan file ini di root project dengan nama `PROJECT_BRIEF.md`.
2.  Setiap AI yang mulai bekerja harus membaca file tersebut.
3.  Beri setiap AI satu tugas yang jelas.
4.  Minta agent melaporkan file yang diubah.
5.  Minta agent tidak menghapus atau menulis ulang pekerjaan agent lain
    tanpa alasan.
6.  Setelah tugas selesai, update status di bagian Project Status.
7.  Berikan ringkasan hasil agent sebelumnya kepada agent berikutnya.

### Format handoff antar-AI

Setelah satu AI selesai, minta ia menulis:

``` text
TASK COMPLETED:
Apa yang sudah dikerjakan?

FILES CHANGED:
File apa saja yang dibuat atau diubah?

HOW TO TEST:
Bagaimana cara mengecek hasilnya?

KNOWN ISSUES:
Bug atau masalah yang belum selesai?

NEXT SUGGESTED TASK:
Apa tugas berikutnya?

IMPORTANT:
Apakah ada perubahan dependency, command, atau struktur project?
```

Salin laporan ini ke AI berikutnya jika mereka tidak bisa melihat
workspace atau chat sebelumnya.

------------------------------------------------------------------------

## 9. Project Status Board

Update bagian ini setiap kali ada kemajuan.

``` text
[ ] Setup React + Vite
[ ] Dashboard homepage
[ ] Interactive campus map
[ ] Building selection
[ ] Room information
[ ] Facility issue form
[ ] LocalStorage persistence
[ ] Environment demo panel
[ ] Responsive layout
[ ] Test all main buttons
[ ] Fix major errors
[ ] Prepare presentation
```

### Status terkini

-   Project: CampusOS Lite
-   Deadline: Besok
-   Team: 2 students + AI tools
-   Scope: 2D campus map and functional dashboard
-   Main coding agent: Antigravity (if available)
-   Editor: VS Code
-   Backend: None for MVP
-   Data: Local demo data + LocalStorage

------------------------------------------------------------------------

## 10. Timeline 24 Jam

Estimasi kasar; sesuaikan dengan waktu yang benar-benar tersedia.

### Tahap 1 --- Setup (0--1 jam)

-   Install VS Code, Node.js LTS, Git, dan Antigravity.
-   Buat folder project.
-   Buka folder di coding agent.
-   Jalankan starter project.

### Tahap 2 --- Dashboard (1--4 jam)

-   Sidebar.
-   Header.
-   Statistik.
-   Homepage.

### Tahap 3 --- Campus Map (4--7 jam)

-   Peta 2D.
-   Gedung bisa diklik.
-   Detail gedung dan ruangan.

### Tahap 4 --- Facility Reporting (7--10 jam)

-   Form laporan.
-   Daftar laporan.
-   Simpan data dengan LocalStorage.

### Tahap 5 --- Integrasi (10--13 jam)

-   Gabungkan komponen.
-   Perbaiki navigasi.
-   Pastikan statistik berubah sesuai data.

### Tahap 6 --- Visual Polish (13--16 jam)

-   Spacing.
-   Typography.
-   Responsive.
-   Animasi ringan.

### Tahap 7 --- Testing (16--19 jam)

-   Klik semua menu.
-   Submit form.
-   Refresh halaman.
-   Periksa error.

### Tahap 8 --- Buffer (19--24 jam)

-   Perbaiki bug.
-   Deploy jika memungkinkan.
-   Screenshot.
-   Siapkan presentasi.

Jangan mengorbankan seluruh waktu istirahat. Prototype yang stabil dan
presentasi yang jelas lebih baik daripada menambahkan fitur sampai menit
terakhir.

------------------------------------------------------------------------

## 11. Prompt Utama untuk Antigravity

Copy prompt berikut setelah membuka folder project:

``` text
You are the main coding agent for CampusOS Lite.

Read PROJECT_BRIEF.md before making changes.

We have a strict deadline of 24 hours and a team of two student developers. The goal is a polished, functional prototype—not a full digital twin.

First inspect the existing workspace and identify the framework, dependencies, and current files.

Implement the application directly in the workspace.

Priorities:
1. Modern dashboard homepage.
2. Interactive 2D campus map.
3. Clickable buildings and room details.
4. Functional facility issue reporting.
5. LocalStorage persistence.
6. Simulated environmental dashboard clearly labeled as demo data.
7. Responsive layout.

Use React + Vite and the simplest reliable setup. Use existing dependencies where possible.

Do not build complex 3D, authentication, backend, real IoT, or AI APIs.

Do not stop at a plan or code snippets. Create the files, run the app, and test the main user flows.

Do not overwrite unrelated work. Before major changes, explain briefly what files will be affected.

When finished, provide a handoff report:
- What was implemented
- Files changed
- How to run
- How to test
- Known issues
- Recommended next task

Keep the scope small and prioritize a working product.
```

------------------------------------------------------------------------

## 12. Prompt untuk AI Reviewer (Claude / Gemini / ChatGPT)

``` text
You are reviewing CampusOS Lite, a student project with a deadline of tomorrow.

Read PROJECT_BRIEF.md and review the current implementation or screenshots.

Do not rewrite the entire project.

Focus on:
1. Major functional bugs
2. UI/UX problems that are obvious during a demo
3. Missing acceptance criteria
4. Unnecessary complexity
5. The highest-impact fixes that can be completed quickly

Return a short prioritized list:
- Critical: must fix before presentation
- Important: fix if time remains
- Optional: leave for future development

Explain technical issues in beginner-friendly language.
```

------------------------------------------------------------------------

## 13. Prompt untuk Bug Fixing

``` text
I am a beginner developer working on CampusOS Lite.

Here is the error or unexpected behavior:
[PASTE ERROR OR DESCRIBE PROBLEM]

Expected behavior:
[WHAT SHOULD HAPPEN]

Actual behavior:
[WHAT HAPPENS INSTEAD]

Please:
1. Explain the likely cause in simple language.
2. Identify the exact file and code area to change.
3. Suggest the smallest safe fix.
4. Do not rewrite unrelated components.
5. Explain how I can verify the fix.
```

------------------------------------------------------------------------

## 14. Acceptance Criteria --- Kapan Project Selesai?

CampusOS Lite dianggap siap demo jika:

-   Website bisa dibuka.
-   Homepage terlihat rapi.
-   Gedung pada peta bisa diklik.
-   Detail gedung atau ruangan muncul.
-   Form laporan bisa disubmit.
-   Laporan muncul di dashboard.
-   Data laporan tetap ada setelah refresh.
-   Navigasi berfungsi.
-   Tampilan cukup baik di laptop dan HP.
-   Tidak ada error besar.
-   Data simulasi diberi label dengan jelas.

------------------------------------------------------------------------

## 15. Prinsip Terakhir

-   Jangan mengejar semua fitur.
-   Jangan menginstal terlalu banyak tool.
-   Jangan meminta AI menulis ulang project tanpa alasan.
-   Jangan menganggap kode AI pasti benar.
-   Selalu jalankan dan tes hasilnya.
-   Gunakan Git untuk checkpoint.
-   Minta AI menjelaskan istilah yang belum dipahami.
-   Fokus pada demo yang berfungsi.

**CampusOS Lite bukan tentang seberapa banyak kode yang dibuat AI.
Project ini tentang bagaimana tim menggunakan AI dengan terarah untuk
menyelesaikan masalah nyata.**

A smaller working product is better than a large unfinished system.

------------------------------------------------------------------------

## 16. Status Implementasi (diperbarui)

Prototype sudah berjalan dan lolos uji alur utama:

``` text
[x] Setup React + Vite + Tailwind CSS
[x] Dashboard homepage (Overview)
[x] Interactive campus map (SVG 2D)
[x] Building selection + highlight
[x] Room information (fasilitas, kondisi, kapasitas)
[x] Facility issue form (validasi + pesan sukses)
[x] LocalStorage persistence (laporan tetap ada setelah refresh)
[x] Environment demo panel (label Demo / Simulated Data)
[x] Responsive layout (laptop & HP)
[x] Semua menu & tombol utama berfungsi
[x] Build produksi tanpa error
[ ] Prepare presentation (langkah manusia)
```

Detail teknis, cara menjalankan, dan hasil pengujian ada di `README.md`
dan `HANDOFF.md`.

