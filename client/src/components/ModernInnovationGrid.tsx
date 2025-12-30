import { Innovation } from "@/data/phases";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Lightbulb,
  Target,
  Cog,
  CheckCircle2,
  Code2,
  ArrowRight,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

interface ModernInnovationGridProps {
  innovations: Innovation[];
  onSelectInnovation: (innovation: Innovation) => void;
}

export function ModernInnovationGrid({
  innovations,
  onSelectInnovation,
}: ModernInnovationGridProps) {
  if (innovations.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 mb-4">
          <Sparkles className="w-10 h-10 text-slate-400" />
        </div>
        <p className="text-slate-500 text-lg font-medium">
          No innovations for this phase yet
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="wait">
        {innovations.map((innovation, index) => (
          <motion.div
            key={innovation.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
          >
            <Card
              onClick={() => onSelectInnovation(innovation)}
              className="
                group cursor-pointer h-full relative overflow-hidden
                border-2 border-slate-200/50
                bg-gradient-to-br from-white via-slate-50/50 to-white
                hover:border-indigo-400/50
                hover:shadow-2xl hover:shadow-indigo-500/20
                transition-all duration-300 ease-out
                hover:-translate-y-1
              "
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-500" />

              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="relative z-10 p-6">
                {/* Icon & Title */}
                <div className="flex items-start gap-4 mb-4">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="
                      flex-shrink-0 p-3 rounded-xl
                      bg-gradient-to-br from-amber-100 to-orange-100
                      group-hover:from-indigo-500 group-hover:to-purple-600
                      transition-all duration-500
                      shadow-lg group-hover:shadow-indigo-500/40
                    "
                  >
                    <Lightbulb
                      className="
                        w-6 h-6
                        text-amber-600 dark:text-amber-400
                        group-hover:text-white
                        transition-colors duration-500
                      "
                    />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg leading-tight mb-2 text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                      {innovation.name}
                    </h3>
                  </div>
                </div>

                {/* Quick info badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge
                    variant="outline"
                    className="text-xs border-red-200 bg-red-50 text-red-700"
                  >
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Gap
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-xs border-blue-200 bg-blue-50 text-blue-700"
                  >
                    <Target className="w-3 h-3 mr-1" />
                    Solution
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-xs border-purple-200 bg-purple-50 text-purple-700"
                  >
                    <Code2 className="w-3 h-3 mr-1" />
                    Tech
                  </Badge>
                </div>

                {/* Gap preview */}
                <div className="mb-3">
                  <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Problem
                  </p>
                  <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {innovation.gap}
                  </p>
                </div>

                {/* Purpose preview */}
                <div className="mb-4">
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Target className="w-3 h-3" />
                    Purpose
                  </p>
                  <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                    {innovation.purpose}
                  </p>
                </div>

                {/* CTA footer */}
                <div className="pt-4 border-t border-slate-200/50 flex items-center justify-between group-hover:border-indigo-300/50 transition-colors">
                  <span className="text-xs font-semibold text-indigo-600 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    View details
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>

              {/* Corner glow effect */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
