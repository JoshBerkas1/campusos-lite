import {
  Building2,
  ClipboardList,
  LayoutDashboard,
  Map,
  Thermometer,
  X,
} from "lucide-react";

export const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, hint: "Ringkasan kampus" },
  { id: "map", label: "Campus Map", icon: Map, hint: "Peta interaktif" },
  { id: "buildings", label: "Buildings", icon: Building2, hint: "Gedung & ruangan" },
  { id: "environment", label: "Environment", icon: Thermometer, hint: "Data simulasi" },
  { id: "reports", label: "Facility Reports", icon: ClipboardList, hint: "Laporan kerusakan" },
];

export default function Sidebar({ activePage, onNavigate, mobileOpen, onClose }) {
  return (
    <>
      {/* Overlay untuk mobile */}
      <div
        className={`fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm transition-opacity lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-navy-950 text-slate-300 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 pb-5 pt-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/15 ring-1 ring-cyan-400/30">
            <Building2 className="h-5 w-5 text-cyan-300" strokeWidth={2.2} />
          </div>
          <div className="min-w-0">
            <p className="text-[15px] font-bold leading-tight text-white">
              CampusOS <span className="text-cyan-300">Lite</span>
            </p>
            <p className="text-[11px] font-medium text-slate-400">Smart Campus Dashboard</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Tutup menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mx-5 h-px bg-white/10" />

        <nav className="mt-4 flex-1 space-y-1 overflow-y-auto px-3 pb-4 no-scrollbar">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Menu Utama
          </p>
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                aria-current={active ? "page" : undefined}
                className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-cyan-400" />
                )}
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    active ? "text-cyan-300" : "text-slate-500 group-hover:text-slate-300"
                  }`}
                />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Demo badge */}
        <div className="px-4 pb-5">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <p className="text-xs font-semibold text-slate-200">Mode Demo Aktif</p>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
              Data lingkungan adalah simulasi. Laporan tersimpan di browser ini.
            </p>
          </div>
          <p className="mt-3 text-center text-[10px] text-slate-600">CampusOS Lite • v1.0</p>
        </div>
      </aside>
    </>
  );
}
