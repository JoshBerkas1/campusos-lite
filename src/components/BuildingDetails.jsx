import { Building2, CalendarDays, DoorOpen, Layers, MapPin } from "lucide-react";
import { conditionStyles } from "../data/campusData";
import RoomDetails from "./RoomDetails";

export default function BuildingDetails({
  building,
  rooms,
  selectedRoomId,
  onSelectRoom,
  onCloseRoom,
}) {
  if (!building) {
    return (
      <div className="card flex h-full min-h-[320px] flex-col items-center justify-center gap-3 p-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <MapPin className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-700">Belum ada gedung dipilih</p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
            Klik salah satu gedung pada peta untuk melihat informasi dan daftar ruangannya.
          </p>
        </div>
      </div>
    );
  }

  const buildingRooms = rooms.filter((r) => r.buildingId === building.id);
  const selectedRoom = buildingRooms.find((r) => r.id === selectedRoomId) || null;

  const conditionCounts = buildingRooms.reduce(
    (acc, room) => {
      acc[room.condition] = (acc[room.condition] || 0) + 1;
      return acc;
    },
    { Normal: 0, "Perlu Perbaikan": 0, Rusak: 0 }
  );

  return (
    <div className="card overflow-hidden">
      {/* Header gedung */}
      <div className="relative overflow-hidden rounded-t-2xl bg-navy-950 px-5 pb-5 pt-5 text-white">
        <div
          className="pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full opacity-25 blur-2xl"
          style={{ backgroundColor: building.accent }}
        />
        <div className="relative flex items-start gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm"
            style={{ backgroundColor: building.accent }}
          >
            {building.id}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold leading-tight">{building.name}</h3>
            <p className="text-xs text-slate-300">{building.function}</p>
          </div>
          <span className="ml-auto shrink-0 rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-semibold text-cyan-200 ring-1 ring-white/15">
            {buildingRooms.length} ruangan
          </span>
        </div>
        <p className="relative mt-3 text-xs leading-relaxed text-slate-300">{building.description}</p>
      </div>

      <div className="p-5">
        {/* Info singkat */}
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-slate-50 p-2.5 text-center ring-1 ring-slate-200/70">
            <Layers className="mx-auto h-4 w-4 text-slate-400" />
            <p className="mt-1 text-sm font-bold text-navy-900">{building.floors}</p>
            <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">Lantai</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-2.5 text-center ring-1 ring-slate-200/70">
            <DoorOpen className="mx-auto h-4 w-4 text-slate-400" />
            <p className="mt-1 text-sm font-bold text-navy-900">{buildingRooms.length}</p>
            <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">Ruangan</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-2.5 text-center ring-1 ring-slate-200/70">
            <CalendarDays className="mx-auto h-4 w-4 text-slate-400" />
            <p className="mt-1 text-sm font-bold text-navy-900">{building.year}</p>
            <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">Dibangun</p>
          </div>
        </div>

        {/* Ringkasan kondisi */}
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Kondisi Ruangan
            </p>
          </div>
          <div className="mt-2 space-y-1.5">
            {Object.entries(conditionCounts).map(([condition, count]) => {
              const style = conditionStyles[condition];
              const pct = buildingRooms.length ? (count / buildingRooms.length) * 100 : 0;
              return (
                <div key={condition} className="flex items-center gap-2.5">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
                  <span className="w-28 shrink-0 text-[11.5px] text-slate-600">{condition}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${style.dot}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="w-4 text-right text-[11.5px] font-semibold text-slate-600">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daftar ruangan */}
        <div className="mt-4">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Daftar Ruangan
            </p>
            <span className="text-[11px] text-slate-400">Klik untuk detail</span>
          </div>
          <ul className="mt-2 space-y-1.5">
            {buildingRooms.map((room) => {
              const style = conditionStyles[room.condition] || conditionStyles.Normal;
              const active = selectedRoomId === room.id;
              return (
                <li key={room.id}>
                  <button
                    type="button"
                    onClick={() => onSelectRoom?.(active ? null : room.id)}
                    className={`flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition ${
                      active
                        ? "border-cyan-300 bg-cyan-50/70 ring-1 ring-cyan-200"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <span className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-semibold text-slate-700">
                        {room.name}
                      </span>
                      <span className="block truncate text-[11px] text-slate-500">
                        {room.id} • Lantai {room.floor} • {room.type}
                      </span>
                    </span>
                    <span className="shrink-0 text-[10.5px] font-medium text-slate-400">
                      {room.facilities.length} fasilitas
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Detail ruangan terpilih */}
        {selectedRoom && (
          <div className="mt-4">
            <RoomDetails room={selectedRoom} building={building} onClose={onCloseRoom} />
          </div>
        )}

        <div className="mt-4 flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-500 ring-1 ring-slate-200/70">
          <Building2 className="h-3.5 w-3.5 text-slate-400" />
          Informasi gedung dan ruangan bersifat data demo.
        </div>
      </div>
    </div>
  );
}
