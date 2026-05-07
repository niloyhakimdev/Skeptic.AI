"use client";
import { motion } from "framer-motion";
import { Flame, HelpCircle } from "lucide-react";

export default function ViralPotentialCard({ data }: { data: any }) {
  const score = data?.viralScore ?? 18; // Default to 18 if undefined

  // Dynamic Label & Color Logic
  let label = "DEAD ON ARRIVAL";
  let colorClass = "text-[#FF4500]"; // Deep Red
  let iconColor = "text-[#FF4500]";
  let shadowClass = "drop-shadow-[0_0_15px_rgba(255,69,0,0.8)]";

  if (score >= 75) {
    label = "HIGH VIRAL POTENTIAL";
    colorClass = "text-[#22c55e]"; // Green
    iconColor = "text-[#FF8C00]"; // Keep flame orange but bright
    shadowClass = "drop-shadow-[0_0_25px_rgba(255,140,0,1)]";
  } else if (score >= 40) {
    label = "MODERATE TRACTION";
    colorClass = "text-[#FF8C00]"; // Orange
    iconColor = "text-[#FF8C00]";
    shadowClass = "drop-shadow-[0_0_15px_rgba(255,140,0,0.8)]";
  } else {
    // For low scores (< 40), let's make the flame look weak
    shadowClass = "drop-shadow-[0_0_5px_rgba(255,69,0,0.4)]"; 
  }

  return (
    <div className="border border-white/5 bg-[#0a0a0a] rounded-xl p-6 relative overflow-hidden h-full shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-2 mb-6 relative z-10">
        <h3 className="text-[#FF8C00] font-mono text-sm font-bold uppercase tracking-widest">
          Viral Potential
        </h3>
        <HelpCircle className="w-4 h-4 text-white/30" />
      </div>

      <div className="flex items-center gap-6 relative z-10">
        <div className="relative">
          <Flame className={`w-16 h-16 ${iconColor} ${shadowClass} animate-pulse`} />
        </div>
        
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1">
            <span className={`text-4xl font-bold font-mono ${iconColor}`}>{score}</span>
            <span className="text-sm font-mono text-white/40">/100</span>
          </div>
          <span className={`text-[10px] font-mono font-bold tracking-wider uppercase mt-1 ${colorClass}`}>
            {label}
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 relative z-10">
        <p className="font-mono text-xs text-white/60 leading-relaxed">
          {data?.viralText || "Zero viral loop; gym bros do not share their secret tools."}
        </p>
      </div>
    </div>
  );
}