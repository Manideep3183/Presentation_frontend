import { Phase } from "@/data/phases";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, ChevronRight } from "lucide-react";

interface ModernPhaseNavigationProps {
  phases: Phase[];
  currentPhaseIndex: number;
  onSelectPhase: (index: number) => void;
}

export function ModernPhaseNavigation({
  phases,
  currentPhaseIndex,
  onSelectPhase,
}: ModernPhaseNavigationProps) {
  return (
    <div className="w-full py-12 px-4 bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3"
          >
            AI-Regulated Drug Lifecycle
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            Navigate through {phases.length} phases from clinical trials to post-market surveillance
          </motion.p>
        </div>

        {/* Phase timeline - vertical on mobile, horizontal on desktop */}
        <div className="relative">
          {/* Desktop: Horizontal flow */}
          <div className="hidden lg:flex items-start justify-between gap-4">
            {phases.map((phase, index) => {
              const isActive = index === currentPhaseIndex;
              const isCompleted = index < currentPhaseIndex;
              const isUpcoming = index > currentPhaseIndex;

              return (
                <div key={phase.id} className="flex items-center flex-1">
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => onSelectPhase(index)}
                    className={`
                      relative w-full group
                      ${isActive ? "z-20" : "z-10"}
                    `}
                  >
                    {/* Connection line */}
                    {index < phases.length - 1 && (
                      <div className="absolute top-8 left-1/2 w-full h-0.5 -z-10">
                        <div
                          className={`h-full transition-all duration-700 ${
                            isCompleted
                              ? "bg-gradient-to-r from-indigo-500 to-purple-500"
                              : "bg-slate-200 dark:bg-slate-700"
                          }`}
                        />
                      </div>
                    )}

                    {/* Phase circle */}
                    <div className="flex flex-col items-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className={`
                          w-16 h-16 rounded-2xl flex items-center justify-center mb-3
                          transition-all duration-300 shadow-lg
                          ${
                            isActive
                              ? "bg-gradient-to-br from-indigo-600 to-purple-600 shadow-indigo-500/50 scale-110"
                              : isCompleted
                              ? "bg-gradient-to-br from-green-500 to-emerald-500 shadow-green-500/30"
                              : "bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 group-hover:border-indigo-400 dark:group-hover:border-indigo-500"
                          }
                        `}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-8 h-8 text-white" />
                        ) : (
                          <span
                            className={`text-2xl font-bold ${
                              isActive
                                ? "text-white"
                                : "text-slate-600 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                            }`}
                          >
                            {phase.number}
                          </span>
                        )}
                      </motion.div>

                      {/* Phase title */}
                      <div className="text-center max-w-32">
                        <p
                          className={`text-xs font-bold mb-1 transition-colors ${
                            isActive
                              ? "text-indigo-600 dark:text-indigo-400"
                              : "text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          Phase {phase.number}
                        </p>
                        <p
                          className={`text-[10px] leading-tight ${
                            isActive
                              ? "text-slate-900 dark:text-white font-semibold"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {phase.title.split("–")[0].trim()}
                        </p>
                      </div>

                      {/* Active indicator */}
                      {isActive && (
                        <motion.div
                          layoutId="activePhase"
                          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-indigo-600"
                        />
                      )}
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>

          {/* Mobile: Vertical list */}
          <div className="lg:hidden space-y-4">
            {phases.map((phase, index) => {
              const isActive = index === currentPhaseIndex;
              const isCompleted = index < currentPhaseIndex;

              return (
                <motion.button
                  key={phase.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => onSelectPhase(index)}
                  className={`
                    w-full p-4 rounded-xl flex items-center gap-4
                    transition-all duration-300
                    ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/30"
                        : isCompleted
                        ? "bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800"
                        : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500"
                    }
                  `}
                >
                  <div
                    className={`
                      w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0
                      ${
                        isActive
                          ? "bg-white/20"
                          : isCompleted
                          ? "bg-green-100 dark:bg-green-900/50"
                          : "bg-slate-100 dark:bg-slate-700"
                      }
                    `}
                  >
                    {isCompleted ? (
                      <CheckCircle2
                        className={`w-6 h-6 ${
                          isActive ? "text-white" : "text-green-600 dark:text-green-400"
                        }`}
                      />
                    ) : (
                      <span
                        className={`text-xl font-bold ${
                          isActive
                            ? "text-white"
                            : "text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {phase.number}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 text-left">
                    <p
                      className={`text-sm font-bold mb-0.5 ${
                        isActive ? "text-white" : "text-slate-900 dark:text-white"
                      }`}
                    >
                      {phase.title}
                    </p>
                    <p
                      className={`text-xs ${
                        isActive
                          ? "text-white/80"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {phase.innovations.length} innovation
                      {phase.innovations.length !== 1 ? "s" : ""}
                    </p>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 ${
                      isActive ? "text-white" : "text-slate-400"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
