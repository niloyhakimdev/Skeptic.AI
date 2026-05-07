"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Target, DollarSign, ArrowRight } from "lucide-react";

export default function CommandPalette() {
  const [idea, setIdea] = useState("");
  const [audience, setAudience] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Validating:", { idea, audience, price });
    // AI Streaming Logic next
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-full max-w-2xl bg-[#111116]/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(249,115,22,0.15)] relative"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/40">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-orange-500" />
          <span className="font-mono text-xs tracking-widest text-orange-500/80 uppercase">Skeptic.ai // Protocol_Active</span>
        </div>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
        
        <div className="group relative bg-black/40 border border-white/5 rounded-xl transition-all focus-within:border-orange-500/50 focus-within:bg-black/60">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <Target className="w-5 h-5 text-white/30 group-focus-within:text-orange-500 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="What is the idea? (e.g. AI Podcast Summarizer)"
            className="w-full bg-transparent text-white/90 placeholder:text-white/30 px-12 py-4 focus:outline-none font-mono text-sm"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            required
          />
        </div>

        <div className="group relative bg-black/40 border border-white/5 rounded-xl transition-all focus-within:border-orange-500/50 focus-within:bg-black/60">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <Terminal className="w-5 h-5 text-white/30 group-focus-within:text-orange-500 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Target audience? (e.g. Busy tech bros)"
            className="w-full bg-transparent text-white/90 placeholder:text-white/30 px-12 py-4 focus:outline-none font-mono text-sm"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            required
          />
        </div>

        <div className="group relative bg-black/40 border border-white/5 rounded-xl transition-all focus-within:border-orange-500/50 focus-within:bg-black/60">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <DollarSign className="w-5 h-5 text-white/30 group-focus-within:text-orange-500 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Planned price? (e.g. $10/mo)"
            className="w-full bg-transparent text-white/90 placeholder:text-white/30 px-12 py-4 focus:outline-none font-mono text-sm"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="mt-2 group relative w-full overflow-hidden bg-orange-500 hover:bg-orange-600 text-black font-bold py-4 rounded-xl transition-all"
        >
          <div className="flex items-center justify-center gap-2 relative z-10">
            <span>INITIATE BRUTALITY ENGINE</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      </form>
    </motion.div>
  );
}