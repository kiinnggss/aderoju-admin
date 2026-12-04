import { useState } from "react";
import {
  Award,
  Camera,
  Check,
  FileText,
  ImagePlus,
  Plus,
  Trash2,
  User,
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

type SectionTab = "builds" | "bio" | "career";

export function LightEditorialAdmin({ state, onUpdate, onNotify }: AdminProps) {
  const [selectedId, setSelectedId] = useState<string>(state.builds[0]?.id ?? "");
  const [section, setSection] = useState<SectionTab>("builds");
  const [newCredential, setNewCredential] = useState("");
  const [newPeriod, setNewPeriod] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newOrg, setNewOrg] = useState("");
  const [newSummary, setNewSummary] = useState("");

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
    onNotify("New project created");
  };

  const handleProjectPhotoUpload = (file: File | undefined) => {
    if (!file || !activeBuild) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateActiveBuild({ image: reader.result });
        onNotify("Project photo uploaded");
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePortraitUpload = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUpdate({
          ...state,
          profile: { ...state.profile, portraitUrl: reader.result },
        });
        onNotify("Portrait photo uploaded & synced");
      }
    };
    reader.readAsDataURL(file);
  };

  const addMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPeriod.trim() || !newRole.trim()) return;
    const next = [
      {
        id: `ms-${Date.now()}`,
        period: newPeriod.trim(),
        role: newRole.trim(),
        organization: newOrg.trim() || state.profile.companyName,
        summary: newSummary.trim(),
      },
      ...state.milestones,
    ];
    onUpdate({ ...state, milestones: next });
    setNewPeriod("");
    setNewRole("");
    setNewOrg("");
    setNewSummary("");
    onNotify("Career milestone added");
  };

  return (
    <div className="min-h-[calc(100vh-48px)] bg-[#F7F5F0] text-[#181817]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DED9CE] mb-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B45309]">
              Portfolio Admin Studio
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#141413] mt-0.5">
              {state.profile.fullName} — Content Manager
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSection("builds")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                section === "builds"
                  ? "bg-[#141413] text-white"
                  : "border border-[#D5CFC2] bg-white text-[#4A4741] hover:border-[#141413]"
              }`}
            >
              Projects &amp; Photos ({state.builds.length})
            </button>
            <button
              type="button"
              onClick={() => setSection("bio")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                section === "bio"
                  ? "bg-[#141413] text-white"
                  : "border border-[#D5CFC2] bg-white text-[#4A4741] hover:border-[#141413]"
              }`}
            >
              Profile &amp; Headshot
            </button>
            <button
              type="button"
              onClick={() => setSection("career")}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                section === "career"
                  ? "bg-[#141413] text-white"
                  : "border border-[#D5CFC2] bg-white text-[#4A4741] hover:border-[#141413]"
              }`}
            >
              Experience &amp; Credentials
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

        {/* PROJECTS & PHOTOS */}
        {section === "builds" && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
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

            {activeBuild && (
              <div className="lg:col-span-8 rounded-2xl border border-[#DED9CE] bg-white p-6 sm:p-8 shadow-xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFECE4]">
                  <div className="inline-flex items-center gap-2 text-xs text-[#6B665D]">
                    <FileText className="h-4 w-4 text-[#B45309]" />
                    <span>Auto-saving · {activeBuild.updatedAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        updateActiveBuild({
                          status: activeBuild.status === "published" ? "draft" : "published",
                        });
                        onNotify("Publish status updated");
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

                {/* Project Photo Upload */}
                <div className="rounded-xl overflow-hidden border border-[#E5E0D5] bg-[#FAF8F4] relative">
                  <img
                    src={activeBuild.image}
                    alt={activeBuild.title}
                    className="w-full h-56 object-cover"
                  />
                  <label className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#141413] shadow cursor-pointer hover:bg-[#141413] hover:text-white transition">
                    <ImagePlus className="h-4 w-4" />
                    Upload Site Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleProjectPhotoUpload(e.target.files?.[0])}
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-[#7C776E] mr-1">Sample photos:</span>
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
                      Measured Result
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
                      Solar Array / Scope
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
        )}

        {/* PROFILE, HEADSHOT & METRICS */}
        {section === "bio" && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Dedicated Headshot / Portrait Upload Card */}
            <div className="lg:col-span-4 rounded-2xl border border-[#DED9CE] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                <Camera className="h-4 w-4" />
                Personal Portrait / Headshot
              </div>
              <div className="aspect-[4/5] w-full rounded-xl border border-dashed border-[#CFC9BC] bg-[#FAF8F4] overflow-hidden flex flex-col items-center justify-center text-center p-4">
                {state.profile.portraitUrl ? (
                  <img
                    src={state.profile.portraitUrl}
                    alt={state.profile.fullName}
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <div className="space-y-2 text-[#6B665D]">
                    <User className="h-10 w-10 mx-auto text-[#B5AEA0]" />
                    <p className="text-xs font-semibold text-[#141413]">
                      No portrait uploaded yet
                    </p>
                    <p className="text-[11px]">
                      Upload your real headshot or on-site photo here. It appears live in the
                      portfolio portrait slot.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <label className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#141413] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#B45309] transition cursor-pointer">
                  <ImagePlus className="h-4 w-4" />
                  {state.profile.portraitUrl ? "Replace Portrait" : "Upload Portrait"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handlePortraitUpload(e.target.files?.[0])}
                  />
                </label>
                {state.profile.portraitUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      onUpdate({
                        ...state,
                        profile: { ...state.profile, portraitUrl: "" },
                      });
                      onNotify("Portrait cleared");
                    }}
                    className="rounded-lg border border-stone-200 px-3 py-2 text-xs text-stone-600 hover:text-red-600 cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            {/* Bio, Metrics & Links */}
            <div className="lg:col-span-8 rounded-2xl border border-[#DED9CE] bg-white p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-bold text-[#141413]">
                Personal Bio, Proof Numbers &amp; Links
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                    Full Name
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
                    Engineering Title
                  </label>
                  <input
                    value={state.profile.title}
                    onChange={(e) =>
                      onUpdate({
                        ...state,
                        profile: { ...state.profile, title: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                  Short Bio
                </label>
                <textarea
                  rows={3}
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

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[
                  { key: "kwCommissioned" as const, label: "kW Installed" },
                  { key: "systemsBuilt" as const, label: "Systems Built" },
                  { key: "yearsExperience" as const, label: "Experience" },
                  { key: "earthTarget" as const, label: "Earth Target" },
                ].map((m) => (
                  <div key={m.key}>
                    <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                      {m.label}
                    </label>
                    <input
                      value={state.profile[m.key]}
                      onChange={(e) =>
                        onUpdate({
                          ...state,
                          profile: { ...state.profile, [m.key]: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 font-mono text-xs"
                    />
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                    Direct Email
                  </label>
                  <input
                    value={state.profile.email}
                    onChange={(e) =>
                      onUpdate({
                        ...state,
                        profile: { ...state.profile, email: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#6B665D] mb-1">
                    Company Website URL
                  </label>
                  <input
                    value={state.profile.companyUrl}
                    onChange={(e) =>
                      onUpdate({
                        ...state,
                        profile: { ...state.profile, companyUrl: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 font-mono text-xs"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EXPERIENCE & CREDENTIALS */}
        {section === "career" && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-2xl border border-[#DED9CE] bg-white p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-[#141413]">Career Timeline</h2>
              <form onSubmit={addMilestone} className="rounded-xl border border-[#E5E0D5] bg-[#FAF8F4] p-4 space-y-3">
                <p className="text-xs font-semibold text-[#6B665D]">Add Career Milestone</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    required
                    value={newPeriod}
                    onChange={(e) => setNewPeriod(e.target.value)}
                    placeholder="Period (e.g. 2022 — Present)"
                    className="rounded-lg border border-[#DED9CE] bg-white px-3 py-2 text-xs"
                  />
                  <input
                    required
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    placeholder="Role / Title"
                    className="rounded-lg border border-[#DED9CE] bg-white px-3 py-2 text-xs"
                  />
                </div>
                <input
                  value={newOrg}
                  onChange={(e) => setNewOrg(e.target.value)}
                  placeholder="Company / Organization"
                  className="w-full rounded-lg border border-[#DED9CE] bg-white px-3 py-2 text-xs"
                />
                <textarea
                  rows={2}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Short description of what you led..."
                  className="w-full rounded-lg border border-[#DED9CE] bg-white px-3 py-2 text-xs"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#141413] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B45309] transition cursor-pointer"
                >
                  Add Milestone
                </button>
              </form>

              <div className="divide-y divide-[#EFECE4]">
                {state.milestones.map((m) => (
                  <div key={m.id} className="py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-[#B45309]">{m.period}</p>
                      <p className="font-bold text-sm text-[#141413] mt-0.5">{m.role}</p>
                      <p className="text-xs text-[#6B665D]">{m.organization}</p>
                      <p className="text-xs text-[#4A4741] mt-1">{m.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdate({
                          ...state,
                          milestones: state.milestones.filter((item) => item.id !== m.id),
                        });
                        onNotify("Milestone removed");
                      }}
                      className="text-stone-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#DED9CE] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                <Award className="h-4 w-4" />
                Credentials &amp; Certifications
              </div>
              <div className="flex gap-2">
                <input
                  value={newCredential}
                  onChange={(e) => setNewCredential(e.target.value)}
                  placeholder="Add certification or standard..."
                  className="flex-1 rounded-lg border border-[#DED9CE] bg-[#FAF8F4] px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newCredential.trim()) return;
                    onUpdate({
                      ...state,
                      credentials: [...state.credentials, newCredential.trim()],
                    });
                    setNewCredential("");
                    onNotify("Credential added");
                  }}
                  className="rounded-lg bg-[#141413] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Add
                </button>
              </div>
              <ul className="divide-y divide-[#EFECE4]">
                {state.credentials.map((c, idx) => (
                  <li key={`${c}-${idx}`} className="py-2.5 flex items-center justify-between text-xs">
                    <span className="text-[#33312C]">{c}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({
                          ...state,
                          credentials: state.credentials.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-stone-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
