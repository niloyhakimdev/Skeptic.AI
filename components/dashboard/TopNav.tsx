"use client";
import { ChevronDown } from "lucide-react";

export default function TopNav() {
  return (
    <div className="absolute top-4 right-4 md:top-8 md:right-8 flex items-center z-50">
      <div className="flex items-center gap-3 bg-[#050505] md:bg-transparent border border-white/10 rounded-full pl-1.5 pr-3 py-1.5 cursor-pointer hover:border-white/20 transition-colors">
        <div className="w-8 h-8 rounded-full bg-black border border-[#FF8C00] flex items-center justify-center text-[#FF8C00] font-mono font-bold shadow-[0_0_10px_rgba(255,140,0,0.2)]">
          N
        </div>
        <div className="hidden md:flex flex-col text-left mr-2">
          <p className="font-mono text-xs text-white/90 leading-none mb-1">Niloy Hakim</p>
          <p className="font-mono text-[9px] text-white/40 leading-none">niloyhakim.dev</p>
        </div>
        <ChevronDown className="w-3 h-3 text-white/40" />
      </div>
    </div>
  );
}