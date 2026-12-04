import { useState } from "react";
import {
  Award,
  Briefcase,
  Check,
  Eye,
  EyeOff,
  FolderKanban,
  Plus,
  Search,
  Trash2,
  Upload,
  User,
  X,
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

type Tab = "builds" | "profile" | "career";

export function DarkStudioAdmin({ state, onUpdate, onNotify }: AdminProps) {
  const [tab, setTab] = useState<Tab>("builds");
  const [query, setQuery] = useState("");
  const [editingBuild, setEditingBuild] = useState<CmsBuild | null>(null);
  const [newCredential, setNewCredential] = useState("");

  const filteredBuilds = state.builds.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.location.toLowerCase().includes(query.toLowerCase()) ||
      b.inverterSpec.toLowerCase().includes(query.toLowerCase())
  );

  const saveBuild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBuild || !editingBuild.title.trim()) return;
    const exists = state.builds.some((b) => b.id === editingBuild.id);
    const updatedBuild: CmsBuild = { ...editingBuild, updatedAt: "Just now" };
    const nextBuilds = exists
      ? state.builds.map((b) => (b.id === updatedBuild.id ? updatedBuild : b))
      : [updatedBuild, ...state.builds];
    onUpdate({ ...state, builds: nextBuilds });
    setEditingBuild(null);
    onNotify(exists ? "Build updated & synced" : "New build published to portfolio");
  };

  const toggleStatus = (id: string) => {
    const nextBuilds = state.builds.map((b) =>
      b.id === id
        ? {
            ...b,
            status: (b.status === "published" ? "draft" : "published") as "published" | "draft",
            updatedAt: "Just now",
          }
        : b
    );
    onUpdate({ ...state, builds: nextBuilds });
    onNotify("Visibility status updated");
  };

  const deleteBuild = (id: string) => {
    onUpdate({ ...state, builds: state.builds.filter((b) => b.id !== id) });
    onNotify("Build removed");
  };

  const handlePhotoUpload = (file: File | undefined) => {
    if (!file || !editingBuild) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setEditingBuild({ ...editingBuild, image: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const publishedCount = state.builds.filter((b) => b.status === "published").length;

  return (
    <div className="min-h-[calc(100vh-44px)] bg-[#080B10] text-slate-100 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 border-b lg:border-b-0 lg:border-r border-slate-800/90 bg-[#0B0F16] p-4 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2.5 px-2 py-2 mb-6">
            <div className="h-8 w-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center">
              <Zap className="h-4 w-4 fill-current" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white leading-none">
                Aderoju Studio
              </p>
              <p className="font-mono text-[10px] text-amber-400 mt-0.5">
                ENGINEERING CMS
              </p>
            </div>
          </div>

          <nav className="space-y-1">
            {[
              { id: "builds" as Tab, label: "Engineering Builds", icon: FolderKanban, count: state.builds.length },
              { id: "profile" as Tab, label: "Profile & Metrics", icon: User },
              { id: "career" as Tab, label: "Career & Credentials", icon: Briefcase, count: state.milestones.length },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                      : "text-slate-400 hover:text-white hover:bg-slate-900 border border-transparent"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.count !== undefined && (
                    <span className="font-mono text-[10px] opacity-75">{item.count}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 rounded-xl border border-slate-800 bg-[#080B10] p-3.5 text-xs">
          <div className="flex items-center justify-between font-mono text-[10px] text-emerald-400 mb-1">
            <span>LIVE SYNC</span>
            <span>● READY</span>
          </div>
          <p className="text-slate-400 text-[11px]">
            {publishedCount} of {state.builds.length} builds live on public portfolio.
          </p>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-5 sm:p-8 max-w-6xl">
        {tab === "builds" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-white">Engineering Builds</h1>
                <p className="text-xs text-slate-400 mt-1">
                  Add, edit, or toggle visibility of completed solar and electrical installations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingBuild(createEmptyBuild())}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-amber-400 transition cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add New Build
              </button>
            </div>

            <div className="relative mb-5">
              <Search className="h-4 w-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, location, or kVA rating..."
                className="w-full rounded-lg border border-slate-800 bg-[#0D1219] pl-10 pr-4 py-2.5 text-xs text-slate-200 focus:border-amber-500/60 focus:outline-none"
              />
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B0F16] overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 font-mono text-[10px] uppercase text-slate-500 bg-[#090D12]">
                  <tr>
                    <th className="px-4 py-3">Build</th>
                    <th className="px-4 py-3">Specs</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {filteredBuilds.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-900/40 transition">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={b.image}
                            alt={b.title}
                            className="h-10 w-14 rounded object-cover border border-slate-800 shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-white">{b.title}</p>
                            <p className="text-[11px] text-slate-400">
                              {b.location} · {b.updatedAt}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[11px] text-slate-300">
                        <div>{b.inverterSpec}</div>
                        <div className="text-slate-500">{b.storageSpec}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                          {b.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => toggleStatus(b.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold cursor-pointer ${
                            b.status === "published"
                              ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                              : "bg-slate-800 text-slate-400 border border-slate-700"
                          }`}
                        >
                          {b.status === "published" ? (
                            <Eye className="h-3 w-3" />
                          ) : (
                            <EyeOff className="h-3 w-3" />
                          )}
                          {b.status}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setEditingBuild(b)}
                          className="rounded border border-slate-700 px-2.5 py-1 text-[11px] text-slate-200 hover:border-amber-500/60 hover:text-amber-300 mr-2 cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteBuild(b.id)}
                          aria-label="Delete build"
                          className="rounded border border-slate-800 p-1 text-slate-500 hover:text-red-400 hover:border-red-500/40 cursor-pointer align-middle"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "profile" && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Profile &amp; Metrics</h1>
              <p className="text-xs text-slate-400 mt-1">
                Changes save automatically and update the hero and contact sections.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B0F16] p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1.5">
                    Display Name
                  </label>
                  <input
                    value={state.profile.fullName}
                    onChange={(e) =>
                      onUpdate({
                        ...state,
                        profile: { ...state.profile, fullName: e.target.value },
                      })
                    }
                    className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1.5">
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
                    className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1.5">
                  Personal Bio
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
                  className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { key: "kwCommissioned" as const, label: "Solar Capacity" },
                  { key: "systemsBuilt" as const, label: "Systems Built" },
                  { key: "yearsExperience" as const, label: "Experience" },
                  { key: "earthTarget" as const, label: "Earth Target" },
                ].map((m) => (
                  <div key={m.key}>
                    <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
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
                      className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 font-mono text-xs text-amber-300"
                    />
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1.5">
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
                    className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 font-mono text-xs text-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1.5">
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
                    className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 font-mono text-xs text-slate-200"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "career" && (
          <div className="max-w-3xl space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white">Career &amp; Credentials</h1>
              <p className="text-xs text-slate-400 mt-1">
                Manage timeline roles and verified technical standards.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B0F16] p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-amber-400">
                <Award className="h-4 w-4" />
                CREDENTIALS LIST
              </div>
              <div className="flex gap-2">
                <input
                  value={newCredential}
                  onChange={(e) => setNewCredential(e.target.value)}
                  placeholder="Add certification or standard (e.g. Victron Certified Installer)"
                  className="flex-1 rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 text-xs text-white"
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
                  className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 cursor-pointer"
                >
                  Add
                </button>
              </div>
              <ul className="divide-y divide-slate-800/80">
                {state.credentials.map((c, idx) => (
                  <li key={`${c}-${idx}`} className="py-2.5 flex items-center justify-between text-xs">
                    <span className="text-slate-200">{c}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({
                          ...state,
                          credentials: state.credentials.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-slate-500 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Slide-Over Drawer Editor */}
      {editingBuild && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex justify-end"
          onClick={() => setEditingBuild(null)}
        >
          <form
            onSubmit={saveBuild}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#0D1219] border-l border-slate-800 h-full overflow-y-auto p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h2 className="text-lg font-bold text-white">
                {state.builds.some((b) => b.id === editingBuild.id)
                  ? "Edit Engineering Build"
                  : "New Engineering Build"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingBuild(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Photo Upload + Presets */}
            <div>
              <label className="block font-mono text-[10px] uppercase text-slate-400 mb-2">
                Installation Photo
              </label>
              <div className="flex items-center gap-4 mb-2">
                <img
                  src={editingBuild.image}
                  alt="Preview"
                  className="h-20 w-28 rounded-lg object-cover border border-slate-700"
                />
                <label className="inline-flex items-center gap-2 rounded-lg border border-dashed border-amber-500/50 bg-amber-500/10 px-4 py-2.5 text-xs font-medium text-amber-300 hover:bg-amber-500/20 cursor-pointer">
                  <Upload className="h-4 w-4" />
                  Upload From Device
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_IMAGES.map((p) => (
                  <button
                    key={p.url}
                    type="button"
                    onClick={() => setEditingBuild({ ...editingBuild, image: p.url })}
                    className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[10px] text-slate-300 hover:border-amber-500 cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
                Project Title
              </label>
              <input
                required
                value={editingBuild.title}
                onChange={(e) => setEditingBuild({ ...editingBuild, title: e.target.value })}
                placeholder="e.g. 12 kVA Hybrid Solar Build — Banana Island"
                className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 text-sm text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
                  Category
                </label>
                <select
                  value={editingBuild.category}
                  onChange={(e) =>
                    setEditingBuild({
                      ...editingBuild,
                      category: e.target.value as BuildCategory,
                    })
                  }
                  className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 text-xs text-white"
                >
                  <option>Solar</option>
                  <option>Inverters</option>
                  <option>Electrical</option>
                  <option>Commercial</option>
                </select>
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
                  Location
                </label>
                <input
                  value={editingBuild.location}
                  onChange={(e) =>
                    setEditingBuild({ ...editingBuild, location: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
                  Inverter
                </label>
                <input
                  value={editingBuild.inverterSpec}
                  onChange={(e) =>
                    setEditingBuild({ ...editingBuild, inverterSpec: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-2.5 py-2 font-mono text-xs text-amber-300"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
                  Battery / Gear
                </label>
                <input
                  value={editingBuild.storageSpec}
                  onChange={(e) =>
                    setEditingBuild({ ...editingBuild, storageSpec: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-2.5 py-2 font-mono text-xs text-amber-300"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
                  Solar / Scope
                </label>
                <input
                  value={editingBuild.solarSpec}
                  onChange={(e) =>
                    setEditingBuild({ ...editingBuild, solarSpec: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-2.5 py-2 font-mono text-xs text-amber-300"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
                Measured Outcome
              </label>
              <input
                value={editingBuild.outcomeMetric}
                onChange={(e) =>
                  setEditingBuild({ ...editingBuild, outcomeMetric: e.target.value })
                }
                className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 font-mono text-xs text-emerald-400"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
                Short Summary
              </label>
              <textarea
                rows={2}
                value={editingBuild.summary}
                onChange={(e) => setEditingBuild({ ...editingBuild, summary: e.target.value })}
                className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase text-slate-400 mb-1">
                Engineering Decisions
              </label>
              <textarea
                rows={3}
                value={editingBuild.engineeringDecisions}
                onChange={(e) =>
                  setEditingBuild({ ...editingBuild, engineeringDecisions: e.target.value })
                }
                className="w-full rounded-lg border border-slate-800 bg-[#080B10] px-3 py-2 text-xs text-white"
              />
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingBuild(null)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-xs text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 cursor-pointer"
              >
                <Check className="h-4 w-4" />
                Save &amp; Publish
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
