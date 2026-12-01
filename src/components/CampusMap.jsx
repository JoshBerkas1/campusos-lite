import { useState } from "react";
import { Compass, MousePointerClick } from "lucide-react";

export default function CampusMap({ buildings, rooms, selectedId, onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-[#eaf5ec]">
      <svg
        viewBox="0 0 900 520"
        className="block h-auto w-full"
        role="img"
        aria-label="Peta kampus 2D interaktif. Klik salah satu gedung untuk melihat detail."
      >
        <defs>
          <filter id="buildingShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#0f1b33" floodOpacity="0.13" />
          </filter>
          <pattern id="grassPattern" width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="1.3" fill="#c7e5cd" />
            <circle cx="19" cy="19" r="1.3" fill="#c7e5cd" />
          </pattern>
        </defs>

        {/* Latar hijau */}
        <rect width="900" height="520" fill="#eaf5ec" />
        <rect width="900" height="520" fill="url(#grassPattern)" />

        {/* Jalan kampus */}
        <path d="M0 295 H900" stroke="#e4e9f0" strokeWidth="42" />
        <path d="M0 295 H900" stroke="#f8fafc" strokeWidth="2" strokeDasharray="10 12" />
        <path d="M345 0 V520" stroke="#e4e9f0" strokeWidth="34" />
        <path d="M345 0 V520" stroke="#f8fafc" strokeWidth="2" strokeDasharray="10 12" />

        {/* Taman & area terbuka */}
        <rect x="700" y="392" width="160" height="92" rx="16" fill="#d9eede" stroke="#c4e2cb" />
        <text
          x="780"
          y="432"
          textAnchor="middle"
          fontSize="12"
          fontWeight="600"
          fill="#4d7c5a"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Taman Kampus
        </text>
        <text
          x="780"
          y="451"
          textAnchor="middle"
          fontSize="10.5"
          fill="#6b9478"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Area terbuka hijau
        </text>

        {/* Pohon dekoratif */}
        {[
          [40, 470],
          [72, 486],
          [330, 460],
          [700, 340],
          [748, 318],
          [862, 330],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy + 5} r="9" fill="#bfdcae" />
            <circle cx={cx} cy={cy} r="9" fill="#a8cf94" />
          </g>
        ))}

        {/* Gerbang masuk */}
        <g>
          <text
            x="215"
            y="481"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="#94a3b8"
            fontFamily="Inter, system-ui, sans-serif"
          >
            Gerbang Utama
          </text>
          <rect x="150" y="489" width="130" height="16" rx="8" fill="#dbe3ec" />
        </g>

        {/* Gedung */}
        {buildings.map((b) => {
          const isSelected = selectedId === b.id;
          const isHovered = hovered === b.id;
          const roomCount = rooms.filter((r) => r.buildingId === b.id).length;

          return (
            <g
              key={b.id}
              className="map-building"
              role="button"
              tabIndex={0}
              aria-label={`${b.name} — ${b.function}. ${roomCount} ruangan.`}
              aria-pressed={isSelected}
              onClick={() => onSelect?.(b.id)}
              onMouseEnter={() => setHovered(b.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(b.id)}
              onBlur={() => setHovered(null)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect?.(b.id);
                }
              }}
            >
              <rect
                className="building-focus"
                x={b.x - 7}
                y={b.y - 7}
                width={b.w + 14}
                height={b.h + 14}
                rx={20}
                fill="none"
                stroke="#06b6d4"
                strokeWidth="3"
                strokeDasharray="8 6"
                opacity={isHovered && !isSelected ? 0.9 : 0}
                style={{ transition: "opacity 180ms ease" }}
              />
              <rect
                className="building-body"
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx={14}
                fill={isSelected ? "#0f1b33" : isHovered ? "#f2f9ff" : "#ffffff"}
                stroke={isSelected ? "#0f1b33" : isHovered ? "#38bdf8" : "#dbe4ee"}
                strokeWidth={isSelected ? 2.5 : 1.5}
                filter="url(#buildingShadow)"
              />

              {/* Chip huruf gedung */}
              <circle cx={b.x + 26} cy={b.y + 26} r="14" fill={b.accent} opacity={isSelected ? 0.95 : 1} />
              <text
                x={b.x + 26}
                y={b.y + 31}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill="#ffffff"
                fontFamily="Inter, system-ui, sans-serif"
              >
                {b.id}
              </text>

              <text
                x={b.x + b.w / 2}
                y={b.y + b.h / 2 + 2}
                textAnchor="middle"
                fontSize="21"
                fontWeight="700"
                fill={isSelected ? "#ffffff" : "#0f1b33"}
                fontFamily="Inter, system-ui, sans-serif"
              >
                {b.name}
              </text>
              <text
                x={b.x + b.w / 2}
                y={b.y + b.h / 2 + 24}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="500"
                fill={isSelected ? "#a5f3fc" : "#64748b"}
                fontFamily="Inter, system-ui, sans-serif"
              >
                {b.floors} lantai • {roomCount} ruangan
              </text>
            </g>
          );
        })}
      </svg>

      {/* Petunjuk */}
      <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm ring-1 ring-slate-200 backdrop-blur">
        <MousePointerClick className="h-3.5 w-3.5 text-cyan-600" />
        Klik gedung untuk melihat detail
      </div>

      {/* Kompas */}
      <div className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm ring-1 ring-slate-200 backdrop-blur">
        <Compass className="h-4 w-4 text-slate-500" />
      </div>
    </div>
  );
}
