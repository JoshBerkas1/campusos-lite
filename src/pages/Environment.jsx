import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Droplets, FlaskConical, Sun, Thermometer, Volume2 } from "lucide-react";
import { environmentSeries, environmentSummary } from "../data/campusData";

const ENV_ICONS = {
  thermometer: Thermometer,
  droplets: Droplets,
  volume: Volume2,
  sun: Sun,
};

const TONE_STYLES = {
  amber: "bg-amber-50 text-amber-600 ring-amber-100",
  cyan: "bg-cyan-50 text-cyan-600 ring-cyan-100",
  violet: "bg-violet-50 text-violet-600 ring-violet-100",
  emerald: "bg-emerald-50 text-emerald-600 ring-emerald-100",
};

const TOOLTIP_STYLE = {
  borderRadius: 12,
  border: "1px solid #e2e8f0",
  boxShadow: "0 10px 30px -12px rgba(15,27,51,0.25)",
  fontSize: 12,
};

// Data simulasi per gedung (deterministik, bukan sensor nyata).
const buildingEnvironment = [
  { name: "Gedung A", suhu: 27.4, kelembapan: 64, status: "Normal" },
  { name: "Gedung B", suhu: 26.8, kelembapan: 66, status: "Normal" },
  { name: "Gedung C", suhu: 25.9, kelembapan: 62, status: "Hemat energi" },
  { name: "Gedung D", suhu: 28.6, kelembapan: 58, status: "Hangat" },
  { name: "Gedung E", suhu: 27.9, kelembapan: 68, status: "Normal" },
];

const statusTone = {
  Normal: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "Hemat energi": "bg-cyan-50 text-cyan-700 ring-cyan-200",
  Hangat: "bg-amber-50 text-amber-700 ring-amber-200",
};

export default function Environment({ buildings }) {
  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Banner demo */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 ring-1 ring-amber-200">
          <FlaskConical className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-bold text-amber-900">Demo / Simulated Data</p>
          <p className="mt-0.5 text-xs leading-relaxed text-amber-800">
            Semua angka pada halaman ini adalah data simulasi untuk keperluan prototipe. Tidak ada
            sensor IoT sungguhan yang terpasang di sekolah.
          </p>
        </div>
      </div>

      {/* Metrik */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {environmentSummary.map((item) => {
          const Icon = ENV_ICONS[item.icon] || Thermometer;
          return (
            <div key={item.key} className="card p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  {item.label}
                </p>
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${
                    TONE_STYLES[item.tone] || TONE_STYLES.cyan
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-1 text-2xl font-bold tracking-tight text-navy-900">
                {item.value}
                <span className="ml-0.5 text-sm font-semibold text-slate-400">{item.unit}</span>
              </p>
              <p className="mt-1 text-[11px] font-medium text-slate-400">{item.trend}</p>
            </div>
          );
        })}
      </section>

      {/* Grafik suhu & kelembapan */}
      <section className="card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-navy-900">Suhu & Kelembapan (24 Jam)</h3>
            <p className="text-xs text-slate-500">Tren simulasi area kampus hari ini</p>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10.5px] font-semibold text-slate-500">
            Update tiap 2 jam
          </span>
        </div>
        <div className="mt-4 h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={environmentSeries} margin={{ top: 6, right: 8, left: -14, bottom: 0 }}>
              <defs>
                <linearGradient id="suhuGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                yAxisId="suhu"
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                domain={[20, 34]}
                unit="°"
              />
              <YAxis
                yAxisId="hum"
                orientation="right"
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                domain={[40, 90]}
                unit="%"
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                formatter={(value, name) => [
                  `${value}${name === "Suhu" ? " °C" : " %"}`,
                  name,
                ]}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
              />
              <Area
                yAxisId="suhu"
                type="monotone"
                dataKey="suhu"
                name="Suhu"
                stroke="#f59e0b"
                strokeWidth={2.5}
                fill="url(#suhuGradient)"
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Line
                yAxisId="hum"
                type="monotone"
                dataKey="kelembapan"
                name="Kelembapan"
                stroke="#0891b2"
                strokeWidth={2.5}
                dot={false}
                activeDot={{ r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        {/* Grafik kebisingan & cahaya */}
        <section className="card p-4 sm:p-5">
          <div>
            <h3 className="text-sm font-bold text-navy-900">Kebisingan & Cahaya</h3>
            <p className="text-xs text-slate-500">Simulasi aktivitas area belajar</p>
          </div>
          <div className="mt-4 h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={environmentSeries}
                margin={{ top: 6, right: 8, left: -18, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 10, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                  interval={2}
                />
                <YAxis
                  yAxisId="db"
                  tick={{ fontSize: 10, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, 80]}
                />
                <YAxis
                  yAxisId="lux"
                  orientation="right"
                  tick={{ fontSize: 10, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, 800]}
                />
                <Tooltip
                  contentStyle={TOOLTIP_STYLE}
                  formatter={(value, name) => [
                    `${value}${name === "Kebisingan" ? " dB" : " lux"}`,
                    name,
                  ]}
                />
                <Bar
                  yAxisId="db"
                  dataKey="kebisingan"
                  name="Kebisingan"
                  fill="#a78bfa"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={16}
                />
                <Line
                  yAxisId="lux"
                  type="monotone"
                  dataKey="cahaya"
                  name="Cahaya"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Per gedung */}
        <section className="card p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Kondisi per Gedung</h3>
              <p className="text-xs text-slate-500">Nilai simulasi rata-rata</p>
            </div>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700 ring-1 ring-amber-200">
              Simulasi
            </span>
          </div>
          <ul className="mt-3 divide-y divide-slate-100">
            {buildingEnvironment.map((row, i) => (
              <li key={row.name} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                <div
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold text-white"
                  style={{ backgroundColor: buildings[i]?.accent || "#0f766e" }}
                >
                  {buildings[i]?.id || i + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-slate-700">{row.name}</p>
                  <div className="mt-0.5 flex items-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Thermometer className="h-3 w-3 text-amber-500" />
                      {row.suhu} °C
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Droplets className="h-3 w-3 text-cyan-500" />
                      {row.kelembapan}%
                    </span>
                  </div>
                </div>
                <span
                  className={`chip shrink-0 ${statusTone[row.status] || statusTone.Normal}`}
                >
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-[10.5px] leading-relaxed text-slate-500 ring-1 ring-slate-200/70">
            Nilai di atas dibangkitkan untuk demo visual, bukan pembacaan sensor.
          </p>
        </section>
      </div>
    </div>
  );
}
