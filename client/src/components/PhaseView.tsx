import { Phase, Innovation } from "@/data/phases";
import { InnovationCard } from "./InnovationCard";
import { Sparkles } from "lucide-react";

interface PhaseViewProps {
  phase: Phase;
  onSelectInnovation: (innovation: Innovation) => void;
}

export function PhaseView({ phase, onSelectInnovation }: PhaseViewProps) {
  return (
    <div className="w-full py-16 px-4 bg-gradient-to-b from-white via-slate-50 to-slate-100 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl -z-10 animate-float" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl -z-10 animate-float" style={{ animationDelay: "-3s" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Phase Header */}
        <div className="mb-12 animate-slide-in-down">
          <div className="flex items-start gap-4 mb-4">
            {/* Phase Number Badge */}
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold text-2xl shadow-lg shadow-indigo-500/40 transform hover:scale-110 transition-transform duration-300">
                {phase.number}
              </div>
            </div>

            {/* Phase Title and Description */}
            <div className="flex-1">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 dark:from-white dark:via-indigo-200 dark:to-white bg-clip-text text-transparent mb-2">
                {phase.title}
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                {phase.description}
              </p>
              {phase.zone && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 border border-indigo-200/50 dark:border-indigo-800/50">
                  <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                    {phase.zone}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Innovations Grid */}
        {phase.innovations.length > 0 ? (
          <div>
            {/* Section Header */}
            <div className="mb-8 animate-slide-in-up" style={{ animationDelay: "100ms" }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-sm">
                  {phase.innovations.length}
                </div>
                <h3 className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">
                  Innovation{phase.innovations.length !== 1 ? "s" : ""}
                </h3>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Explore the key solutions for this phase
              </p>
            </div>

            {/* Innovations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {phase.innovations.map((innovation, index) => (
                <InnovationCard
                  key={innovation.id}
                  innovation={innovation}
                  onSelect={onSelectInnovation}
                  index={index}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
              <Sparkles className="w-8 h-8 text-slate-400 dark:text-slate-600" />
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-lg">
              No innovations for this phase yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
