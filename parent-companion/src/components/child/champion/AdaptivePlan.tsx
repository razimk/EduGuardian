"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useAdaptivePlan } from "@/hooks/useLivingCoach";
import { cn } from "@/lib/utils";

const priorityConfig = {
  high: "border-l-sun-500 bg-sun-50/30",
  medium: "border-l-sage-500 bg-sage-50/20",
  low: "border-l-stone-300 bg-white/40",
};

export function AdaptivePlan() {
  const { data: plan, isLoading } = useAdaptivePlan();

  if (isLoading || !plan) return null;

  return (
    <ClayCard className="p-5 sm:p-6">
      <h3 className="mb-4 flex items-center gap-2 font-display text-lg italic text-ink">
        <span>📋</span> {plan.title}
      </h3>
      <div className="relative flex flex-col gap-1">
        {plan.items.map((item, i) => (
          <motion.div
            key={item.time}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
            className={cn(
              "flex items-center gap-3 rounded-xl border border-sand-200 border-l-4 px-4 py-2.5 shadow-[0_2px_6px_rgba(0,0,0,0.03)]",
              priorityConfig[item.priority]
            )}
          >
            <span className="w-14 text-xs font-medium text-stone-500">{item.time}</span>
            <span className="text-lg">{item.emoji}</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-ink">{item.label}</p>
              <p className="text-[11px] text-stone-500">{item.duration} · {item.reason}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </ClayCard>
  );
}
