"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Loader2 } from "lucide-react";

export default function IdeaInput({ onSubmit, disabled }: { onSubmit: any, disabled: boolean }) {
  const [idea, setIdea] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [idea]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (idea.trim()) {
      onSubmit({ idea, audience: "Extract from idea", price: "Extract from idea" });
    }
  };

  return (
    <div className={`border border-[#FF8C00]/40 rounded-xl p-6 bg-[#0a0a0a] shadow-[0_0_15px_rgba(255,140,0,0.1)] relative group focus-within:border-[#FF8C00] focus-within:shadow-[0_0_25px_rgba(255,140,0,0.15)] transition-all ${disabled ? 'opacity-70 pointer-events-none' : ''}`}>
      <div className="flex gap-4">
        <span className="font-mono text-[#FF8C00] font-bold text-2xl mt-1 animate-pulse">&gt;_</span>
        
        <div className="flex-1 flex flex-col">
          <textarea
            ref={textareaRef}
            className="w-full bg-transparent border-none text-white/90 text-lg focus:outline-none resize-none placeholder:text-white/30 font-mono min-h-[60px] overflow-hidden"
            placeholder="Describe your billion-dollar idea..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            spellCheck={false}
          />
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mt-4 pt-4 border-t border-white/5">
            <p className="font-mono text-xs text-white/40 mb-4 sm:mb-0">
              Be specific. Include your target audience and pricing.
            </p>
            
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <div className="hidden sm:flex items-center gap-1 font-mono text-[10px] text-white/30 border border-white/10 px-2 py-1 rounded bg-white/5">
                <span>⌘</span> + <span>ENTER</span>
              </div>
              
              <button
                onClick={handleSubmit}
                disabled={disabled || !idea.trim()}
                className="flex items-center gap-2 px-5 py-2 border border-[#FF8C00] text-[#FF8C00] font-mono text-sm rounded-md hover:bg-[#FF8C00] hover:text-[#0a0a0a] transition-all disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-[#FF8C00] group/btn"
              >
                {disabled ? (
                  <>
                    Roasting... <Loader2 className="w-3 h-3 animate-spin" />
                  </>
                ) : (
                  <>
                    Submit for Roasting <Send className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}