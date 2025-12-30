import { useEffect, useState, useMemo } from "react";
import { phases } from "@/data/phases";
import { Innovation, Phase } from "@/data/phases";
import { InnovationDetail } from "@/components/InnovationDetail";
import { InnovationCommandPalette } from "@/components/InnovationCommandPalette";
import { ModernPhaseNavigation } from "@/components/ModernPhaseNavigation";
import { ModernInnovationGrid } from "@/components/ModernInnovationGrid";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { motion } from "framer-motion";
import { BookOpen, ChevronRight, ChevronLeft, Sparkles, Zap, Network } from "lucide-react";

export default function Home() {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string | null>(phases[0].id);
  const [selectedInnovation, setSelectedInnovation] = useState<Innovation | null>(null);
  const [storyPhaseIndex, setStoryPhaseIndex] = useState(0);
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  const selectedPhase = useMemo(
    () => phases.find((p) => p.id === selectedPhaseId) || phases[0],
    [selectedPhaseId]
  );

  const handleSelectPhaseByIndex = (index: number) => {
    setStoryPhaseIndex(index);
    setSelectedPhaseId(phases[index].id);
  };

  const handleNextPhase = () => {
    if (storyPhaseIndex < phases.length - 1) {
      const nextIndex = storyPhaseIndex + 1;
      handleSelectPhaseByIndex(nextIndex);
    }
  };

  const handlePrevPhase = () => {
    if (storyPhaseIndex > 0) {
      const prevIndex = storyPhaseIndex - 1;
      handleSelectPhaseByIndex(prevIndex);
    }
  };

  // Keyboard shortcut: Ctrl+K / Cmd+K to open innovation search
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsCommandOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 pb-28">
      {/* Modern Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/50 shadow-lg shadow-slate-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo & Branding */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl blur-lg opacity-40 animate-pulse" />
                <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/40">
                  <Zap className="w-7 h-7" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Slickbit Custom Gem
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
                  <Network className="w-3 h-3" />
                  AI-Regulated Drug Lifecycle Platform
                </p>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 border border-indigo-200/50 dark:border-indigo-800/50 shadow-sm">
                <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  Interactive Presentation
                </span>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsCommandOpen(true)}
                className="hidden md:inline-flex items-center gap-2 rounded-full border-slate-200 dark:border-slate-600 bg-white/80 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all shadow-sm hover:shadow-md"
              >
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span className="text-xs font-medium">Quick Jump</span>
                <KbdGroup className="ml-1 hidden lg:inline-flex">
                  <Kbd>Ctrl</Kbd>
                  <span>+</span>
                  <Kbd>K</Kbd>
                </KbdGroup>
              </Button>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Phase Navigation */}
        <ModernPhaseNavigation
          phases={phases}
          currentPhaseIndex={storyPhaseIndex}
          onSelectPhase={handleSelectPhaseByIndex}
        />

        {/* Phase Content */}
        <div className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Phase Header */}
            <motion.div
              key={selectedPhase.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <div className="flex items-start gap-6 mb-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold text-3xl shadow-2xl shadow-indigo-500/40">
                    {selectedPhase.number}
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent mb-3 leading-tight">
                    {selectedPhase.title}
                  </h2>
                  <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-4">
                    {selectedPhase.description}
                  </p>
                  {selectedPhase.zone && (
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 border border-indigo-200/50 dark:border-indigo-800/50 shadow-sm">
                      <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                        {selectedPhase.zone}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Innovations Grid */}
            <motion.div
              key={`innovations-${selectedPhase.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold shadow-lg shadow-indigo-500/30">
                    {selectedPhase.innovations.length}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Innovation{selectedPhase.innovations.length !== 1 ? "s" : ""} in this Phase
                  </h3>
                </div>
                <p className="text-slate-600">
                  Click any card to explore detailed implementation and use cases
                </p>
              </div>

              <ModernInnovationGrid
                innovations={selectedPhase.innovations}
                onSelectInnovation={(innovation) => setSelectedInnovation(innovation)}
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Navigation - Fixed at bottom, always visible */}
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-white via-slate-50 to-white border-t border-slate-200/50 py-6 px-4 backdrop-blur-xl shadow-[0_-4px_24px_rgba(0,0,0,0.1)]">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <Button
              onClick={handlePrevPhase}
              disabled={storyPhaseIndex === 0}
              variant={storyPhaseIndex === 0 ? "outline" : "default"}
              size="lg"
              className={`
                flex items-center gap-2 rounded-full px-6 transition-all
                ${
                  storyPhaseIndex === 0
                    ? "opacity-40 cursor-not-allowed"
                    : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5"
                }
              `}
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="font-semibold">Previous Phase</span>
            </Button>

            <div className="text-center flex-1 hidden sm:block">
              <p className="text-sm font-semibold text-slate-700">
                Phase {selectedPhase.number} of {phases.length}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {selectedPhase.title.split("–")[0].trim()}
              </p>
            </div>

            <Button
              onClick={handleNextPhase}
              disabled={storyPhaseIndex === phases.length - 1}
              size="lg"
              className={`
                flex items-center gap-2 rounded-full px-6 transition-all
                ${
                  storyPhaseIndex === phases.length - 1
                    ? "opacity-40 cursor-not-allowed bg-slate-200"
                    : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5"
                }
              `}
            >
              <span className="font-semibold">Next Phase</span>
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </main>

      {/* Innovation Detail Modal */}
      <InnovationDetail
        innovation={selectedInnovation}
        phase={selectedPhase}
        isOpen={selectedInnovation !== null}
        onClose={() => setSelectedInnovation(null)}
      />

      {/* Global innovation search (command palette) */}
      <InnovationCommandPalette
        open={isCommandOpen}
        onOpenChange={setIsCommandOpen}
        onSelectInnovation={(phaseId, innovation) => {
          setSelectedPhaseId(phaseId);
          const index = phases.findIndex((p) => p.id === phaseId);
          if (index >= 0) {
            setStoryPhaseIndex(index);
          }
          setSelectedInnovation(innovation);
        }}
      />
    </div>
  );
}
