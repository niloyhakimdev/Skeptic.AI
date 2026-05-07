"use client";
import { motion } from "framer-motion";
import { Flame, Target, Zap } from "lucide-react";

export default function InsightGrid({ alternatives, viralHook }: { alternatives: any[], viralHook: string }) {
  
  // Brutal color mapping
  const getStatusColor = (status: string) => {
    const s = status?.toLowerCase() || '';
    if (s.includes('fail') || s.includes('dead')) return 'text-[#FF4500] border-[#FF4500]/30 bg-[#FF4500]/10'; // Red
    if (s.includes('leader') || s.includes('strong')) return 'text-[#22c55e] border-[#22c55e]/30 bg-[#22c55e]/10'; // Green
    return 'text-[#FF8C00] border-[#FF8C00]/30 bg-[#FF8C00]/10'; // Default Orange
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Alternatives Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.2 }}
        className="border border-white/5 bg-[#0a0a0a] rounded-xl p-6 relative shadow-[0_4px_20px_rgba(0,0,0,0.5)] flex-1"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-[#FF8C00] font-mono text-sm font-bold uppercase tracking-widest flex items-center gap-2">
            <Target className="w-4 h-4" /> Market Reality
          </h3>
        </div>
        
        <div className="space-y-4">
          {alternatives && alternatives.length > 0 ? (
            alternatives.map((alt, i) => (
              <div key={i} className="flex flex-col gap-1.5 border-b border-white/5 pb-4 last:border-0 last:pb-0 group">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-sm text-white/90 font-bold group-hover:text-[#FF8C00] transition-colors">
                    {alt.name}
                  </span>
                  <span className={`text-[9px] font-mono px-2 py-1 rounded border tracking-wider shrink-0 ${getStatusColor(alt.status)}`}>
                    {alt.status || "UNKNOWN"}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-white/50 leading-relaxed">
                  {alt.reason || alt.description || "No market data available."}
                </span>
              </div>
            ))
          ) : (
            <div className="font-mono text-xs text-white/40 text-center py-6 border border-dashed border-white/10 rounded-lg">
              No competitor data found.
            </div>
          )}
        </div>
      </motion.div>

      {/* Viral Hook Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.4 }}
        className="border border-[#FF8C00]/20 bg-[#0a0a0a] rounded-xl p-6 relative overflow-hidden shadow-[0_0_20px_rgba(255,140,0,0.1)] flex-1"
      >
        {/* Background glowing flame */}
        <div className="absolute -right-6 -top-6 opacity-[0.03] pointer-events-none">
          <Flame className="w-40 h-40 text-[#FF8C00]" />
        </div>
        
        <h3 className="text-[#FF8C00] font-mono text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2 relative z-10">
          <Zap className="w-4 h-4 text-[#FF8C00] fill-[#FF8C00] animate-pulse" /> Viral Pivot Strategy
        </h3>
        
        <div className="relative z-10 bg-[#FF8C00]/5 border border-[#FF8C00]/10 rounded-lg p-4">
          <p className="font-mono text-xs md:text-sm text-white/90 leading-relaxed italic">
            "{viralHook || "Awaiting brutally honest pivot strategy..."}"
          </p>
        </div>
      </motion.div>
    </div>
  );
}