"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useInsights } from "@/hooks/useLivingCoach";
import { cn } from "@/lib/utils";

const riskConfig = {
  low: { label: "Low Risk", color: "text-sage-600", bg: "bg-sage-100" },
  medium: { label: "Medium Risk", color: "text-sun-600", bg: "bg-sun-100" },
  high: { label: "High Risk", color: "text-coral-600", bg: "bg-coral-100" },
};

const trendIcons = { up: "📈", down: "📉", stable: "➡️" };

export function AIInsightsCard() {
  const { data: insights, isLoading } = useInsights();

  if (isLoading || !insights) return null;

  return (
    <ClayCard className="p-5 sm:p-6">
      <h3 className="mb-4 flex items-center gap-2 font-display text-lg italic text-ink">
        <span>🧠</span> AI Insights
      </h3>
      <div className="flex flex-col gap-3">
        {insights.map((insight, i) => {
          const risk = riskConfig[insight.risk];
          return (
            <motion.div
              key={insight.area}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-xl border border-sand-200 bg-white/60 p-4 shadow-[0_2px_6px_rgba(0,0,0,0.03)]"
            >
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span>{trendIcons[insight.trend]}</span>
                  <span className="text-sm font-semibold text-ink">{insight.area}</span>
                </div>
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", risk.bg, risk.color)}>
                  {risk.label}
                </span>
              </div>
              <p className="mb-2 text-sm text-stone-700">{insight.insight}</p>
              <div className="flex items-center justify-between">
                <p className="text-xs text-stone-500">💡 {insight.suggestion}</p>
                <span className="text-[10px] text-stone-400">{insight.confidence}% confidence</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </ClayCard>
  );
}
