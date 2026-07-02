"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useSmartMissions } from "@/hooks/useLivingCoach";

export function SmartMissions() {
  const { data: missions, isLoading } = useSmartMissions();

  if (isLoading || !missions) return null;

  return (
    <ClayCard className="p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-lg italic text-ink">
          <span>🤖</span> AI Generated Missions
        </h3>
        <span className="rounded-full bg-sun-100 px-3 py-1 text-[10px] font-medium text-sun-700">
          Adaptive
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {missions.map((mission, i) => (
          <motion.div
            key={mission.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className="rounded-xl border border-sun-200 bg-gradient-to-r from-sun-50/30 to-white p-4 shadow-[0_2px_6px_rgba(0,0,0,0.03)]"
          >
            <div className="mb-1 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">{mission.emoji}</span>
                <span className="text-sm font-semibold text-ink">{mission.title}</span>
              </div>
              <span className="rounded-full bg-sun-100 px-2 py-0.5 text-[10px] font-medium text-sun-700">
                +{mission.xp} XP
              </span>
            </div>
            <p className="mb-1 ml-9 text-xs text-stone-500">{mission.description}</p>
            <div className="ml-9 flex items-center gap-3">
              <span className="text-[10px] text-sun-600">⏱ {mission.duration}</span>
              <span className="text-[10px] text-stone-500">💡 {mission.reason}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </ClayCard>
  );
}
