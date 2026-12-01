import { Armchair, Droplets, Wrench, Wind, Zap } from "lucide-react";

export const categoryMeta = {
  Listrik: {
    icon: Zap,
    tone: "bg-amber-50 text-amber-600 ring-amber-200",
  },
  AC: {
    icon: Wind,
    tone: "bg-cyan-50 text-cyan-600 ring-cyan-200",
  },
  Furnitur: {
    icon: Armchair,
    tone: "bg-violet-50 text-violet-600 ring-violet-200",
  },
  Plumbing: {
    icon: Droplets,
    tone: "bg-blue-50 text-blue-600 ring-blue-200",
  },
  Lainnya: {
    icon: Wrench,
    tone: "bg-slate-100 text-slate-600 ring-slate-200",
  },
};

export const statusMeta = {
  Terbuka: {
    badge: "bg-rose-50 text-rose-700 ring-rose-200",
    dot: "bg-rose-500",
    text: "text-rose-600",
    label: "Terbuka",
  },
  Diproses: {
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    dot: "bg-amber-500",
    text: "text-amber-600",
    label: "Diproses",
  },
  Selesai: {
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    dot: "bg-emerald-500",
    text: "text-emerald-600",
    label: "Selesai",
  },
};
