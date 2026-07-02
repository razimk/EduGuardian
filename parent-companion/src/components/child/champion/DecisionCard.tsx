"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useCoachDecisions } from "@/hooks/useLivingCoach";
import { cn } from "@/lib/utils";
import { DecisionItem } from "@/types";

const statusConfig = {
  on_track: { label: "On Track", color: "text-sage-600", bg: "bg-sage-100", dot: "bg-sage-500" },
  attention: { label: "Needs Attention", color: "text-sun-600", bg: "bg-sun-100", dot: "bg-sun-500" },
  critical: { label: "Critical", color: "text-coral-600", bg: "bg-coral-100", dot: "bg-coral-500" },
};

export function DecisionCard() {
  const { data: decisions, isLoading } = useCoachDecisions();

  if (isLoading || !decisions) return null;

  const items = Object.values(decisions);

  return (
    <ClayCard className="p-5 sm:p-6">
      <h3 className="mb-4 flex items-center gap-2 font-display text-lg italic text-ink">
        <span>🎯</span> Today&apos;s Decisions
      </h3>
      <div className="flex flex-col gap-3">
        {items.map((item: DecisionItem, i) => {
          const cfg = statusConfig[item.status];
          return (
            <motion.div
              key={item.area}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="rounded-xl border border-sand-200 bg-white/60 p-3 shadow-[0_2px_6px_rgba(0,0,0,0.03)]"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-semibold text-ink">{item.area}</span>
                <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-medium", cfg.bg, cfg.color)}>
                  {cfg.label}
                </span>
              </div>
              <p className="mb-2 text-sm text-stone-700">{item.decision}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={cn("h-2 w-2 rounded-full", cfg.dot)} />
                  <span className="text-xs text-stone-500">Confidence {item.confidence}%</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </ClayCard>
  );
}
