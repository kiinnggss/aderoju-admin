import { useState } from "react";
import {
  CheckCircle2,
  MapPin,
  Monitor,
  Plus,
  Smartphone,
  Upload,
  Zap,
} from "lucide-react";
import {
  createEmptyBuild,
  PRESET_IMAGES,
  type BuildCategory,
  type CmsBuild,
  type CmsState,
} from "../data/cmsStore";

interface AdminProps {
  state: CmsState;
  onUpdate: (next: CmsState) => void;
  onNotify: (msg: string) => void;
}

export function FieldSplitAdmin({ state, onUpdate, onNotify }: AdminProps) {
  const [draft, setDraft] = useState<CmsBuild>(() => ({
    ...createEmptyBuild(),
    title: "8 kVA Hybrid Solar Build — Victoria Garden City",
    location: "VGC, Lagos",
    inverterSpec: "8 kVA Hybrid",
    storageSpec: "10.24 kWh LiFePO4",
    solarSpec: "10 × 550W (5.5 kWp)",
    outcomeMetric: "78% lower fuel spend",
    summary:
      "Clean utility-room inverter wall powering home office, freezer, lighting, and one 1.5 HP inverter AC through the night.",
  }));
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  const handlePhotoUpload = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setDraft((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const publishNow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    const published: CmsBuild = {
      ...draft,
      id: `bld-${Date.now()}`,
      status: "published",
      updatedAt: "Just published",
    };
    onUpdate({ ...state, builds: [published, ...state.builds] });
    onNotify(`Published "${published.title}" live to portfolio`);
    setDraft(createEmptyBuild());
  };

  return (
    <div className="min-h-[calc(100vh-44px)] bg-[#06090E] text-slate-100 grid lg:grid-cols-12">
      {/* Left: Ultra-Fast On-Site Field Uploader */}
      <form
        onSubmit={publishNow}
        className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-800 bg-[#0A0F16] p-6 sm:p-7 space-y-4 overflow-y-auto"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
              Field Publisher · Live Preview
            </p>
            <h1 className="text-xl font-bold text-white mt-0.5">
              Post a Completed Job From Site
            </h1>
          </div>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
            {state.builds.filter((b) => b.status === "published").length} LIVE
          </span>
        </div>

        {/* Snap / Upload Photo */}
        <div>
          <label className="block font-mono text-[10px] uppercase text-slate-400 mb-2">
            1. Snap or Pick Site Photo
          </label>
          <label className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-500/40 bg-emerald-500/5 py-4 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/10 transition cursor-pointer mb-2">
            <Upload className="h-4 w-4" />
            Upload Photo From Phone or Laptop
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
            />
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {PRESET_IMAGES.map((p) => (
              <button
                key={p.url}
                type="button"
                onClick={() => setDraft({ ...draft, image: p.url })}
                className={`rounded-lg overflow-hidden border transition cursor-pointer ${
                  draft.image === p.url ? "border-emerald-400 ring-1 ring-emerald-400" : "border-slate-800"
                }`}
              >
                <img src={p.url} alt={p.label} className="h-10 w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
            2. Job Title
          </label>
          <input
            required
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="e.g. 10 kVA Hybrid Build — Ikoyi"
            className="w-full rounded-lg border border-slate-800 bg-[#06090E] px-3 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
              Location
            </label>
            <input
              value={draft.location}
              onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              className="w-full rounded-lg border border-slate-800 bg-[#06090E] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
              Category
            </label>
            <select
              value={draft.category}
              onChange={(e) =>
                setDraft({ ...draft, category: e.target.value as BuildCategory })
              }
              className="w-full rounded-lg border border-slate-800 bg-[#06090E] px-3 py-2 text-xs text-white"
            >
              <option>Solar</option>
              <option>Inverters</option>
              <option>Electrical</option>
              <option>Commercial</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div>
            <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
              Inverter
            </label>
            <input
              value={draft.inverterSpec}
              onChange={(e) => setDraft({ ...draft, inverterSpec: e.target.value })}
              className="w-full rounded-lg border border-slate-800 bg-[#06090E] px-2.5 py-2 font-mono text-xs text-amber-300"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
              Storage
            </label>
            <input
              value={draft.storageSpec}
              onChange={(e) => setDraft({ ...draft, storageSpec: e.target.value })}
              className="w-full rounded-lg border border-slate-800 bg-[#06090E] px-2.5 py-2 font-mono text-xs text-amber-300"
            />
          </div>
          <div>
            <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
              Result
            </label>
            <input
              value={draft.outcomeMetric}
              onChange={(e) => setDraft({ ...draft, outcomeMetric: e.target.value })}
              className="w-full rounded-lg border border-slate-800 bg-[#06090E] px-2.5 py-2 font-mono text-xs text-emerald-400"
            />
          </div>
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
            3. Quick Field Note
          </label>
          <textarea
            rows={3}
            value={draft.summary}
            onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
            placeholder="Describe what you installed and what it powers..."
            className="w-full rounded-lg border border-slate-800 bg-[#06090E] px-3 py-2 text-xs text-white"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Publish Live to Portfolio
        </button>
      </form>

      {/* Right: Real-Time Live Portfolio Preview */}
      <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            REAL-TIME PORTFOLIO PREVIEW
          </div>
          <div className="inline-flex rounded-lg border border-slate-800 bg-[#0A0F16] p-0.5">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs cursor-pointer ${
                viewport === "desktop"
                  ? "bg-slate-800 text-white font-semibold"
                  : "text-slate-400"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs cursor-pointer ${
                viewport === "mobile"
                  ? "bg-slate-800 text-white font-semibold"
                  : "text-slate-400"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile
            </button>
          </div>
        </div>

        <div
          className={`mx-auto w-full transition-all duration-300 rounded-2xl border border-slate-800 bg-[#090D12] p-5 sm:p-6 shadow-2xl ${
            viewport === "mobile" ? "max-w-[370px]" : "max-w-2xl"
          }`}
        >
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-amber-500 text-slate-950 flex items-center justify-center">
                <Zap className="h-3.5 w-3.5 fill-current" />
              </div>
              <span className="font-display text-xs font-bold text-white">
                {state.profile.fullName}
              </span>
            </div>
            <span className="font-mono text-[10px] text-amber-400">
              NEW CARD PREVIEW
            </span>
          </div>

          <article className="rounded-2xl border border-slate-200 bg-white text-slate-950 overflow-hidden shadow-lg">
            <div className="aspect-[16/10] bg-slate-900 relative overflow-hidden">
              <img
                src={draft.image}
                alt={draft.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] uppercase text-amber-400">
                {draft.category} · {draft.year}
              </span>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                <span className="font-mono font-semibold text-amber-700">
                  {draft.role}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {draft.location || "Location"}
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-950 mb-1.5">
                {draft.title || "Untitled Solar Build"}
              </h2>
              <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                {draft.summary || "Your field note will appear here as you type..."}
              </p>
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 font-mono text-[11px]">
                <div>
                  <span className="block text-[9px] uppercase text-slate-400">Inverter</span>
                  <strong className="text-slate-900">{draft.inverterSpec}</strong>
                </div>
                <div>
                  <span className="block text-[9px] uppercase text-slate-400">Storage</span>
                  <strong className="text-slate-900">{draft.storageSpec}</strong>
                </div>
                <div>
                  <span className="block text-[9px] uppercase text-slate-400">Outcome</span>
                  <strong className="text-emerald-700">{draft.outcomeMetric}</strong>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Total published builds: {state.builds.filter((b) => b.status === "published").length}
            </span>
            <span>Instant deploy ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}
