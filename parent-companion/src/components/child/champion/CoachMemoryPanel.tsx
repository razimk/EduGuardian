"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useCoachMemory } from "@/hooks/useLivingCoach";

export function CoachMemoryPanel() {
  const { data: memory, isLoading } = useCoachMemory();
  const [open, setOpen] = useState(false);

  if (isLoading || !memory) return null;

  return (
    <ClayCard className="overflow-hidden p-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-sun-50/50"
        aria-expanded={open}
        aria-label="Coach Memory"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">🧠</span>
          <h3 className="font-display text-base italic text-ink">Coach Memory</h3>
        </div>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-stone-400"
        >
          ▼
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-2 px-5 pb-5 sm:grid-cols-3">
              <MemoryItem label="Favorite Sport" value={memory.favoriteSport} />
              <MemoryItem label="Dream Goal" value={memory.dreamGoal} />
              <MemoryItem label="Strength" value={memory.strength} />
              <MemoryItem label="Weakness" value={memory.weakness} />
              <MemoryItem label="Training Time" value={memory.preferredTrainingTime} />
              <MemoryItem label="Last Injury" value={memory.lastInjury} />
              <MemoryItem label="Current Focus" value={memory.currentFocus} />
              <MemoryItem
                label="Upcoming Competition"
                value={memory.upcomingCompetition}
              />
              <MemoryItem label="Motivation" value={`${memory.currentMotivation}%`} />
            </div>
            {memory.coachNotes && (
              <div className="border-t border-sand-200 px-5 py-3">
                <p className="text-xs font-medium text-stone-500">Coach Notes</p>
                <p className="mt-1 text-sm text-ink">{memory.coachNotes}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </ClayCard>
  );
}

function MemoryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/50 px-3 py-2 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
      <p className="text-[10px] font-medium uppercase tracking-wider text-stone-500">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-ink">{value}</p>
    </div>
  );
}
