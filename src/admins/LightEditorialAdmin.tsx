import { useState } from "react";
import { Check, FileText, ImagePlus, Plus, Trash2 } from "lucide-react";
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

export function LightEditorialAdmin({ state, onUpdate, onNotify }: AdminProps) {
  const [selectedId, setSelectedId] = useState<string>(state.builds[0]?.id ?? "");
  const [section, setSection] = useState<"builds" | "bio">("builds");

  const activeBuild =
    state.builds.find((b) => b.id === selectedId) ?? state.builds[0] ?? null;

  const updateActiveBuild = (patch: Partial<CmsBuild>) => {
    if (!activeBuild) return;
    const next = state.builds.map((b) =>
      b.id === activeBuild.id ? { ...b, ...patch, updatedAt: "Saved" } : b
    );
    onUpdate({ ...state, builds: next });
  };

  const addNew = () => {
    const fresh = createEmptyBuild();
    fresh.title = "Untitled Solar Installation";
    onUpdate({ ...state, builds: [fresh, ...state.builds] });
    setSelectedId(fresh.id);
    setSection("builds");
    onNotify("New build document created");
  };

  const handleUpload = (file: File | undefined) => {
    if (!file || !activeBuild) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateActiveBuild({ image: reader.result });
        onNotify("Photo updated");
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-[calc(100vh-44px)] bg-[#F7F5F0] text-[#181817]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DED9CE] mb-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B45309]">
              Clean Studio Workspace
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#141413] mt-0.5">
              {state.profile.fullName} — Content Manager
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSection("builds")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                section === "builds"
                  ? "bg-[#141413] text-white"
                  : "border border-[#D5CFC2] bg-white text-[#4A4741]"
              }`}
            >
              Projects ({state.builds.length})
            </button>
            <button
              type="button"
              onClick={() => setSection("bio")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                section === "bio"
                  ? "bg-[#141413] text-white"
                  : "border border-[#D5CFC2] bg-white text-[#4A4741]"
              }`}
            >
              Bio &amp; Numbers
            </button>
            <button
              type="button"
              onClick={addNew}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#B45309] px-4 py-2 text-xs font-semibold text-white hover:bg-[#92400E] transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              New Project
            </button>
          </div>
        </div>

        {section === "builds" ? (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Document List */}
            <div className="lg:col-span-4 space-y-2.5">
              {state.builds.map((b) => {
                const selected = activeBuild?.id === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedId(b.id)}
                    className={`w-full text-left rounded-xl border p-3 transition cursor-pointer flex items-center gap-3 ${
                      selected
                        ? "border-[#141413] bg-white shadow-sm"
                        : "border-[#E3DEC9] bg-[#FAF8F4] hover:bg-white"
                    }`}
                  >
                    <img
                      src={b.image}
                      alt={b.title}
                      className="h-12 w-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#141413] truncate">{b.title}</p>
                      <p className="font-mono text-[10px] text-[#6B665D] mt-0.5">
                        {b.inverterSpec} · {b.location}
                      </p>
                      <span
                        className={`inline-block mt-1 rounded px-1.5 py-0.5 font-mono text-[9px] uppercase ${
                          b.status === "published"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-stone-200 text-stone-600"
                        }`}
                      >
                        {b.status}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Document Editor */}
            {activeBuild && (
              <div className="lg:col-span-8 rounded-2xl border border-[#DED9CE] bg-white p-6 sm:p-8 shadow-xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFECE4]">
                  <div className="inline-flex items-center gap-2 text-xs text-[#6B665D]">
                    <FileText className="h-4 w-4 text-[#B45309]" />
                    <span>Auto-saving document · {activeBuild.updatedAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        updateActiveBuild({
                          status: activeBuild.status === "published" ? "draft" : "published",
                        });
                        onNotify("Publish status toggled");
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        activeBuild.status === "published"
                          ? "bg-emerald-600 text-white"
                          : "bg-stone-200 text-stone-800"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      {activeBuild.status === "published" ? "Published" : "Draft — Click to Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const remaining = state.builds.filter((b) => b.id !== activeBuild.id);
                        onUpdate({ ...state, builds: remaining });
                        setSelectedId(remaining[0]?.id ?? "");
                        onNotify("Project deleted");
                      }}
                      className="rounded-lg border border-stone-200 p-1.5 text-stone-500 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Cover Photo */}
                <div className="rounded-xl overflow-hidden border border-[#E5E0D5] bg-[#FAF8F4] relative">
                  <img
                    src={activeBuild.image}
                    alt={activeBuild.title}
                    className="w-full h-52 object-cover"
                  />
                  <label className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-[#141413] shadow cursor-pointer hover:bg-[#141413] hover:text-white transition">
                    <ImagePlus className="h-4 w-4" />
                    Change Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleUpload(e.target.files?.[0])}
                    />
                  </label>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {PRESET_IMAGES.map((p) => (
                    <button
                      key={p.url}
                      type="button"
                      onClick={() => updateActiveBuild({ image: p.url })}
                      className="rounded border border-[#DED9CE] px-2.5 py-1 text-[11px] text-[#5A564F] hover:border-[#141413] cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                    Project Headline
                  </label>
                  <input
                    value={activeBuild.title}
                    onChange={(e) => updateActiveBuild({ title: e.target.value })}
                    className="w-full text-xl font-bold text-[#141413] border-b border-[#E5E0D5] pb-2 focus:border-[#B45309] focus:outline-none"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                      Category
                    </label>
                    <select
                      value={activeBuild.category}
                      onChange={(e) =>
                        updateActiveBuild({ category: e.target.value as BuildCategory })
                      }
                      className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 text-xs"
                    >
                      <option>Solar</option>
                      <option>Inverters</option>
                      <option>Electrical</option>
                      <option>Commercial</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                      Location
                    </label>
                    <input
                      value={activeBuild.location}
                      onChange={(e) => updateActiveBuild({ location: e.target.value })}
                      className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                      Key Outcome
                    </label>
                    <input
                      value={activeBuild.outcomeMetric}
                      onChange={(e) => updateActiveBuild({ outcomeMetric: e.target.value })}
                      className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 font-mono text-xs text-emerald-700"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                      Inverter Rating
                    </label>
                    <input
                      value={activeBuild.inverterSpec}
                      onChange={(e) => updateActiveBuild({ inverterSpec: e.target.value })}
                      className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                      Battery Bank
                    </label>
                    <input
                      value={activeBuild.storageSpec}
                      onChange={(e) => updateActiveBuild({ storageSpec: e.target.value })}
                      className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                      Solar Array
                    </label>
                    <input
                      value={activeBuild.solarSpec}
                      onChange={(e) => updateActiveBuild({ solarSpec: e.target.value })}
                      className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 font-mono text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                    Project Summary
                  </label>
                  <textarea
                    rows={3}
                    value={activeBuild.summary}
                    onChange={(e) => updateActiveBuild({ summary: e.target.value })}
                    className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-2xl rounded-2xl border border-[#DED9CE] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="text-xl font-bold text-[#141413]">Personal Bio &amp; Proof Numbers</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                  Your Name
                </label>
                <input
                  value={state.profile.fullName}
                  onChange={(e) =>
                    onUpdate({
                      ...state,
                      profile: { ...state.profile, fullName: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                  Solar Capacity Stat
                </label>
                <input
                  value={state.profile.kwCommissioned}
                  onChange={(e) =>
                    onUpdate({
                      ...state,
                      profile: { ...state.profile, kwCommissioned: e.target.value },
                    })
                  }
                  className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 font-mono text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                Short Bio
              </label>
              <textarea
                rows={4}
                value={state.profile.bio}
                onChange={(e) =>
                  onUpdate({
                    ...state,
                    profile: { ...state.profile, bio: e.target.value },
                  })
                }
                className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
