import { useMemo } from "react";
import {
  ArrowRight,
  Boxes,
  Building2,
  ClipboardList,
  DoorOpen,
  Droplets,
  Leaf,
  MapPin,
  Sun,
  Thermometer,
  Volume2,
} from "lucide-react";
import StatCard from "../components/StatCard";
import CampusMap from "../components/CampusMap";
import RecentReports from "../components/RecentReports";
import { conditionStyles, environmentSummary } from "../data/campusData";

const ENV_ICONS = {
  thermometer: Thermometer,
  droplets: Droplets,
  volume: Volume2,
  sun: Sun,
};

export default function Overview({
  buildings,
  rooms,
  reports,
  selectedBuildingId,
  onSelectBuilding,
  onNavigate,
}) {
  const stats = useMemo(() => {
    const facilities = new Set(rooms.flatMap((r) => r.facilities));
    const openReports = reports.filter((r) => r.status === "Terbuka").length;
    const roomTypes = new Set(rooms.map((r) => r.type)).size;
    return {
      buildings: buildings.length,
      rooms: rooms.length,
      facilities: facilities.size,
      reports: reports.length,
      openReports,
      roomTypes,
    };
  }, [buildings, rooms, reports]);

  const conditionCounts = useMemo(
    () =>
      rooms.reduce(
        (acc, room) => {
          acc[room.condition] = (acc[room.condition] || 0) + 1;
          return acc;
        },
        { Normal: 0, "Perlu Perbaikan": 0, Rusak: 0 }
      ),
    [rooms]
  );

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-navy-950 px-6 py-7 text-white shadow-panel sm:px-8 sm:py-8">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:36px_36px]" />

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-200 ring-1 ring-white/15">
            <Leaf className="h-3.5 w-3.5" />
            Smart Campus Overview
          </span>
          <h2 className="mt-3 max-w-2xl text-2xl font-bold leading-tight tracking-tight sm:text-[28px]">
            Selamat datang di CampusOS Lite
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            Pantau gedung, ruangan, fasilitas, dan laporan kerusakan sekolah dalam satu dashboard
            yang sederhana. Peta kampus interaktif menjadi pusat visual halaman ini.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("map")}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-navy-950 transition hover:bg-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
            >
              <MapPin className="h-4 w-4" />
              Buka Peta Kampus
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("reports")}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              <ClipboardList className="h-4 w-4" />
              Laporkan Kerusakan
            </button>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {stats.buildings} gedung terpantau
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              {stats.rooms} ruangan terdata
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              {stats.openReports} laporan terbuka
            </span>
          </div>
        </div>
      </section>

      {/* Statistik */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard
          icon={Building2}
          label="Jumlah Gedung"
          value={stats.buildings}
          hint="Gedung aktif di kampus"
          tone="blue"
          onClick={() => onNavigate("buildings")}
        />
        <StatCard
          icon={DoorOpen}
          label="Jumlah Ruangan"
          value={stats.rooms}
          hint={`${stats.roomTypes} jenis ruangan`}
          tone="cyan"
          onClick={() => onNavigate("buildings")}
        />
        <StatCard
          icon={Boxes}
          label="Jumlah Fasilitas"
          value={stats.facilities}
          hint="Fasilitas terdata"
          tone="violet"
          onClick={() => onNavigate("buildings")}
        />
        <StatCard
          icon={ClipboardList}
          label="Laporan Masalah"
          value={stats.reports}
          hint={`${stats.openReports} masih terbuka`}
          tone={stats.openReports > 0 ? "amber" : "emerald"}
          onClick={() => onNavigate("reports")}
        />
      </section>

      {/* Peta + laporan */}
      <section className="grid gap-4 sm:gap-5 xl:grid-cols-3">
        <div className="card p-4 sm:p-5 xl:col-span-2">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Peta Kampus</h3>
              <p className="text-xs text-slate-500">Pilih gedung untuk melihat detail ruangan</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("map")}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-50"
            >
              Perbesar
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <CampusMap
            buildings={buildings}
            rooms={rooms}
            selectedId={selectedBuildingId}
            onSelect={onSelectBuilding}
          />
        </div>

        <RecentReports
          reports={reports}
          buildings={buildings}
          rooms={rooms}
          onViewAll={() => onNavigate("reports")}
        />
      </section>

      {/* Kondisi + lingkungan */}
      <section className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Kondisi Fasilitas</h3>
              <p className="text-xs text-slate-500">Ringkasan kondisi seluruh ruangan</p>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
              {rooms.length} ruangan
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {Object.entries(conditionCounts).map(([condition, count]) => {
              const style = conditionStyles[condition];
              const pct = rooms.length ? Math.round((count / rooms.length) * 100) : 0;
              return (
                <div key={condition}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
                      <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                      {condition}
                    </span>
                    <span className="font-semibold text-slate-500">
                      {count} ruangan • {pct}%
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${style.dot}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-[11px] leading-relaxed text-slate-500 ring-1 ring-slate-200/70">
            <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
            Ruangan berstatus “Perlu Perbaikan” atau “Rusak” dapat dilaporkan melalui halaman
            Facility Reports.
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Ringkasan Lingkungan</h3>
              <p className="text-xs text-slate-500">Pemantauan area kampus</p>
            </div>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10.5px] font-semibold text-amber-700 ring-1 ring-amber-200">
              Demo / Simulated
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {environmentSummary.map((item) => {
              const Icon = ENV_ICONS[item.icon] || Thermometer;
              return (
                <div
                  key={item.key}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3"
                >
                  <div className="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-slate-400">
                    <Icon className="h-3.5 w-3.5" />
                    <span className="truncate">{item.label}</span>
                  </div>
                  <p className="mt-1 text-lg font-bold text-navy-900">
                    {item.value}
                    <span className="ml-0.5 text-xs font-semibold text-slate-400">{item.unit}</span>
                  </p>
                  <p className="text-[10.5px] font-medium text-slate-400">{item.trend}</p>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate("environment")}
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-navy-900"
          >
            Lihat Environment Monitor
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
