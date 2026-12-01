const TONES = {
  blue: {
    iconWrap: "bg-blue-50 text-blue-600 ring-blue-100",
    accent: "bg-blue-500",
  },
  cyan: {
    iconWrap: "bg-cyan-50 text-cyan-600 ring-cyan-100",
    accent: "bg-cyan-500",
  },
  emerald: {
    iconWrap: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    accent: "bg-emerald-500",
  },
  amber: {
    iconWrap: "bg-amber-50 text-amber-600 ring-amber-100",
    accent: "bg-amber-500",
  },
  rose: {
    iconWrap: "bg-rose-50 text-rose-600 ring-rose-100",
    accent: "bg-rose-500",
  },
  violet: {
    iconWrap: "bg-violet-50 text-violet-600 ring-violet-100",
    accent: "bg-violet-500",
  },
};

export default function StatCard({ icon: Icon, label, value, hint, tone = "blue", onClick }) {
  const t = TONES[tone] || TONES.blue;
  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      onClick={onClick}
      className={`card card-hover group relative overflow-hidden p-5 text-left ${
        onClick ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400" : ""
      }`}
    >
      <span className={`absolute inset-x-0 top-0 h-1 ${t.accent} opacity-80`} />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-navy-900">{value}</p>
          {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${t.iconWrap}`}>
          <Icon className="h-5 w-5" strokeWidth={2} />
        </div>
      </div>
    </Wrapper>
  );
}
