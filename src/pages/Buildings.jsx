import { useMemo, useState } from "react";
import { Building2, MapPin, Search, X } from "lucide-react";
import BuildingDetails from "../components/BuildingDetails";
import { conditionStyles } from "../data/campusData";

export default function Buildings({
  buildings,
  rooms,
  selectedBuildingId,
  selectedRoomId,
  onSelectBuilding,
  onSelectRoom,
  onCloseRoom,
}) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredBuildings = useMemo(() => {
    if (!q) return buildings;
    return buildings.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.function.toLowerCase().includes(q) ||
        rooms.some(
          (r) =>
            r.buildingId === b.id &&
            (r.name.toLowerCase().includes(q) || r.type.toLowerCase().includes(q))
        )
    );
  }, [buildings, rooms, q]);

  const matchedRooms = useMemo(() => {
    if (!q) return [];
    return rooms.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q)
    );
  }, [rooms, q]);

  const selectedBuilding = buildings.find((b) => b.id === selectedBuildingId) || null;

  function openRoom(room) {
    onSelectBuilding(room.buildingId);
    onSelectRoom(room.id);
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="card p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-navy-900">Gedung & Ruangan</h2>
            <p className="text-xs text-slate-500">
              Jelajahi seluruh gedung dan lihat detail fasilitas tiap ruangan.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari gedung, ruangan, atau jenis…"
              aria-label="Cari gedung atau ruangan"
              className="input-base pl-9 pr-9"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                aria-label="Hapus pencarian"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {q && (
          <div className="mt-4 border-t border-slate-100 pt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Hasil pencarian ruangan ({matchedRooms.length})
            </p>
            {matchedRooms.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Tidak ada ruangan yang cocok dengan “{query}”.
              </p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-2">
                {matchedRooms.map((room) => {
                  const style = conditionStyles[room.condition] || conditionStyles.Normal;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => openRoom(room)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-cyan-300 hover:bg-cyan-50"
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      {room.name}
                      <span className="text-[10px] text-slate-400">Gedung {room.buildingId}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-2.5">
          {filteredBuildings.length === 0 ? (
            <div className="card flex flex-col items-center justify-center gap-2 p-8 text-center">
              <Building2 className="h-8 w-8 text-slate-300" />
              <p className="text-sm font-semibold text-slate-600">Gedung tidak ditemukan</p>
              <p className="text-xs text-slate-400">Coba kata kunci lain.</p>
            </div>
          ) : (
            filteredBuildings.map((building) => {
              const buildingRooms = rooms.filter((r) => r.buildingId === building.id);
              const counts = buildingRooms.reduce(
                (acc, room) => {
                  acc[room.condition] = (acc[room.condition] || 0) + 1;
                  return acc;
                },
                {}
              );
              const active = building.id === selectedBuildingId;

              return (
                <button
                  key={building.id}
                  type="button"
                  onClick={() => onSelectBuilding(building.id)}
                  aria-pressed={active}
                  className={`card card-hover w-full p-4 text-left ${
                    active ? "border-cyan-300 ring-2 ring-cyan-100" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                      style={{ backgroundColor: building.accent }}
                    >
                      {building.id}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-bold text-navy-900">{building.name}</p>
                        {active && (
                          <span className="shrink-0 rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-semibold text-cyan-700 ring-1 ring-cyan-200">
                            Dipilih
                          </span>
                        )}
                      </div>
                      <p className="truncate text-xs text-slate-500">{building.function}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="h-3 w-3 text-slate-400" />
                          {building.floors} lantai
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-slate-400" />
                          {buildingRooms.length} ruangan
                        </span>
                        {Object.entries(counts).map(([condition, count]) => {
                          const style = conditionStyles[condition];
                          if (!style || !count) return null;
                          return (
                            <span key={condition} className="inline-flex items-center gap-1">
                              <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                              {count}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:sticky lg:top-20 lg:h-fit">
          <BuildingDetails
            building={selectedBuilding}
            rooms={rooms}
            selectedRoomId={selectedRoomId}
            onSelectRoom={onSelectRoom}
            onCloseRoom={onCloseRoom}
          />
        </div>
      </div>
    </div>
  );
}
