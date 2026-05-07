"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

const logMessages = [
  "INITIALIZING SKEPTIC PROTOCOL v2.4.1...",
  "ESTABLISHING SECURE CONNECTION TO EXA.AI...",
  "SEARCHING NEURAL DATABASE: STARTUP FAILURES 2025-2026",
  "EXTRACTING COMPETITOR METRICS...",
  "ANALYZING WILLINGNESS-TO-PAY HURDLES...",
  "BYPASSING FOUNDER DELUSION FILTERS...",
  "FEEDING CONTEXT TO GEMINI 1.5 PRO...", // Updated model name
  "CALCULATING SURVIVAL PROBABILITY...",
  "GENERATING BRUTAL REALITY CHECK...",
  "DECRYPTING PIVOT PATHS...",
  "FINALIZING REPORT..."
];

type LogEntry = { text: string; time: string };

export default function TerminalLog() {
  const [visibleLogs, setVisibleLogs] = useState<LogEntry[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Progress through logs roughly matching an API response time (2-4 seconds)
    if (currentIndex < logMessages.length) {
      const timer = setTimeout(() => {
        const newLog = {
          text: logMessages[currentIndex],
          time: new Date().toISOString().substring(11, 23) // Timestamp is generated ONCE per log
        };
        setVisibleLogs(prev => [...prev, newLog]);
        setCurrentIndex(prev => prev + 1);
      }, Math.random() * 300 + 150); // random delay between 150ms and 450ms
      
      return () => clearTimeout(timer);
    }
  }, [currentIndex]);

  return (
    <motion.div 
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="mt-8 border border-[#FF8C00]/30 rounded-lg bg-black/60 overflow-hidden font-mono text-xs shadow-[0_0_15px_rgba(255,140,0,0.1)] w-full"
    >
      <div className="bg-black/80 px-4 py-2 border-b border-[#FF8C00]/20 flex items-center gap-2 text-[#FF8C00]/70">
        <Terminal className="w-4 h-4" />
        <span>SYSTEM.LOG</span>
      </div>
      <div className="p-4 space-y-2 max-h-[200px] overflow-y-auto flex flex-col justify-end">
        {visibleLogs.map((log, index) => {
          const isLast = index === visibleLogs.length - 1;
          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex gap-3 ${isLast ? 'text-[#FF8C00]' : 'text-white/40'}`}
            >
              <span className="opacity-50 shrink-0">{`[${log.time}]`}</span>
              <span className={isLast ? 'animate-pulse' : ''}>
                &gt; {log.text}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}