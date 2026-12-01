// ============================================================
// CampusOS Lite — Demo data
// Semua data di file ini adalah data demo/simulasi untuk
// keperluan prototipe, bukan data sensor atau sekolah sungguhan.
// ============================================================

// Posisi & ukuran dipakai oleh peta SVG (viewBox 0 0 900 520).
export const buildings = [
  {
    id: "A",
    name: "Gedung A",
    function: "Akademik & Ruang Kelas",
    floors: 3,
    year: 2016,
    x: 70,
    y: 70,
    w: 230,
    h: 150,
    accent: "#2563eb",
    description:
      "Pusat kegiatan belajar mengajar dengan ruang kelas, laboratorium komputer, dan ruang guru.",
  },
  {
    id: "B",
    name: "Gedung B",
    function: "Laboratorium Sains",
    floors: 2,
    year: 2018,
    x: 390,
    y: 60,
    w: 200,
    h: 135,
    accent: "#0d9488",
    description:
      "Laboratorium fisika, kimia, dan biologi dengan peralatan praktikum untuk siswa.",
  },
  {
    id: "C",
    name: "Gedung C",
    function: "Perpustakaan & Literasi",
    floors: 2,
    year: 2014,
    x: 680,
    y: 90,
    w: 150,
    h: 185,
    accent: "#7c3aed",
    description:
      "Perpustakaan sekolah dengan koleksi buku, ruang baca, dan area diskusi kelompok.",
  },
  {
    id: "D",
    name: "Gedung D",
    function: "Olahraga & Serbaguna",
    floors: 1,
    year: 2012,
    x: 100,
    y: 330,
    w: 200,
    h: 130,
    accent: "#ea580c",
    description:
      "Aula serbaguna dan ruang kebugaran untuk kegiatan olahraga, seni, dan acara sekolah.",
  },
  {
    id: "E",
    name: "Gedung E",
    function: "Layanan & Kesejahteraan",
    floors: 2,
    year: 2020,
    x: 430,
    y: 315,
    w: 250,
    h: 145,
    accent: "#0891b2",
    description:
      "Kantin, unit kesehatan sekolah (UKS), dan ruang tata usaha untuk pelayanan siswa.",
  },
];

export const rooms = [
  // Gedung A
  {
    id: "A-101",
    buildingId: "A",
    name: "Ruang 101",
    floor: 1,
    type: "Kelas",
    capacity: 32,
    condition: "Normal",
    facilities: ["AC", "Proyektor", "Papan Tulis", "WiFi"],
  },
  {
    id: "A-203",
    buildingId: "A",
    name: "Ruang 203",
    floor: 2,
    type: "Kelas",
    capacity: 30,
    condition: "Normal",
    facilities: ["AC", "Proyektor", "Papan Tulis", "WiFi"],
  },
  {
    id: "A-305",
    buildingId: "A",
    name: "Lab Komputer 305",
    floor: 3,
    type: "Laboratorium",
    capacity: 28,
    condition: "Perlu Perbaikan",
    facilities: ["AC", "Komputer", "Proyektor", "WiFi"],
  },
  // Gedung B
  {
    id: "B-101",
    buildingId: "B",
    name: "Lab Fisika",
    floor: 1,
    type: "Laboratorium",
    capacity: 24,
    condition: "Normal",
    facilities: ["AC", "Peralatan Lab", "Papan Tulis", "WiFi"],
  },
  {
    id: "B-102",
    buildingId: "B",
    name: "Lab Kimia",
    floor: 1,
    type: "Laboratorium",
    capacity: 24,
    condition: "Perlu Perbaikan",
    facilities: ["Lemari Asam", "Peralatan Lab", "Papan Tulis", "WiFi"],
  },
  {
    id: "B-201",
    buildingId: "B",
    name: "Ruang Guru",
    floor: 2,
    type: "Ruang Guru",
    capacity: 18,
    condition: "Normal",
    facilities: ["AC", "Meja Kerja", "WiFi", "Dispenser"],
  },
  // Gedung C
  {
    id: "C-101",
    buildingId: "C",
    name: "Perpustakaan",
    floor: 1,
    type: "Perpustakaan",
    capacity: 60,
    condition: "Normal",
    facilities: ["AC", "Rak Buku", "WiFi", "Meja Baca"],
  },
  {
    id: "C-201",
    buildingId: "C",
    name: "Ruang Baca Tenang",
    floor: 2,
    type: "Ruang Baca",
    capacity: 20,
    condition: "Normal",
    facilities: ["AC", "Meja Baca", "Lampu Baca", "WiFi"],
  },
  // Gedung D
  {
    id: "D-01",
    buildingId: "D",
    name: "Aula Serbaguna",
    floor: 1,
    type: "Aula",
    capacity: 120,
    condition: "Normal",
    facilities: ["Sound System", "Proyektor", "Kursi Lipat", "AC"],
  },
  {
    id: "D-02",
    buildingId: "D",
    name: "Ruang Fitness",
    floor: 1,
    type: "Olahraga",
    capacity: 20,
    condition: "Rusak",
    facilities: ["Alat Fitness", "Kipas Angin", "Cermin"],
  },
  // Gedung E
  {
    id: "E-01",
    buildingId: "E",
    name: "Kantin Siswa",
    floor: 1,
    type: "Kantin",
    capacity: 80,
    condition: "Normal",
    facilities: ["Meja Kantin", "Kipas Angin", "Wastafel", "WiFi"],
  },
  {
    id: "E-02",
    buildingId: "E",
    name: "UKS",
    floor: 1,
    type: "Kesehatan",
    capacity: 8,
    condition: "Normal",
    facilities: ["Tempat Tidur", "AC", "Kotak Obat", "Wastafel"],
  },
  {
    id: "E-03",
    buildingId: "E",
    name: "Ruang Tata Usaha",
    floor: 2,
    type: "Administrasi",
    capacity: 12,
    condition: "Perlu Perbaikan",
    facilities: ["AC", "Komputer", "Printer", "WiFi"],
  },
];

