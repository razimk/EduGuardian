"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useWeeklyReview } from "@/hooks/useLivingCoach";

export function WeeklyReviewCard() {
  const { data: review, isLoading } = useWeeklyReview();
  const [expanded, setExpanded] = useState(false);

  if (isLoading || !review) return null;

  const metrics = [
    { label: "Training", value: review.training },
    { label: "Nutrition", value: review.nutrition },
    { label: "Recovery", value: review.recovery },
    { label: "Consistency", value: review.consistency },
    { label: "Mindset", value: review.mindset },
  ];

  return (
    <ClayCard className="p-5 sm:p-6">
      <h3 className="mb-1 flex items-center gap-2 font-display text-lg italic text-ink">
        <span>📊</span> Coach Weekly Review
      </h3>
      <p className="mb-4 text-xs text-stone-500">{review.weekLabel}</p>

      <div className="mb-4 grid grid-cols-5 gap-2">
        {metrics.map((m) => (
          <div key={m.label} className="text-center">
            <div className="mb-1 mx-auto h-12 w-12 rounded-full bg-sun-50 flex items-center justify-center relative">
              <svg className="absolute inset-0 h-12 w-12 -rotate-90" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="18" fill="none" stroke="#F1EAD9" strokeWidth="3" />
                <circle
                  cx="24" cy="24" r="18"
                  fill="none" stroke="#C9821C" strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 18}
                  strokeDashoffset={2 * Math.PI * 18 * (1 - m.value / 100)}
                  className="transition-all duration-700"
                />
              </svg>
              <span className="text-xs font-bold text-sun-600">{m.value}%</span>
            </div>
            <p className="text-[10px] text-stone-500">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2 rounded-xl bg-sage-50/50 p-3">
        <p className="text-xs font-medium text-sage-700">🌟 Biggest Improvement</p>
        <p className="text-sm text-ink">{review.biggestImprovement}</p>
      </div>

      <div className="mt-2 space-y-2 rounded-xl bg-sun-50/50 p-3">
        <p className="text-xs font-medium text-sun-700">⚠️ Needs Attention</p>
        <p className="text-sm text-ink">{review.needsAttention}</p>
      </div>

      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setExpanded(!expanded)}
        className="mt-3 w-full rounded-xl border border-sun-200 bg-sun-50/50 py-2 text-sm font-medium text-sun-700 transition-all hover:bg-sun-100"
      >
        {expanded ? "Hide Summary" : "Show Coach Summary"}
      </motion.button>

      {expanded && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 rounded-xl bg-white/70 p-3 text-sm leading-relaxed text-stone-600"
        >
          {review.coachSummary}
        </motion.div>
      )}
    </ClayCard>
  );
}
