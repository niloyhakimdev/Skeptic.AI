"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "@/components/sidebar/Sidebar";
import TopNav from "@/components/dashboard/TopNav";
import IdeaInput from "@/components/dashboard/IdeaInput";
import TerminalLog from "@/components/shared/TerminalLog";

// We will build these 5 components next
import GaugeMeter from "@/components/dashboard/GaugeMeter";
import RoastCard from "@/components/dashboard/RoastCard";
import CompetitorsCard from "@/components/dashboard/CompetitorsCard";
import PivotPathsCard from "@/components/dashboard/PivotPathsCard";
import ViralPotentialCard from "@/components/dashboard/ViralPotentialCard";

export default function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [roastData, setRoastData] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleRoast = async (payload: { idea: string, audience: string, price: string }) => {
    setLoading(true);
    setRoastData(null);
    
    try {
      // Combine the payload to give the AI full context
      const fullIdeaContext = `
        Idea: ${payload.idea}
        Target Audience: ${payload.audience || "Not specified"}
        Pricing/Monetization: ${payload.price || "Not specified"}
      `;

      // Call our real Brutality Engine API
      const response = await fetch('/api/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idea: fullIdeaContext }),
      });

      if (!response.ok) {
        throw new Error("Failed to validate idea");
      }

      // Get the strict JSON response from Gemini
      const rawData = await response.json();

      // Map the API response to exactly match what our UI cards expect
      const formattedData = {
        survivalScore: rawData.survivalScore,
        survivalText: rawData.survivalText,
        roastPoints: rawData.harshReality,
        bottomLine: rawData.harshReality[rawData.harshReality.length - 1] || "This is a tough path.",
        competitors: rawData.competitors.map((c: any) => ({
          name: c.name,
          users: c.stats, // API gives 'stats', UI expects 'users'
          status: c.status
        })),
        pivots: rawData.pivotPaths.map((p: any, idx: number) => ({
          id: idx + 1,
          title: p.title,
          desc: p.description,
          tag: p.match >= 80 ? "STRONGER" : "PIVOT" // Generate a tag based on AI's match score
        })),
        // If API returns 1-10, multiply by 10 for percentage. If it returns 1-100, keep it.
        viralScore: rawData.viralPotential <= 10 ? rawData.viralPotential * 10 : rawData.viralPotential,
        viralText: rawData.viralText
      };

      setRoastData(formattedData);

    } catch (error) {
      console.error("Roast Engine Error:", error);
      // Fallback data just in case the API rate limits or fails during demo
      setRoastData({
        survivalScore: 5,
        survivalText: "API Error or Timeout. But let's be honest, your idea probably had a 5% survival rate anyway.",
        roastPoints: ["The AI refused to process this.", "Try again later."],
        bottomLine: "System Failure.",
        competitors: [],
        pivots: [],
        viralScore: 0,
        viralText: "Error 500: Brutality Engine overloaded."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#050505] text-white overflow-hidden relative">
      <div className="scanline"></div>
      
      <div className="md:hidden flex items-center justify-between p-4 border-b border-white/10 z-50 bg-[#050505]">
        <div className="flex items-center gap-2">
          <h1 className="font-mono text-[#FF8C00] font-bold tracking-widest text-lg">SKEPTIC.AI</h1>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-[#FF8C00]">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div className={`fixed md:static inset-y-0 left-0 z-40 transform ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-300 ease-in-out bg-[#050505] md:bg-transparent h-screen`}>
        <Sidebar />
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}
      
      <main className="flex-1 relative overflow-y-auto h-[calc(100vh-60px)] md:h-screen w-full flex flex-col items-center">
        <TopNav />
        
        {/* Main Content Wrapper - centered perfectly */}
        <div className="w-full max-w-[1100px] px-4 md:px-10 pt-16 md:pt-12 pb-20">
          
          <div className="mb-8 md:mb-12 relative flex flex-col items-center justify-center text-center w-full">
            <h1 className="font-mono text-4xl md:text-5xl text-[#FF8C00] font-bold tracking-widest mb-3 drop-shadow-[0_0_15px_rgba(255,140,0,0.4)]">
              SKEPTIC.AI
            </h1>
            <p className="font-mono text-[10px] md:text-xs text-white/50 tracking-widest uppercase">
              Because your <span className="text-white font-bold">friends</span> won't tell you your idea sucks.
            </p>
          </div>

          <IdeaInput onSubmit={handleRoast} disabled={loading} />

          {loading && <TerminalLog />}

          {roastData && !loading && (
            <div className="mt-10 flex flex-col gap-6">
              {/* TOP ROW: 3 Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <GaugeMeter data={roastData} />
                <RoastCard data={roastData} />
                <CompetitorsCard data={roastData} />
              </div>
              
              {/* BOTTOM ROW: 2 Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <PivotPathsCard data={roastData} />
                </div>
                <div className="lg:col-span-1">
                  <ViralPotentialCard data={roastData} />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}