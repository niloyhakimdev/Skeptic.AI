"use client";
import { motion } from "framer-motion";
import { HelpCircle, Skull } from "lucide-react";

export default function RoastCard({ data }: { data: any }) {
  // Ensure we have an array to map over, even if data is temporarily undefined
  const points = data?.roastPoints || [];

  return (
    <div className="border border-white/5 bg-[#0a0a0a] rounded-xl p-6 relative overflow-hidden h-full shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      {/* Background Watermark */}
      <Skull className="absolute -bottom-6 -right-6 w-32 h-32 text-white/[0.02] rotate-12 pointer-events-none" />

      <div className="flex items-center gap-2 mb-6 relative z-10">
        <h3 className="text-[#FF8C00] font-mono text-sm font-bold uppercase tracking-widest">
          The Harsh Reality
        </h3>
        <HelpCircle className="w-4 h-4 text-white/30" />
      </div>

      <motion.ul 
        initial="hidden" animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
        className="space-y-4 font-mono text-white/80 leading-relaxed text-xs lg:text-sm relative z-10"
      >
        {points.map((point: string, i: number) => (
          <motion.li 
            key={i}
            variants={{
              hidden: { opacity: 0, x: -10 },
              visible: { opacity: 1, x: 0 }
            }}
            className="flex gap-3 items-start group"
          >
            <span className="text-[#FF8C00] font-bold mt-0.5 opacity-70 group-hover:opacity-100 transition-opacity">&gt;</span> 
            <span className="text-white/70 group-hover:text-white/90 transition-colors">{point}</span>
          </motion.li>
        ))}

        {points.length === 0 && (
          <div className="text-white/40 text-xs font-mono">No harsh realities found... wait, that's impossible.</div>
        )}
      </motion.ul>

      <div className="mt-8 pt-4 relative z-10 border-t border-white/5">
        <p className="font-mono text-sm text-[#FF8C00] font-bold leading-relaxed">
          Bottom line: <span className="text-white/80 font-normal">{data?.bottomLine || "You are going to fail."}</span>
        </p>
      </div>
    </div>
  );
}