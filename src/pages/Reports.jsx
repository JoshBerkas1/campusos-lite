import { useMemo, useState } from "react";
import { Check, ClipboardList, Filter, Trash2 } from "lucide-react";
import IssueForm from "../components/IssueForm";
import { categoryMeta, statusMeta } from "../utils/categoryMeta";
import { formatDateTime, formatRelativeTime } from "../utils/storage";

const FILTERS = ["Semua", "Terbuka", "Diproses", "Selesai"];

export default function Reports({
  reports,
  buildings,
  rooms,
  onSubmit,
  onUpdateStatus,
  onDelete,
}) {
  const [filter, setFilter] = useState("Semua");

  const filtered = useMemo(() => {
    if (filter === "Semua") return reports;
    return reports.filter((r) => r.status === filter);
  }, [reports, filter]);

  const counts = useMemo(
    () => ({
      Semua: reports.length,
      Terbuka: reports.filter((r) => r.status === "Terbuka").length,
      Diproses: reports.filter((r) => r.status === "Diproses").length,
      Selesai: reports.filter((r) => r.status === "Selesai").length,
    }),
    [reports]
  );

  const buildingName = (id) => buildings.find((b) => b.id === id)?.name || id;
  const roomOf = (id) => rooms.find((r) => r.id === id);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="grid gap-4 sm:gap-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="xl:sticky xl:top-20 xl:h-fit">
          <IssueForm
            buildings={buildings}
            rooms={rooms}
            onSubmit={onSubmit}
            defaultBuildingId=""
          />
        </div>

        <div className="card flex flex-col p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-amber-100">
                <ClipboardList className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-navy-900">Daftar Laporan</h3>
                <p className="text-xs text-slate-500">
                  {reports.length} laporan tersimpan di browser
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[10.5px] font-semibold text-slate-500">
              <Filter className="h-3 w-3" />
              {counts[filter]} ditampilkan
            </span>
          </div>

          {/* Filter */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-navy-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {f}
                  <span
                    className={`rounded-full px-1.5 text-[10px] leading-4 ${
                      active ? "bg-white/20 text-white" : "bg-white text-slate-500"
                    }`}
                  >
                    {counts[f]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* List */}
          {filtered.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 py-14 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ClipboardList className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-slate-600">
                {filter === "Semua" ? "Belum ada laporan" : `Tidak ada laporan "${filter}"`}
              </p>
              <p className="max-w-[240px] text-xs leading-relaxed text-slate-400">
                Gunakan form di samping untuk mengirim laporan kerusakan baru.
              </p>
            </div>
          ) : (
            <ul className="mt-4 flex-1 space-y-2.5">
              {filtered.map((report) => {
                const cat = categoryMeta[report.category] || categoryMeta.Lainnya;
                const Icon = cat.icon;
                const status = statusMeta[report.status] || statusMeta.Terbuka;
                const room = roomOf(report.roomId);

                return (
                  <li
                    key={report.id}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-slate-300"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${cat.tone}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <p className="text-[13px] font-bold text-navy-900">
                            {room?.name || report.roomId}
                          </p>
                          <span className="text-[11px] text-slate-400">
                            {buildingName(report.buildingId)}
                            {room ? ` • Lantai ${room.floor}` : ""}
                          </span>
                          <span className={`chip ml-auto ${status.badge}`}>{status.label}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {report.description}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-slate-400">
                          <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-500">
                            {report.category}
                          </span>
                          <span title={formatDateTime(report.createdAt)}>
                            {formatRelativeTime(report.createdAt)}
                          </span>
                          {report.reporter && <span>oleh {report.reporter}</span>}
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-end gap-1.5 border-t border-slate-100 pt-2.5">
                      {report.status !== "Selesai" && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(report.id, "Selesai")}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200 transition hover:bg-emerald-100"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Tandai selesai
                        </button>
                      )}
                      {report.status === "Terbuka" && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(report.id, "Diproses")}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200 transition hover:bg-amber-100"
                        >
                          Proses
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm("Hapus laporan ini?")) onDelete(report.id);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Hapus
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
