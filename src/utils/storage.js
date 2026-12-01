// ============================================================
// LocalStorage helpers untuk laporan fasilitas.
// Semua data tersimpan di browser pengguna (tidak ada backend).
// ============================================================

const REPORTS_KEY = "campusos.reports.v1";
const SEED_KEY = "campusos.seed.v1";

function seedReports() {
  const now = Date.now();
  return [
    {
      id: "seed-1",
      buildingId: "A",
      roomId: "A-305",
      category: "AC",
      description:
        "AC di Lab Komputer 305 tidak dingin sejak kemarin dan mengeluarkan suara berisik.",
      reporter: "Rina (Siswa)",
      status: "Terbuka",
      createdAt: new Date(now - 1000 * 60 * 42).toISOString(),
    },
    {
      id: "seed-2",
      buildingId: "B",
      roomId: "B-102",
      category: "Plumbing",
      description:
        "Wastafel di Lab Kimia tersumbat sehingga air tidak mengalir dengan lancar.",
      reporter: "Pak Andi (Guru)",
      status: "Diproses",
      createdAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      id: "seed-3",
      buildingId: "D",
      roomId: "D-02",
      category: "Furnitur",
      description:
        "Dua unit treadmill di Ruang Fitness rusak dan tidak bisa digunakan.",
      reporter: "",
      status: "Selesai",
      createdAt: new Date(now - 1000 * 60 * 60 * 26).toISOString(),
    },
  ];
}

export function loadReports() {
  try {
    const raw = localStorage.getItem(REPORTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // localStorage tidak tersedia / data rusak — lanjut ke data awal
  }

  const seeded = seedReports();
  try {
    if (!localStorage.getItem(SEED_KEY)) {
      localStorage.setItem(SEED_KEY, "1");
      localStorage.setItem(REPORTS_KEY, JSON.stringify(seeded));
    }
  } catch {
    // abaikan, aplikasi tetap berjalan dengan data di memori
  }
  return seeded;
}

export function saveReports(reports) {
  try {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
  } catch {
    // storage penuh / diblokir — aplikasi tetap jalan di memori
  }
}

export function createReport({ buildingId, roomId, category, description, reporter }) {
  return {
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `rep-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    buildingId,
    roomId,
    category,
    description: description.trim(),
    reporter: (reporter || "").trim(),
    status: "Terbuka",
    createdAt: new Date().toISOString(),
  };
}

export function formatRelativeTime(iso) {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "-";
  const diff = Math.max(0, Date.now() - then);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "Baru saja";
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} hari lalu`;
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
