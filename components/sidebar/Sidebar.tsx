"use client";
import { LineChart, Crosshair, FileDown, Link as LinkIcon, Zap } from "lucide-react";

const XIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="w-4 h-4 fill-current">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
  </svg>
);

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen border-r border-white/5 bg-[#050505] flex flex-col justify-between py-8 px-5 shrink-0 select-none">
      <div>
        {/* Header */}
        <div className="mb-10 pl-1">
          <h1 className="font-mono text-[#FF8C00] font-bold tracking-widest text-xl">SKEPTIC.AI</h1>
          <p className="font-mono text-[10px] text-white/50 tracking-widest flex items-center gap-2 mt-2">
            // PROTOCOL_ACTIVE <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
          </p>
        </div>
        
        {/* Main Nav */}
        <nav className="space-y-3">
          <div className="flex items-center gap-3 text-white bg-[#FF8C00]/10 border border-[#FF8C00]/50 rounded-lg p-3 cursor-pointer relative shadow-[0_0_15px_rgba(255,140,0,0.15)]">
            <div className="absolute left-0 top-0 w-1 h-full bg-[#FF8C00] shadow-[0_0_10px_#FF8C00] rounded-l-lg"></div>
            <span className="font-mono text-[#FF8C00] font-bold text-lg leading-none pl-1">&gt;_</span>
            <span className="font-mono text-sm font-medium">Dashboard</span>
          </div>
          
          <div className="flex items-center gap-4 text-white/50 hover:text-white/90 hover:bg-white/5 rounded-lg p-3 transition-colors cursor-pointer pl-4">
            <LineChart className="w-5 h-5" />
            <span className="font-mono text-sm">Market Fit</span>
          </div>
          
          <div className="flex items-center justify-between text-white/50 hover:text-white/90 hover:bg-white/5 rounded-lg p-3 transition-colors cursor-pointer pl-4">
            <div className="flex items-center gap-4">
              <Crosshair className="w-5 h-5" />
              <span className="font-mono text-sm">Brutality Slider</span>
            </div>
            <span className="bg-red-500/10 text-red-500 text-[10px] px-2 py-0.5 rounded font-mono border border-red-500/20">8/10</span>
          </div>
        </nav>

        <div className="my-6 border-t border-white/10 w-3/4 mx-auto"></div>

      {/* Export Section */}
        <div className="mt-6">
          <p className="font-mono text-[11px] text-[#FF8C00] font-bold uppercase tracking-widest pl-2 mb-4">Export</p>
          <div className="space-y-1">
            <button className="flex items-center text-white/60 hover:text-white hover:bg-white/5 rounded-lg p-3 transition-colors font-mono text-sm w-full text-left pl-3">
              <div className="w-5 flex justify-center shrink-0 mr-4">
                <XIcon />
              </div>
              Share on X
            </button>
            <button className="flex items-center text-white/60 hover:text-white hover:bg-white/5 rounded-lg p-3 transition-colors font-mono text-sm w-full text-left pl-3">
              <div className="w-5 flex justify-center shrink-0 mr-4">
                <LinkIcon />
              </div>
              Share on LinkedIn
            </button>
            <button className="flex items-center text-white/60 hover:text-white hover:bg-white/5 rounded-lg p-3 transition-colors font-mono text-sm w-full text-left pl-3">
              <div className="w-5 flex justify-center shrink-0 mr-4">
                <FileDown className="w-4 h-4" />
              </div>
              Download PDF
            </button>
            <button className="flex items-center text-white/60 hover:text-white hover:bg-white/5 rounded-lg p-3 transition-colors font-mono text-sm w-full text-left pl-3">
              <div className="w-5 flex justify-center shrink-0 mr-4">
                <LinkIcon className="w-4 h-4" />
              </div>
              Copy Link
            </button>
          </div>
        </div>
        </div>

      {/* Bottom Section */}
      <div>
        <div className="border border-white/10 bg-white/[0.02] rounded-xl p-4 mb-4">
          <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-3">Usage This Month</p>
          <div className="flex items-baseline gap-1">
            <span className="font-mono text-3xl text-[#FF8C00] font-bold">2</span>
            <span className="font-mono text-sm text-white/40">/ 3</span>
          </div>
          <p className="font-mono text-[10px] text-white/40 mt-1 mb-3">Validations Used</p>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-[#FF8C00] shadow-[0_0_8px_#FF8C00]"></div>
          </div>
          
          <button className="w-full flex items-center justify-center gap-2 bg-transparent border border-[#FF8C00]/30 text-[#FF8C00] hover:bg-[#FF8C00]/10 hover:border-[#FF8C00] transition-all font-mono text-xs py-2.5 rounded-md mt-5">
            <Zap className="w-3 h-3 fill-[#FF8C00]" /> Upgrade to Pro
          </button>
        </div>
        
        <p className="font-mono text-[10px] text-white/30 text-center">© 2026 Skeptic.ai</p>
      </div>
    </aside>
  );
}