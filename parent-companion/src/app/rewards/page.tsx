"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { RequireRole } from "@/components/RequireRole";
import { BadgeIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { fetchChildren, fetchParent, fetchReminders } from "@/lib/mockApi";

const BADGES = [
  { id: "first_study", label: "First Study", desc: "Complete first study task", icon: "📚", required: 1 },
  { id: "star_pupil", label: "Star Pupil", desc: "Complete 10 study tasks", icon: "⭐", required: 10 },
  { id: "math_whiz", label: "Math Whiz", desc: "Complete all Math tasks", icon: "🔢", required: 5 },
  { id: "healthy_habit", label: "Healthy Habit", desc: "Complete 5 health tasks", icon: "💪", required: 5 },
  { id: "early_bird", label: "Early Bird", desc: "Complete 5 morning tasks", icon: "🌅", required: 5 },
  { id: "perfect_week", label: "Perfect Week", desc: "Complete 20 tasks in a week", icon: "🏆", required: 20 },
];

function RewardsContent() {
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const { data: children } = useQuery({ queryKey: ["children"], queryFn: fetchChildren });
  const child = children?.[0];
  const { data: reminders } = useQuery({ queryKey: ["reminders"], queryFn: fetchReminders });

  const completedCount = (reminders ?? []).filter((r) => r.status === "completed").length;
  const studyCount = (reminders ?? []).filter((r) => r.status === "completed" && r.type === "study").length;
  const healthCount = (reminders ?? []).filter((r) => r.status === "completed" && (r.type === "meal" || r.type === "supplement" || r.type === "water")).length;
  const mathCount = (reminders ?? []).filter((r) => r.status === "completed" && r.type === "study" && r.subject === "Math").length;

  const earnedBadges = BADGES.filter((b) => {
    if (b.id === "first_study") return studyCount >= b.required;
    if (b.id === "star_pupil") return studyCount >= b.required;
    if (b.id === "math_whiz") return mathCount >= b.required;
    if (b.id === "healthy_habit") return healthCount >= b.required;
    if (b.id === "perfect_week") return completedCount >= b.required;
    return completedCount >= b.required;
  });

  return (
    <AppShell>
      <PageHeader parent={parent} child={child} title="Rewards" subtitle="Badges and achievements for your child." />
      <div className="mb-6 grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-sand-300/60 bg-white/60 p-4 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
          <p className="text-2xl font-bold text-sun-500">{completedCount}</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">Tasks Done</p>
        </div>
        <div className="rounded-xl border border-sand-300/60 bg-white/60 p-4 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
          <p className="text-2xl font-bold text-sage-500">{earnedBadges.length}</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">Badges Earned</p>
        </div>
        <div className="rounded-xl border border-sand-300/60 bg-white/60 p-4 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
          <p className="text-2xl font-bold text-clay-500">{BADGES.length - earnedBadges.length}</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">Still to Unlock</p>
        </div>
      </div>
      <div className="rounded-2xl border border-sand-300 bg-white/70 p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
        <h2 className="mb-4 font-display text-lg italic text-ink">All Badges</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {BADGES.map((b) => {
            const earned = earnedBadges.some((eb) => eb.id === b.id);
            return (
              <div key={b.id} className={cn("flex items-center gap-4 rounded-xl border p-4 transition-all", earned ? "border-sage-200 bg-sage-50/60 dark:border-sage-500/20 dark:bg-sage-500/10" : "border-sand-300/60 bg-white/60 opacity-50 dark:border-white/10 dark:bg-white/5")}>
                <span className="text-2xl">{b.icon}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink">{b.label}</p>
                  <p className="text-xs text-stone-500">{b.desc}</p>
                </div>
                {earned && <BadgeIcon className="h-5 w-5 text-sage-500" />}
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}

export default function RewardsPage() {
  return <RequireRole role="parent"><RewardsContent /></RequireRole>;
}