export const issueCategories = [
  { value: "Listrik", label: "Listrik", hint: "Lampu, stopkontak, kabel" },
  { value: "AC", label: "AC", hint: "Pendingin, remote, ventilasi" },
  { value: "Furnitur", label: "Furnitur", hint: "Meja, kursi, lemari" },
  { value: "Plumbing", label: "Plumbing", hint: "Air, wastafel, pipa" },
  { value: "Lainnya", label: "Lainnya", hint: "Kerusakan lain" },
];

export const conditionStyles = {
  Normal: {
    dot: "bg-emerald-500",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    label: "Normal",
  },
  "Perlu Perbaikan": {
    dot: "bg-amber-500",
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    label: "Perlu Perbaikan",
  },
  Rusak: {
    dot: "bg-rose-500",
    badge: "bg-rose-50 text-rose-700 ring-rose-200",
    label: "Rusak",
  },
};

// Data lingkungan simulasi (24 jam terakhir) — bukan sensor nyata.
export const environmentSeries = [
  { time: "00:00", suhu: 24.2, kelembapan: 74, kebisingan: 32, cahaya: 20 },
  { time: "02:00", suhu: 23.6, kelembapan: 77, kebisingan: 30, cahaya: 15 },
  { time: "04:00", suhu: 23.2, kelembapan: 79, kebisingan: 29, cahaya: 18 },
  { time: "06:00", suhu: 24.8, kelembapan: 73, kebisingan: 38, cahaya: 120 },
  { time: "08:00", suhu: 27.4, kelembapan: 66, kebisingan: 58, cahaya: 430 },
  { time: "10:00", suhu: 29.1, kelembapan: 60, kebisingan: 64, cahaya: 610 },
  { time: "12:00", suhu: 30.4, kelembapan: 57, kebisingan: 61, cahaya: 720 },
  { time: "14:00", suhu: 30.8, kelembapan: 56, kebisingan: 66, cahaya: 690 },
  { time: "16:00", suhu: 29.3, kelembapan: 61, kebisingan: 57, cahaya: 380 },
  { time: "18:00", suhu: 27.1, kelembapan: 67, kebisingan: 45, cahaya: 140 },
  { time: "20:00", suhu: 25.9, kelembapan: 71, kebisingan: 36, cahaya: 60 },
  { time: "22:00", suhu: 24.9, kelembapan: 73, kebisingan: 33, cahaya: 28 },
];

export const environmentSummary = [
  {
    key: "suhu",
    label: "Suhu Rata-rata",
    value: "27.3",
    unit: "°C",
    trend: "Normal",
    tone: "amber",
    icon: "thermometer",
  },
  {
    key: "kelembapan",
    label: "Kelembapan",
    value: "67",
    unit: "%",
    trend: "Ideal",
    tone: "cyan",
    icon: "droplets",
  },
  {
    key: "kebisingan",
    label: "Kebisingan",
    value: "47",
    unit: "dB",
    trend: "Sedang",
    tone: "violet",
    icon: "volume",
  },
  {
    key: "cahaya",
    label: "Intensitas Cahaya",
    value: "287",
    unit: "lux",
    trend: "Cerah",
    tone: "emerald",
    icon: "sun",
  },
];
