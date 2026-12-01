import { MapPin } from "lucide-react";
import CampusMap from "../components/CampusMap";
import BuildingDetails from "../components/BuildingDetails";

export default function MapPage({
  buildings,
  rooms,
  selectedBuildingId,
  selectedRoomId,
  onSelectBuilding,
  onSelectRoom,
  onCloseRoom,
}) {
  const selectedBuilding = buildings.find((b) => b.id === selectedBuildingId) || null;

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 ring-1 ring-cyan-100">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-navy-900">Peta Kampus Interaktif</h2>
            <p className="text-xs leading-relaxed text-slate-500">
              Klik gedung pada peta untuk melihat informasi gedung dan memilih ruangan.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {buildings.map((b) => {
            const active = b.id === selectedBuildingId;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBuilding(b.id)}
                aria-pressed={active}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-navy-900 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {b.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:gap-5 xl:grid-cols-[1.6fr_1fr]">
        <div className="card h-fit p-4 sm:p-5">
          <CampusMap
            buildings={buildings}
            rooms={rooms}
            selectedId={selectedBuildingId}
            onSelect={onSelectBuilding}
          />
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-500">
            <span className="font-semibold text-slate-600">Keterangan:</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm border border-slate-300 bg-white" /> Gedung
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-navy-900" /> Gedung terpilih
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-200" /> Area hijau
            </span>
          </div>
        </div>

        <BuildingDetails
          building={selectedBuilding}
          rooms={rooms}
          selectedRoomId={selectedRoomId}
          onSelectRoom={onSelectRoom}
          onCloseRoom={onCloseRoom}
        />
      </div>
    </div>
  );
}
