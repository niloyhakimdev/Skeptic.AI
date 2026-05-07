"use client";
import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { HelpCircle, Skull } from "lucide-react";

type GaugeMeterData = {
  survivalScore?: number;
  survivalText?: string;
};

export default function GaugeMeter({ data }: { data: GaugeMeterData | null }) {
  const score = Math.max(0, Math.min(100, data?.survivalScore ?? 22));
  const [animatedScore, setAnimatedScore] = useState(0);
  const viewBoxWidth = 220;
  const viewBoxHeight = 136;
  const gaugeStartX = 30;
  const gaugeEndX = 190;
  const gaugeBaseY = 108;
  const radius = (gaugeEndX - gaugeStartX) / 2;
  const circumference = Math.PI * radius; // 307.876
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const gaugePath = `M ${gaugeStartX} ${gaugeBaseY} A ${radius} ${radius} 0 0 1 ${gaugeEndX} ${gaugeBaseY}`;
  const leftLabelPosition = `${(gaugeStartX / viewBoxWidth) * 100}%`;
  const rightLabelPosition = `${(gaugeEndX / viewBoxWidth) * 100}%`;

  useEffect(() => {
    const controls = animate(0, score, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (latest) => setAnimatedScore(Math.round(latest)),
    });

    return () => controls.stop();
  }, [score]);

  // Dynamic Risk Label Logic
  let riskLabel = "CRITICAL FAILURE RISK";
  let riskColor = "#FF4500"; // Brutal Red-Orange

  if (score >= 60) {
    riskLabel = "SURVIVABLE";
    riskColor = "#22c55e"; // Green
  } else if (score >= 30) {
    riskLabel = "HIGH RISK ZONE";
    riskColor = "#FF8C00"; // Orange
  }

  return (
    <div className="border border-white/5 bg-[#0a0a0a] rounded-xl p-6 relative flex flex-col h-full shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-2 mb-6">
        <h3 className="text-[#FF8C00] font-mono text-sm font-bold uppercase tracking-widest">
          Survival Probability
        </h3>
        <HelpCircle className="w-4 h-4 text-white/30" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full">
        {/* Safe Container for Gauge */}
        <div className="relative w-full max-w-[320px] mx-auto mt-2 pb-7">
          
          <svg
            viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
            className="w-full drop-shadow-[0_0_15px_rgba(255,140,0,0.15)] overflow-visible"
          >
            {/* Background Track */}
            <path
              d={gaugePath}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="14"
              strokeLinecap="round"
            />
            {/* Foreground Track */}
            <motion.path
              d={gaugePath}
              fill="none"
              stroke="url(#gauge-gradient)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF8C00" />
                <stop offset="100%" stopColor={riskColor} />
              </linearGradient>
            </defs>
          </svg>

          {/* Centered Text exactly inside the arc's safe zone */}
          <div className="pointer-events-none absolute inset-x-0 top-[52%] flex -translate-y-1/2 flex-col items-center justify-center">
            <span className="text-6xl font-bold font-mono text-[#FF8C00] drop-shadow-[0_0_12px_rgba(255,140,0,0.5)] leading-none mb-1">
              {animatedScore}%
            </span>
            <span 
              className="text-[10px] font-mono font-bold tracking-widest uppercase bg-[#0a0a0a] px-2"
              style={{ color: riskColor }}
            >
              {riskLabel}
            </span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 text-[10px] font-mono text-white/40">
            <span
              className="absolute -translate-x-1/2"
              style={{ left: leftLabelPosition }}
            >
              {animatedScore}%
            </span>
            <span
              className="absolute -translate-x-1/2"
              style={{ left: rightLabelPosition }}
            >
              100%
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-4 mt-6 border-t border-white/5 pt-5">
        <Skull className="w-6 h-6 shrink-0 mt-0.5" style={{ color: riskColor }} />
        <p className="font-mono text-[11px] text-white/60 leading-relaxed">
          {data?.survivalText || "Your idea has a 22% chance of surviving in the market based on current data. Proceed with extreme caution."}
        </p>
      </div>
    </div>
  );
}
