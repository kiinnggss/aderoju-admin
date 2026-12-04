import { useState } from "react";
import { ArrowUpRight, Download, RotateCcw, Zap } from "lucide-react";
import {
  loadCmsState,
  resetCmsState,
  saveCmsState,
  type CmsState,
} from "./data/cmsStore";
import { LightEditorialAdmin } from "./admins/LightEditorialAdmin";

export default function App() {
  const [cmsState, setCmsState] = useState<CmsState>(() => loadCmsState());
  const [toast, setToast] = useState<string | null>(null);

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
    <div className="min-h-screen flex flex-col bg-[#F7F5F0]">
      {/* Clean Standalone Admin Header (Option 2 only) */}
      <header className="h-12 bg-white border-b border-[#DED9CE] px-4 sm:px-6 flex items-center justify-between gap-3 text-xs sticky top-0 z-50">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-md bg-[#141413] text-[#F59E0B] flex items-center justify-center">
            <Zap className="h-4 w-4 fill-current" />
          </div>
          <span className="font-display font-bold text-[#141413]">
            Aderoju Admin
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 rounded px-2 py-0.5">
            Live Sync Active
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          <a
            href="https://kiinnggss.github.io/aderoju-personal/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-[#DED9CE] bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-medium text-[#141413] hover:border-[#141413] whitespace-nowrap"
          >
            Option 1 (Single)
            <ArrowUpRight className="h-3 w-3 text-[#B45309]" />
          </a>
          <a
            href="https://kiinnggss.github.io/aderoju-personal-multi/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-[#DED9CE] bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-medium text-[#141413] hover:border-[#141413] whitespace-nowrap"
          >
            Option 1 (Multi)
            <ArrowUpRight className="h-3 w-3 text-[#B45309]" />
          </a>
          <a
            href="https://kiinnggss.github.io/aderoju-editorial/"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-1 rounded-md border border-[#DED9CE] bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-medium text-[#141413] hover:border-[#141413] whitespace-nowrap"
          >
            Option 2
            <ArrowUpRight className="h-3 w-3 text-[#B45309]" />
          </a>
          <a
            href="https://kiinnggss.github.io/aderoju-scada/"
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-1 rounded-md border border-[#DED9CE] bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-medium text-[#141413] hover:border-[#141413] whitespace-nowrap"
          >
            Option 3
            <ArrowUpRight className="h-3 w-3 text-[#B45309]" />
          </a>

          <button
            type="button"
            onClick={exportJson}
            className="inline-flex items-center gap-1 rounded-md border border-[#DED9CE] px-2.5 py-1 text-[11px] text-[#4A4741] hover:border-[#141413] cursor-pointer"
          >
            <Download className="h-3 w-3" />
            <span className="hidden lg:inline">Export</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset demo data"
            className="inline-flex items-center gap-1 rounded-md border border-[#DED9CE] px-2 py-1 text-[11px] text-[#6B665D] hover:text-[#141413] cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </header>

      <div className="flex-1">
        <LightEditorialAdmin state={cmsState} onUpdate={handleUpdate} onNotify={notify} />
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg bg-[#141413] px-4 py-2.5 font-mono text-xs text-white shadow-xl">
          ✓ {toast}
        </div>
      )}
    </div>
  );
}
