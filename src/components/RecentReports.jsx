import { ArrowRight, ClipboardList } from "lucide-react";
import { categoryMeta, statusMeta } from "../utils/categoryMeta";
import { formatRelativeTime } from "../utils/storage";

export default function RecentReports({
  reports,
  buildings,
  rooms,
  limit = 5,
  onViewAll,
  title = "Laporan Terbaru",
}) {
  const visible = reports.slice(0, limit);
  const buildingName = (id) => buildings.find((b) => b.id === id)?.name || "-";
  const roomName = (id) => rooms.find((r) => r.id === id)?.name || id;

  return (
    <div className="card flex h-full flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-navy-900">{title}</h3>
          <p className="text-xs text-slate-500">{reports.length} laporan tercatat</p>
        </div>
        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-cyan-700 transition hover:bg-cyan-50"
          >
            Lihat semua
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-10 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <ClipboardList className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-slate-600">Belum ada laporan</p>
          <p className="max-w-[220px] text-xs text-slate-400">
            Laporan kerusakan yang dikirim akan muncul di sini.
          </p>
        </div>
      ) : (
        <ul className="mt-3 flex-1 divide-y divide-slate-100">
          {visible.map((report) => {
            const cat = categoryMeta[report.category] || categoryMeta.Lainnya;
            const Icon = cat.icon;
            const status = statusMeta[report.status] || statusMeta.Terbuka;
            return (
              <li key={report.id} className="flex gap-3 py-2.5 first:pt-0 last:pb-0">
                <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${cat.tone}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[13px] font-semibold text-slate-700">
                      {roomName(report.roomId)}
                    </p>
                    <span className="shrink-0 text-[10.5px] text-slate-400">
                      {buildingName(report.buildingId)}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-[11.5px] text-slate-500">
                    {report.description}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 text-[10.5px] font-medium ${status.text}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                      {status.label}
                    </span>
                    <span className="text-[10.5px] text-slate-400">•</span>
                    <span className="text-[10.5px] text-slate-400">
                      {formatRelativeTime(report.createdAt)}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
