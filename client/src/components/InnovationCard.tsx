import { Innovation } from "@/data/phases";
import { Card } from "@/components/ui/card";
import { ChevronRight, Lightbulb, Zap } from "lucide-react";
import { useState } from "react";

interface InnovationCardProps {
  innovation: Innovation;
  onSelect: (innovation: Innovation) => void;
  index?: number;
}

export function InnovationCard({ innovation, onSelect, index = 0 }: InnovationCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(innovation)}
      className={`
        group cursor-pointer transition-smooth relative overflow-hidden
        border border-slate-200/50 dark:border-slate-700/50
        bg-gradient-to-br from-white to-slate-50
        dark:from-slate-800 dark:to-slate-900
        p-6 backdrop-blur-sm
        hover:border-indigo-400/50 dark:hover:border-indigo-500/50
        ${isHovered ? "shadow-2xl shadow-indigo-500/20" : "shadow-lg"}
      `}
      style={{
        animation: `slide-in-up 0.6s ease-out ${index * 100}ms both`,
      }}
    >
      {/* Animated gradient background on hover */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10 pointer-events-none" />
      )}

      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

      <div className="relative z-10 flex items-start gap-4 mb-4">
        <div className={`
          flex-shrink-0 p-3 rounded-lg transition-smooth
          ${isHovered
            ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/40"
            : "bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 text-amber-600 dark:text-amber-400"
          }
        `}>
          <Lightbulb className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`
            font-bold text-sm leading-tight transition-smooth
            ${isHovered
              ? "text-indigo-600 dark:text-indigo-400"
              : "text-slate-900 dark:text-white"
            }
          `}>
            {innovation.name}
          </h3>
        </div>
      </div>

      <div className="relative z-10 space-y-3 mb-5">
        {/* Gap */}
        <div className="group/gap">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 opacity-70">
            Gap
          </p>
          <p className={`
            text-sm leading-relaxed transition-smooth
            ${isHovered
              ? "text-slate-700 dark:text-slate-200"
              : "text-slate-600 dark:text-slate-400"
            }
          `}>
            {innovation.gap}
          </p>
        </div>

        {/* Purpose */}
        <div className="group/purpose">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1 opacity-70">
            Purpose
          </p>
          <p className={`
            text-sm leading-relaxed transition-smooth
            ${isHovered
              ? "text-slate-700 dark:text-slate-200"
              : "text-slate-600 dark:text-slate-400"
            }
          `}>
            {innovation.purpose}
          </p>
        </div>
      </div>

      {/* Footer with CTA */}
      <div className="relative z-10 flex items-center justify-between pt-4 border-t border-slate-200/50 dark:border-slate-700/50 group-hover:border-indigo-300/50 dark:group-hover:border-indigo-500/30 transition-colors">
        <div className="flex items-center gap-2">
          <Zap className={`
            w-3.5 h-3.5 transition-smooth
            ${isHovered
              ? "text-indigo-600 dark:text-indigo-400 animate-pulse"
              : "text-slate-400 dark:text-slate-600"
            }
          `} />
          <span className={`
            text-xs font-semibold transition-smooth
            ${isHovered
              ? "text-indigo-600 dark:text-indigo-400"
              : "text-slate-500 dark:text-slate-500"
            }
          `}>
            Explore
          </span>
        </div>
        <ChevronRight className={`
          w-4 h-4 transition-smooth
          ${isHovered
            ? "text-indigo-600 dark:text-indigo-400 translate-x-1"
            : "text-slate-400 dark:text-slate-600"
          }
        `} />
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </Card>
  );
}
