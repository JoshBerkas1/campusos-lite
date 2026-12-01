import { Building2, DoorOpen, Layers, Users, X } from "lucide-react";
import { conditionStyles } from "../data/campusData";

export default function RoomDetails({ room, building, onClose }) {
  if (!room) return null;
  const condition = conditionStyles[room.condition] || conditionStyles.Normal;

  return (
    <div className="animate-fade-in rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Detail Ruangan
          </p>
          <h4 className="mt-0.5 truncate text-base font-bold text-navy-900">{room.name}</h4>
          <p className="text-xs text-slate-500">Kode ruangan: {room.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`chip ${condition.badge}`}>{condition.label}</span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-slate-400 transition hover:bg-white hover:text-slate-700"
              aria-label="Tutup detail ruangan"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
          <dt className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-wide text-slate-400">
            <Building2 className="h-3.5 w-3.5" /> Gedung
          </dt>
          <dd className="mt-0.5 truncate text-sm font-semibold text-slate-700">
            {building?.name || "-"}
          </dd>
        </div>
        <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
          <dt className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-wide text-slate-400">
            <Layers className="h-3.5 w-3.5" /> Lantai
          </dt>
          <dd className="mt-0.5 text-sm font-semibold text-slate-700">Lantai {room.floor}</dd>
        </div>
        <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
          <dt className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-wide text-slate-400">
            <DoorOpen className="h-3.5 w-3.5" /> Jenis
          </dt>
          <dd className="mt-0.5 truncate text-sm font-semibold text-slate-700">{room.type}</dd>
        </div>
        <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
          <dt className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-wide text-slate-400">
            <Users className="h-3.5 w-3.5" /> Kapasitas
          </dt>
          <dd className="mt-0.5 text-sm font-semibold text-slate-700">{room.capacity} orang</dd>
        </div>
      </dl>

      <div className="mt-3">
        <p className="text-[10.5px] font-medium uppercase tracking-wide text-slate-400">Fasilitas</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {room.facilities.map((f) => (
            <span
              key={f}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2 py-1 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
