"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { usePredictions } from "@/hooks/useLivingCoach";

export function PerformancePredictionCard() {
  const { data: predictions, isLoading } = usePredictions();

  if (isLoading || !predictions) return null;

  return (
    <ClayCard className="p-5 sm:p-6">
      <h3 className="mb-4 flex items-center gap-2 font-display text-lg italic text-ink">
        <span>🔮</span> Performance Predictions
      </h3>
      <div className="flex flex-col gap-3">
        {predictions.map((pred, i) => (
          <motion.div
            key={pred.metric}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="rounded-xl border border-sand-200 bg-white/60 p-4 shadow-[0_2px_6px_rgba(0,0,0,0.03)]"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-ink">{pred.metric}</span>
              <span className="rounded-full bg-sun-100 px-2.5 py-0.5 text-[10px] font-medium text-sun-700">
                {pred.estimatedWeeks} weeks
              </span>
            </div>
            <div className="mb-2 flex items-end gap-3">
              <div className="text-center">
                <p className="text-xs text-stone-500">Current</p>
                <p className="text-xl font-bold text-stone-600">{pred.currentValue}</p>
              </div>
              <motion.span
                initial={{ x: -5 }}
                animate={{ x: 5 }}
                transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
                className="mb-1 text-lg text-sun-500"
              >
                →
              </motion.span>
              <div className="text-center">
                <p className="text-xs text-stone-500">Expected</p>
                <p className="text-xl font-bold text-sun-600">{pred.predictedValue}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand-200">
                <div className="h-full rounded-full bg-sun-500 transition-all duration-500" style={{ width: `${pred.confidence}%` }} />
              </div>
              <span className="text-xs font-medium text-stone-500">{pred.confidence}% confidence</span>
            </div>
          </motion.div>
        ))}
      </div>
    </ClayCard>
  );
}
