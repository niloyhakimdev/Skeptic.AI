"use client";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

export default function PivotPathsCard({ data }: { data: any }) {
  const pivots = data?.pivots || [];

  // Dynamically adjust grid columns based on how many pivots AI returns
  // If AI returns 2 pivots, make them wider. If 3, use 3 columns.
  const gridColsClass = pivots.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";

  return (
    <div className="border border-white/5 bg-[#0a0a0a] rounded-xl p-6 relative shadow-[0_4px_20px_rgba(0,0,0,0.5)] h-full">
      <div className="flex items-center gap-2 mb-6">
        <h3 className="text-[#FF8C00] font-mono text-sm font-bold uppercase tracking-widest">
          Smarter Alternatives (Pivot Paths)
        </h3>
        <HelpCircle className="w-4 h-4 text-white/30" />
      </div>

      <div className={`grid grid-cols-1 ${gridColsClass} gap-4`}>
        {pivots.map((pivot: any, i: number) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + (i * 0.1) }}
            className="border border-white/5 bg-[#0f0f0f] rounded-lg p-5 flex flex-col justify-between hover:border-[#FF8C00]/30 transition-colors group"
          >
            <div>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-6 h-6 shrink-0 border border-white/10 group-hover:border-[#FF8C00]/50 text-white/50 group-hover:text-[#FF8C00] transition-colors flex items-center justify-center font-mono text-xs font-bold bg-[#FF8C00]/5 group-hover:bg-[#FF8C00]/10">
                  {i + 1} {/* Fallback to index if pivot.id is missing from API */}
                </div>
                <h4 className="font-mono text-xs font-bold text-white/90 group-hover:text-[#FF8C00] transition-colors leading-tight pt-1">
                  {pivot.title}
                </h4>
              </div>
              <p className="font-mono text-[11px] text-white/50 group-hover:text-white/70 transition-colors leading-relaxed mb-6">
                {pivot.desc}
              </p>
            </div>
            
            <div>
              <span className={`text-[10px] font-mono px-2 py-1 rounded bg-black border transition-colors ${
                pivot.tag === 'STRONGER' 
                  ? 'text-[#FF8C00] border-[#FF8C00]/30 group-hover:border-[#FF8C00]/60' 
                  : 'text-green-500 border-green-500/30 group-hover:border-green-500/60'
              }`}>
                {pivot.tag || "PIVOT"}
              </span>
            </div>
          </motion.div>
        ))}

        {pivots.length === 0 && (
          <div className="col-span-full text-center py-8 font-mono text-xs text-white/40 border border-dashed border-white/10 rounded-lg">
            No smart alternatives found. You're completely on your own.
          </div>
        )}
      </div>
    </div>
  );
}