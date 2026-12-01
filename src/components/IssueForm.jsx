import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ClipboardPlus, Info, Send } from "lucide-react";
import { issueCategories } from "../data/campusData";
import { categoryMeta } from "../utils/categoryMeta";

const EMPTY_FORM = {
  buildingId: "",
  roomId: "",
  category: "",
  description: "",
  reporter: "",
};

export default function IssueForm({ buildings, rooms, onSubmit, defaultBuildingId = "" }) {
  const [form, setForm] = useState({ ...EMPTY_FORM, buildingId: defaultBuildingId });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const availableRooms = useMemo(
    () => rooms.filter((r) => r.buildingId === form.buildingId),
    [rooms, form.buildingId]
  );

  useEffect(() => {
    if (!success) return undefined;
    const timer = setTimeout(() => setSuccess(""), 7000);
    return () => clearTimeout(timer);
  }, [success]);

  function update(field, value) {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "buildingId") next.roomId = "";
      return next;
    });
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.buildingId) next.buildingId = "Pilih gedung terlebih dahulu.";
    if (!form.roomId) next.roomId = "Pilih ruangan yang bermasalah.";
    if (!form.category) next.category = "Pilih kategori masalah.";
    if (!form.description.trim()) {
      next.description = "Deskripsi masalah wajib diisi.";
    } else if (form.description.trim().length < 10) {
      next.description = "Deskripsi minimal 10 karakter agar jelas.";
    }
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const report = onSubmit({
      buildingId: form.buildingId,
      roomId: form.roomId,
      category: form.category,
      description: form.description,
      reporter: form.reporter,
    });

    const roomName = rooms.find((r) => r.id === form.roomId)?.name || "ruangan";
    setSuccess(`Laporan untuk ${roomName} berhasil dikirim dan tersimpan di browser.`);
    setForm({ ...EMPTY_FORM, buildingId: form.buildingId });
    setErrors({});
    return report;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 ring-1 ring-cyan-100">
          <ClipboardPlus className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-navy-900">Laporkan Kerusakan</h3>
          <p className="text-xs leading-relaxed text-slate-500">
            Isi detail masalah fasilitas. Laporan langsung masuk ke daftar dan tersimpan di
            LocalStorage.
          </p>
        </div>
      </div>

      {success && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-emerald-800 animate-fade-in"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <p className="text-xs font-medium leading-relaxed">{success}</p>
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {/* Gedung */}
        <div>
          <label htmlFor="building" className="label-base">
            Gedung <span className="text-rose-500">*</span>
          </label>
          <select
            id="building"
            value={form.buildingId}
            onChange={(e) => update("buildingId", e.target.value)}
            className={`input-base ${errors.buildingId ? "border-rose-300 ring-4 ring-rose-50" : ""}`}
          >
            <option value="">Pilih gedung…</option>
            {buildings.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} — {b.function}
              </option>
            ))}
          </select>
          {errors.buildingId && <p className="mt-1 text-[11px] text-rose-600">{errors.buildingId}</p>}
        </div>

        {/* Ruangan */}
        <div>
          <label htmlFor="room" className="label-base">
            Ruangan <span className="text-rose-500">*</span>
          </label>
          <select
            id="room"
            value={form.roomId}
            onChange={(e) => update("roomId", e.target.value)}
            disabled={!form.buildingId}
            className={`input-base disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${
              errors.roomId ? "border-rose-300 ring-4 ring-rose-50" : ""
            }`}
          >
            <option value="">
              {form.buildingId ? "Pilih ruangan…" : "Pilih gedung dulu"}
            </option>
            {availableRooms.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} (Lantai {r.floor})
              </option>
            ))}
          </select>
          {errors.roomId && <p className="mt-1 text-[11px] text-rose-600">{errors.roomId}</p>}
        </div>
      </div>

      {/* Kategori */}
      <div className="mt-4">
        <span className="label-base">
          Kategori Masalah <span className="text-rose-500">*</span>
        </span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {issueCategories.map((cat) => {
            const meta = categoryMeta[cat.value] || categoryMeta.Lainnya;
            const Icon = meta.icon;
            const active = form.category === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => update("category", cat.value)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
                  active
                    ? "border-cyan-400 bg-cyan-50 ring-1 ring-cyan-300"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-cyan-600" : "text-slate-400"}`} />
                <span className="min-w-0">
                  <span
                    className={`block text-xs font-semibold ${
                      active ? "text-cyan-800" : "text-slate-700"
                    }`}
                  >
                    {cat.label}
                  </span>
                  <span className="block truncate text-[10px] text-slate-400">{cat.hint}</span>
                </span>
              </button>
            );
          })}
        </div>
        {errors.category && <p className="mt-1 text-[11px] text-rose-600">{errors.category}</p>}
      </div>

      {/* Deskripsi */}
      <div className="mt-4">
        <div className="flex items-end justify-between">
          <label htmlFor="description" className="label-base">
            Deskripsi Masalah <span className="text-rose-500">*</span>
          </label>
          <span className="mb-1.5 text-[10px] text-slate-400">{form.description.length}/400</span>
        </div>
        <textarea
          id="description"
          rows={3}
          maxLength={400}
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Contoh: AC tidak dingin sejak kemarin dan mengeluarkan suara berisik."
          className={`input-base resize-none ${errors.description ? "border-rose-300 ring-4 ring-rose-50" : ""}`}
        />
        {errors.description && <p className="mt-1 text-[11px] text-rose-600">{errors.description}</p>}
      </div>

      {/* Nama pelapor */}
      <div className="mt-4">
        <label htmlFor="reporter" className="label-base">
          Nama Pelapor <span className="font-normal normal-case text-slate-400">(opsional)</span>
        </label>
        <input
          id="reporter"
          type="text"
          maxLength={60}
          value={form.reporter}
          onChange={(e) => update("reporter", e.target.value)}
          placeholder="Contoh: Rina (Siswa)"
          className="input-base"
        />
      </div>

      <div className="mt-5 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-400">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Data disimpan di browser ini. Tidak dikirim ke server.
        </p>
        <button type="submit" className="btn-primary shrink-0">
          <Send className="h-4 w-4" />
          Kirim Laporan
        </button>
      </div>
    </form>
  );
}
