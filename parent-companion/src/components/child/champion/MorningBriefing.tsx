"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useDailyBriefing } from "@/hooks/useLivingCoach";
import { cn } from "@/lib/utils";

export function MorningBriefing() {
  const { data: briefing, isLoading } = useDailyBriefing();
  const [accepted, setAccepted] = useState(false);
  const [showReason, setShowReason] = useState(false);

  if (isLoading || !briefing) return null;

  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ClayCard className="relative overflow-hidden border-sun-300/30 bg-gradient-to-br from-sun-50 via-white to-amber-50/30 p-5 sm:p-6">
        <div className="absolute -right-8 -top-8 text-7xl opacity-10">🏆</div>
        <div className="relative z-10">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-2xl">☀️</span>
            <h2 className="font-display text-xl italic text-sun-700">
              {timeGreeting}, Champion! 👋
            </h2>
          </div>

          {/* Yesterday Summary */}
          <div className="mb-4 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white/70 px-3 py-2.5 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <p className="text-lg font-bold text-sun-600">{briefing.yesterdaySummary.missionsCompleted}/{briefing.yesterdaySummary.missionsTotal}</p>
              <p className="text-[10px] text-stone-500">Missions Done</p>
            </div>
            <div className="rounded-xl bg-white/70 px-3 py-2.5 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <p className="text-lg font-bold text-sun-600">{briefing.yesterdaySummary.recoveryScore}%</p>
              <p className="text-[10px] text-stone-500">Recovery</p>
            </div>
            <div className="rounded-xl bg-white/70 px-3 py-2.5 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <p className="text-lg font-bold text-sun-600">{briefing.yesterdaySummary.sleepHours}h</p>
              <p className="text-[10px] text-stone-500">Sleep</p>
            </div>
          </div>

          {/* Today's Strategy */}
          <div className="mb-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sun-600">Today&apos;s Strategy</p>
            <div className="flex flex-col gap-1.5">
              {briefing.todayStrategy.map((item, i) => (
                <div key={i} className="flex items-center gap-2 rounded-lg bg-white/50 px-3 py-2 text-sm text-ink shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-sun-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Competition Countdown + Coach Confidence */}
          <div className="mb-4 flex items-center justify-between rounded-xl bg-white/60 px-4 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            {briefing.competitionCountdown ? (
              <div>
                <p className="text-xs text-stone-500">Competition in</p>
                <p className="text-lg font-bold text-sun-600">{briefing.competitionCountdown} days</p>
              </div>
            ) : (
              <div>
                <p className="text-xs text-stone-500">Next Competition</p>
                <p className="text-sm text-stone-400">Not scheduled</p>
              </div>
            )}
            <div className="text-right">
              <p className="text-xs text-stone-500">Coach Confidence</p>
              <div className="flex items-center gap-2">
                <div className="h-2 w-20 overflow-hidden rounded-full bg-sand-200">
                  <div className="h-full rounded-full bg-gradient-to-r from-sun-400 to-sun-600 transition-all duration-500" style={{ width: `${briefing.coachConfidence}%` }} />
                </div>
                <span className="text-sm font-bold text-sun-600">{briefing.coachConfidence}%</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setAccepted(true)}
              className={cn(
                "rounded-xl px-5 py-2.5 text-sm font-medium transition-all",
                accepted
                  ? "bg-sage-100 text-sage-700 border border-sage-300"
                  : "bg-sun-500 text-white shadow-[0_4px_12px_rgba(201,130,28,0.3)] hover:bg-sun-600"
              )}
            >
              {accepted ? "✓ Plan Accepted" : "Accept Plan"}
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowReason(!showReason)}
              className="rounded-xl border border-sun-200 bg-white/60 px-5 py-2.5 text-sm font-medium text-sun-700 transition-all hover:bg-sun-100"
            >
              {showReason ? "Hide Details" : "Why This Plan?"}
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-xl border border-sun-200 bg-white/60 px-5 py-2.5 text-sm font-medium text-sun-700 transition-all hover:bg-sun-100"
            >
              Modify Plan
            </motion.button>
          </div>

          {/* Expandable Reasoning */}
          <AnimatePresence>
            {showReason && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 overflow-hidden"
              >
                <div className="rounded-xl border border-sun-200 bg-white/60 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-sun-600">Coach&apos;s Reasoning</p>
                  <ul className="space-y-2 text-sm text-stone-600">
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 text-xs text-sun-500">•</span>
                      <span>Today&apos;s sprint session is focused on technique because recovery score is good (81%) and competition is approaching.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 text-xs text-sun-500">•</span>
                      <span>Hydration emphasis because your hydration score is 45/100 — below optimal for training.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-0.5 text-xs text-sun-500">•</span>
                      <span>Extra stretching prescribed because flexibility has plateaued and tight hamstrings increase injury risk.</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ClayCard>
    </motion.div>
  );
}
