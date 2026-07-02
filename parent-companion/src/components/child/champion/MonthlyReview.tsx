"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useMonthlyReview } from "@/hooks/useLivingCoach";

export function MonthlyReviewCard() {
  const { data: review, isLoading } = useMonthlyReview();

  if (isLoading || !review) return null;

  return (
    <ClayCard className="p-5 sm:p-6">
      <div className="mb-1 flex items-center gap-2">
        <span className="text-lg">📅</span>
        <h3 className="font-display text-lg italic text-ink">Monthly Progress</h3>
      </div>
      <p className="mb-3 text-xs text-stone-500">{review.monthLabel}</p>

      <div className="mb-4 rounded-xl bg-white/70 p-4 text-sm leading-relaxed text-stone-600 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
        <p>{review.narrative}</p>
      </div>

      <div className="mb-3">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sage-600">Improvements</p>
        {review.improvements.map((imp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="mb-1 flex items-center gap-2 rounded-lg bg-sage-50/50 px-3 py-2 text-sm text-sage-700"
          >
            <span>📈</span> {imp}
          </motion.div>
        ))}
      </div>

      <div className="mb-3">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sun-600">Declines</p>
        {review.declines.map((dec, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="mb-1 flex items-center gap-2 rounded-lg bg-sun-50/50 px-3 py-2 text-sm text-sun-700"
          >
            <span>📉</span> {dec}
          </motion.div>
        ))}
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sun-600">Next Month Focus</p>
        <div className="flex flex-wrap gap-2">
          {review.nextMonthFocus.map((f, i) => (
            <span key={i} className="rounded-full border border-sun-200 bg-sun-50/50 px-3 py-1 text-xs font-medium text-sun-700">
              🎯 {f}
            </span>
          ))}
        </div>
      </div>
    </ClayCard>
  );
}
