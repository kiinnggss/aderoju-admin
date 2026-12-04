import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Download,
  LayoutDashboard,
  RotateCcw,
  SplitSquareHorizontal,
} from "lucide-react";
import {
  loadCmsState,
  resetCmsState,
  saveCmsState,
  type CmsState,
} from "./data/cmsStore";
import { DarkStudioAdmin } from "./admins/DarkStudioAdmin";
import { LightEditorialAdmin } from "./admins/LightEditorialAdmin";
import { FieldSplitAdmin } from "./admins/FieldSplitAdmin";

type AdminVariant = "studio" | "editorial" | "console";

function parseVariant(): AdminVariant {
  const raw = window.location.hash.replace(/^#\/?/, "").split("/")[0];
  if (raw === "editorial" || raw === "console" || raw === "studio") return raw;
  return "studio";
}

export default function App() {
  const [variant, setVariant] = useState<AdminVariant>(parseVariant);
  const [cmsState, setCmsState] = useState<CmsState>(() => loadCmsState());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onHash = () => setVariant(parseVariant());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const switchVariant = (next: AdminVariant) => {
    setVariant(next);
    window.location.hash = `/${next}`;
  };

  const handleUpdate = (next: CmsState) => {
    setCmsState(next);
    saveCmsState(next);
  };

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(cmsState, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aderoju-portfolio-data.json";
    a.click();
    URL.revokeObjectURL(url);
    notify("Exported portfolio JSON backup");
  };

  const handleReset = () => {
    const fresh = resetCmsState();
    setCmsState(fresh);
    notify("Demo data reset to defaults");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Slim Top Demo Bar to Compare All 3 Backend Styles */}
      <div className="h-11 bg-[#05070A] border-b border-slate-800 px-3 sm:px-5 flex items-center justify-between gap-2 text-xs text-slate-300 sticky top-0 z-50">
        <div className="flex items-center gap-2 overflow-x-auto">
          <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400 hidden sm:inline">
            Backend CMS Demos
          </span>
          <div className="inline-flex rounded-md border border-slate-800 bg-slate-900/90 p-0.5">
            <button
              type="button"
              onClick={() => switchVariant("studio")}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                variant === "studio"
                  ? "bg-amber-500 text-slate-950 font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <LayoutDashboard className="h-3 w-3" />
              1. Dark Studio
            </button>
            <button
              type="button"
              onClick={() => switchVariant("editorial")}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                variant === "editorial"
                  ? "bg-amber-500 text-slate-950 font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <BookOpen className="h-3 w-3" />
              2. Light Editorial
            </button>
            <button
              type="button"
              onClick={() => switchVariant("console")}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                variant === "console"
                  ? "bg-amber-500 text-slate-950 font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <SplitSquareHorizontal className="h-3 w-3" />
              3. Field Split-Preview
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={
              variant === "editorial"
                ? "https://kiinnggss.github.io/aderoju-editorial/"
                : variant === "console"
                  ? "https://kiinnggss.github.io/aderoju-scada/"
                  : "https://kiinnggss.github.io/aderoju-personal/"
            }
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded bg-emerald-500/15 border border-emerald-500/40 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 transition"
          >
            <span>Open Live Portfolio</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-1 rounded border border-slate-800 px-2.5 py-1 text-[11px] text-slate-300 hover:border-slate-600 hover:text-white cursor-pointer"
          >
            <Download className="h-3 w-3" />
            <span className="hidden md:inline">Export JSON</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset demo data"
            className="inline-flex items-center gap-1 rounded border border-slate-800 px-2 py-1 text-[11px] text-slate-400 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden md:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* Active Admin Backend Variant */}
      <div className="flex-1">
        {variant === "studio" && (
          <DarkStudioAdmin state={cmsState} onUpdate={handleUpdate} onNotify={notify} />
        )}
        {variant === "editorial" && (
          <LightEditorialAdmin state={cmsState} onUpdate={handleUpdate} onNotify={notify} />
        )}
        {variant === "console" && (
          <FieldSplitAdmin state={cmsState} onUpdate={handleUpdate} onNotify={notify} />
        )}
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg border border-emerald-500/40 bg-[#090D12] px-4 py-2.5 font-mono text-xs text-emerald-300 shadow-xl">
          ✓ {toast}
        </div>
      )}
    </div>
  );
}
