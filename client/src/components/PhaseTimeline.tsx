import { Phase } from "@/data/phases";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

interface PhaseTimelineProps {
  phases: Phase[];
  selectedPhaseId: string | null;
  onSelectPhase: (phaseId: string) => void;
}

export function PhaseTimeline({
  phases,
  selectedPhaseId,
  onSelectPhase,
}: PhaseTimelineProps) {
  const [hoveredPhaseId, setHoveredPhaseId] = useState<string | null>(null);

  return (
    <div className="w-full bg-gradient-to-b from-slate-50 via-slate-50 to-slate-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 py-12 px-4 border-b border-slate-200/50 dark:border-slate-700/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 animate-slide-in-down">
          <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2 opacity-70">
            ✨ Interactive Timeline
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Navigate through the AI-regulated drug lifecycle
          </p>
        </div>

        {/* Desktop: Horizontal timeline */}
        <div className="hidden md:block overflow-x-auto pb-4">
          <div className="flex items-center gap-3 min-w-max">
            {phases.map((phase, index) => {
              const isSelected = selectedPhaseId === phase.id;
              const isHovered = hoveredPhaseId === phase.id;

              return (
                <div key={phase.id} className="flex items-center gap-3">
                  <button
                    onMouseEnter={() => setHoveredPhaseId(phase.id)}
                    onMouseLeave={() => setHoveredPhaseId(null)}
                    onClick={() => onSelectPhase(phase.id)}
                    className={`
                      relative px-5 py-3 rounded-xl font-semibold text-sm
                      transition-smooth group flex items-center gap-2
                      whitespace-nowrap overflow-hidden
                      ${
                        isSelected
                          ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/40 scale-105"
                          : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500"
                      }
                    `}
                  >
                    {/* Animated background glow on hover */}
                    {(isHovered || isSelected) && (
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-xl -z-10 animate-pulse" />
                    )}

                    <span className={`font-bold text-base transition-smooth ${isSelected ? "scale-110" : ""}`}>
                      {phase.number}
                    </span>
                    <span className="hidden lg:inline">{phase.title}</span>

                    {/* Animated underline */}
                    {isSelected && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-400 to-purple-400 animate-pulse" />
                    )}
                  </button>

                  {index < phases.length - 1 && (
                    <ChevronRight
                      className={`w-5 h-5 flex-shrink-0 transition-smooth ${
                        isSelected
                          ? "text-indigo-600 dark:text-indigo-400"
                          : "text-slate-300 dark:text-slate-600"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile: Vertical timeline */}
        <div className="md:hidden space-y-3">
          {phases.map((phase, index) => {
            const isSelected = selectedPhaseId === phase.id;

            return (
              <div key={phase.id} className="animate-slide-in-up" style={{ animationDelay: `${index * 50}ms` }}>
                <button
                  onClick={() => onSelectPhase(phase.id)}
                  className={`
                    w-full px-4 py-4 rounded-xl font-semibold text-sm
                    transition-smooth text-left relative overflow-hidden
                    group
                    ${
                      isSelected
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/40"
                        : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                    }
                  `}
                >
                  {/* Animated background */}
                  {isSelected && (
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-xl -z-10 animate-pulse" />
                  )}

                  <div className="flex items-center gap-3">
                    <span className={`font-bold text-lg transition-smooth ${isSelected ? "scale-110" : ""}`}>
                      Phase {phase.number}
                    </span>
                    <span className="text-xs flex-1 truncate">{phase.title}</span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
