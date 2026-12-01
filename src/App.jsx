import { useEffect, useState } from "react";
import { CalendarDays, FlaskConical, Menu } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Overview from "./pages/Overview";
import MapPage from "./pages/MapPage";
import Buildings from "./pages/Buildings";
import Environment from "./pages/Environment";
import Reports from "./pages/Reports";
import { buildings, rooms } from "./data/campusData";
import { createReport, loadReports, saveReports } from "./utils/storage";

const PAGE_META = {
  overview: {
    title: "Overview",
    subtitle: "Ringkasan kondisi kampus hari ini",
  },
  map: {
    title: "Campus Map",
    subtitle: "Peta kampus 2D interaktif",
  },
  buildings: {
    title: "Buildings",
    subtitle: "Jelajahi gedung dan ruangan",
  },
  environment: {
    title: "Environment",
    subtitle: "Pemantauan lingkungan — data simulasi",
  },
  reports: {
    title: "Facility Reports",
    subtitle: "Laporkan dan pantau kerusakan fasilitas",
  },
};

export default function App() {
  const [page, setPage] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [reports, setReports] = useState(() => loadReports());
  const [selectedBuildingId, setSelectedBuildingId] = useState("A");
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  useEffect(() => {
    saveReports(reports);
  }, [reports]);

  function navigate(nextPage) {
    setPage(nextPage);
    setMobileOpen(false);
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      window.scrollTo(0, 0);
    }
  }

  function selectBuilding(id) {
    setSelectedBuildingId(id);
    setSelectedRoomId(null);
  }

  function selectBuildingFromOverview(id) {
    selectBuilding(id);
    navigate("map");
  }

  function selectRoom(id) {
    setSelectedRoomId(id || null);
  }

  function submitReport(data) {
    const report = createReport(data);
    setReports((prev) => [report, ...prev]);
    return report;
  }

  function updateStatus(id, status) {
    setReports((prev) =>
      prev.map((report) => (report.id === id ? { ...report, status } : report))
    );
  }

  function deleteReport(id) {
    setReports((prev) => prev.filter((report) => report.id !== id));
  }

  const meta = PAGE_META[page] || PAGE_META.overview;
  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar
        activePage={page}
        onNavigate={navigate}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-slate-100/85 backdrop-blur">
          <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:bg-slate-50 lg:hidden"
              aria-label="Buka menu navigasi"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold tracking-tight text-navy-900">
                {meta.title}
              </h1>
              <p className="hidden truncate text-xs text-slate-500 sm:block">{meta.subtitle}</p>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200 md:inline-flex">
                <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                {today}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200">
                <FlaskConical className="h-3.5 w-3.5" />
                Data Demo
              </span>
            </div>
          </div>
        </header>

        {/* Konten */}
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <div key={page} className="animate-fade-up">
            {page === "overview" && (
              <Overview
                buildings={buildings}
                rooms={rooms}
                reports={reports}
                selectedBuildingId={selectedBuildingId}
                onSelectBuilding={selectBuildingFromOverview}
                onNavigate={navigate}
              />
            )}

            {page === "map" && (
              <MapPage
                buildings={buildings}
                rooms={rooms}
                selectedBuildingId={selectedBuildingId}
                selectedRoomId={selectedRoomId}
                onSelectBuilding={selectBuilding}
                onSelectRoom={selectRoom}
                onCloseRoom={() => setSelectedRoomId(null)}
              />
            )}

            {page === "buildings" && (
              <Buildings
                buildings={buildings}
                rooms={rooms}
                selectedBuildingId={selectedBuildingId}
                selectedRoomId={selectedRoomId}
                onSelectBuilding={selectBuilding}
                onSelectRoom={selectRoom}
                onCloseRoom={() => setSelectedRoomId(null)}
              />
            )}

            {page === "environment" && <Environment buildings={buildings} />}

            {page === "reports" && (
              <Reports
                reports={reports}
                buildings={buildings}
                rooms={rooms}
                onSubmit={submitReport}
                onUpdateStatus={updateStatus}
                onDelete={deleteReport}
              />
            )}
          </div>
        </main>

        <footer className="border-t border-slate-200/80 px-4 py-5 text-center">
          <p className="text-[11px] text-slate-400">
            CampusOS Lite — Prototype dashboard sekolah. Data lingkungan adalah simulasi, laporan
            tersimpan di LocalStorage browser.
          </p>
        </footer>
      </div>
    </div>
  );
}
