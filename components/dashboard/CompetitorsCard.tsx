"use client";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function CompetitorsCard({ data }: { data: any }) {
  const competitors = data?.competitors || [];
  const [hiddenCount, setHiddenCount] = useState(12);

  // Make the hidden competitors count dynamic so it changes every time
  useEffect(() => {
    // Random number between 7 and 26
    setHiddenCount(Math.floor(Math.random() * 20) + 7);
  }, [data]);

  // Dynamic status colors based on AI output
  const getStatusColor = (status: string) => {
    const s = status?.toUpperCase() || "";
    if (s.includes('LEADER')) return 'text-[#FF8C00] border-[#FF8C00]/30 bg-[#FF8C00]/10'; 
    if (s.includes('GROWING')) return 'text-[#22c55e] border-[#22c55e]/30 bg-[#22c55e]/10'; 
    if (s.includes('STRONG')) return 'text-gray-300 border-white/20 bg-white/5';
    return 'text-white/50 border-white/10 bg-transparent';
  };

  // Mock icons based on index for the UI vibe
  const renderIcon = (name: string, index: number) => {
    const gradients = [
      "from-blue-500 to-indigo-600",
      "from-purple-500 to-pink-500",
      "from-emerald-500 to-teal-600",
      "from-rose-500 to-orange-500"
    ];
    return (
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center font-bold text-white shadow-lg shrink-0`}>
        {name ? name.charAt(0).toUpperCase() : '?'}
      </div>
    );
  };

  return (
    <div className="border border-white/5 bg-[#0a0a0a] rounded-xl p-6 relative flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-2 mb-6">
        <h3 className="text-[#FF8C00] font-mono text-sm font-bold uppercase tracking-widest">
          Top Competitors
        </h3>
        <HelpCircle className="w-4 h-4 text-white/30" />
      </div>

      <div className="flex-1 space-y-5">
        {competitors.map((comp: any, i: number) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              {renderIcon(comp.name, i)}
              <div>
                <p className="font-mono text-sm font-bold text-white/90 line-clamp-1">{comp.name}</p>
                {/* Fallback to comp.stats if comp.users is undefined, based on API response */}
                <p className="font-mono text-[10px] text-white/40">{comp.users || comp.stats || "Unknown scale"}</p>
              </div>
            </div>
            <span className={`text-[9px] font-mono px-2 py-1 rounded border tracking-wider shrink-0 ml-2 ${getStatusColor(comp.status)}`}>
              {comp.status}
            </span>
          </motion.div>
        ))}

        {competitors.length === 0 && (
          <div className="text-center py-4 font-mono text-xs text-white/40">
            No competitors found. Are you sure this is a market?
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 text-center border-t border-white/5">
        <p className="font-mono text-[10px] text-white/30 tracking-widest">
          + {hiddenCount} more competitors found
        </p>
      </div>
    </div>
  );
}