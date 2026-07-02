"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useCoachTimeline } from "@/hooks/useLivingCoach";
import { cn } from "@/lib/utils";

const typeStyles = {
  positive: "border-sage-300 bg-sage-50/30",
  negative: "border-sun-300 bg-sun-50/30",
  neutral: "border-sand-300 bg-white/50",
};

const typeIcons = {
  positive: "📈",
  negative: "⚠️",
  neutral: "📌",
};

export function CoachTimeline() {
  const { data: timeline, isLoading } = useCoachTimeline();

  if (isLoading || !timeline) return null;

  return (
    <ClayCard className="p-5 sm:p-6">
      <h3 className="mb-4 flex items-center gap-2 font-display text-lg italic text-ink">
        <span>📅</span> Coach Timeline
      </h3>
      <div className="relative">
        <div className="absolute left-[18px] top-2 h-[calc(100%-16px)] w-0.5 bg-sand-200" />
        <div className="flex flex-col gap-3">
          {timeline.map((event, i) => (
            <motion.div
              key={event.day}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className={cn(
                "relative ml-9 rounded-xl border-l-4 px-4 py-3 shadow-[0_2px_6px_rgba(0,0,0,0.03)]",
                typeStyles[event.type]
              )}
            >
              <span className="absolute -left-7 top-3 text-base">{typeIcons[event.type]}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-sun-600">{event.day}</span>
                <span className="text-xs text-stone-400">—</span>
                <p className="text-sm text-ink">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </ClayCard>
  );
}
