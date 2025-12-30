import { Innovation, Phase } from "@/data/phases";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Code2,
  CheckCircle2,
  Zap,
  Target,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  Cog,
  Database,
  Network,
} from "lucide-react";

interface InnovationDetailProps {
  innovation: Innovation | null;
  phase: Phase | null;
  isOpen: boolean;
  onClose: () => void;
}

export function InnovationDetail({
  innovation,
  phase,
  isOpen,
  onClose,
}: InnovationDetailProps) {
  if (!innovation || !phase) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-hidden bg-gradient-to-br from-white via-slate-50/50 to-indigo-50/20 border-2 border-slate-200/50 backdrop-blur-xl">
        {/* Animated gradient accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-gradient" />

        {/* Floating orbs background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-400/10 to-purple-400/10 rounded-full blur-3xl -z-10 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: "1s" }} />

        <ScrollArea className="max-h-[95vh]">
          <div className="relative z-10">
            {/* Header Section */}
            <DialogHeader className="p-8 pb-6 space-y-4 border-b border-slate-200/50 bg-gradient-to-r from-indigo-50/50 to-purple-50/50">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  {/* Icon + Title */}
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="flex-shrink-0 p-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/40"
                    >
                      <Lightbulb className="w-8 h-8" />
                    </motion.div>
                    <div className="flex-1">
                      <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 mb-2 leading-tight">
                        {innovation.name}
                      </DialogTitle>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-0 px-3 py-1">
                          Phase {phase.number}
                        </Badge>
                        {phase.zone && (
                          <Badge variant="outline" className="border-slate-300 dark:border-slate-600 bg-white/50 dark:bg-slate-800/50 px-3 py-1">
                            {phase.zone}
                          </Badge>
                        )}
                        <Badge variant="outline" className="border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 px-3 py-1">
                          <Sparkles className="w-3 h-3 mr-1" />
                          Innovation
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </DialogHeader>

            {/* Content Section */}
            <div className="p-8 space-y-8">
              <AnimatePresence mode="wait">
                {/* Gap Section */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-red-100 to-rose-100 dark:from-red-950/30 dark:to-rose-950/30">
                      <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                        The Problem / Gap
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        What challenge does this address?
                      </p>
                    </div>
                  </div>
                  <div className="ml-16 p-5 rounded-xl bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/10 dark:to-rose-950/10 border-2 border-red-200/50 dark:border-red-900/30 hover:border-red-300 dark:hover:border-red-800 transition-all shadow-sm hover:shadow-md">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base">
                      {innovation.gap}
                    </p>
                  </div>
                </motion.div>

                <Separator className="my-6" />

                {/* Purpose Section */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-950/30 dark:to-cyan-950/30">
                      <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                        Purpose & Goal
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Why does this innovation exist?
                      </p>
                    </div>
                  </div>
                  <div className="ml-16 p-5 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/10 dark:to-cyan-950/10 border-2 border-blue-200/50 dark:border-blue-900/30 hover:border-blue-300 dark:hover:border-blue-800 transition-all shadow-sm hover:shadow-md">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base">
                      {innovation.purpose}
                    </p>
                  </div>
                </motion.div>

                <Separator className="my-6" />

                {/* How It Works Section */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-purple-100 to-fuchsia-100 dark:from-purple-950/30 dark:to-fuchsia-950/30">
                      <Cog className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                        How It Works
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        The technical approach and workflow
                      </p>
                    </div>
                  </div>
                  <div className="ml-16 p-5 rounded-xl bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-purple-950/10 dark:to-fuchsia-950/10 border-2 border-purple-200/50 dark:border-purple-900/30 hover:border-purple-300 dark:hover:border-purple-800 transition-all shadow-sm hover:shadow-md">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base">
                      {innovation.howItWorks}
                    </p>
                  </div>
                </motion.div>

                <Separator className="my-6" />

                {/* Key Use Cases Section */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="group"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-950/30 dark:to-emerald-950/30">
                      <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                        Key Use Cases
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Real-world applications and scenarios
                      </p>
                    </div>
                  </div>
                  <div className="ml-16 space-y-3">
                    {innovation.keyUseCases.map((useCase, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/10 dark:to-emerald-950/10 border-2 border-green-200/50 dark:border-green-900/30 hover:border-green-300 dark:hover:border-green-800 transition-all hover:shadow-md group/item"
                      >
                        <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                        <span className="text-slate-700 dark:text-slate-300 text-base leading-relaxed">
                          {useCase}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <Separator className="my-6" />

                {/* Implementation Section - HIGHLIGHTED */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                  className="relative group overflow-hidden"
                >
                  {/* Animated gradient background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative border-l-4 border-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 p-6 rounded-2xl bg-gradient-to-br from-indigo-50/80 via-purple-50/80 to-pink-50/80 dark:from-indigo-950/40 dark:via-purple-950/40 dark:to-pink-950/40 border-2 border-indigo-200/50 dark:border-indigo-800/50 backdrop-blur-sm hover:shadow-2xl hover:shadow-indigo-500/20 transition-all duration-500">
                    <div className="flex items-start gap-4 mb-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/40"
                      >
                        <Code2 className="w-6 h-6" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-bold text-indigo-900 dark:text-indigo-100 uppercase tracking-widest flex items-center gap-2 mb-1">
                          <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                          Implementation Details
                        </h3>
                        <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                          Technical stack and architecture
                        </p>
                      </div>
                    </div>

                    <div className="ml-0 p-5 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-indigo-200/50 dark:border-indigo-800/50 backdrop-blur-sm">
                      <p className="text-indigo-900 dark:text-indigo-100 leading-relaxed text-base font-medium">
                        {innovation.implementationSimple}
                      </p>
                    </div>

                    {/* Tech icons decoration */}
                    <div className="flex items-center gap-3 mt-4 justify-end opacity-40 group-hover:opacity-70 transition-opacity">
                      <Database className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <Network className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      <Zap className="w-4 h-4 text-pink-600 dark:text-pink-400" />
                    </div>

                    {/* Animated accent sparkles */}
                    <div className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse" />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

