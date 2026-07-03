"use client";

import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "@/lib/session";
import { motion } from "framer-motion";
import { fetchChildById, fetchReminders, updateReminder, sendNotification, logActivity } from "@/lib/mockApi";
import { isOverdue } from "@/lib/utils";
import { Reminder } from "@/types";
import { ChildTaskCard } from "@/components/ChildTaskCard";
import { StudyIcon, SparkleIcon, BadgeIcon } from "@/components/icons";
import { RequireRole } from "@/components/RequireRole";
import { HeroBanner } from "@/components/child/HeroBanner";
import { ClayCard } from "@/components/child/ClayCard";
import { StatCard } from "@/components/child/StatCard";
import { GreetingHeader } from "@/components/child/GreetingHeader";
import { TutorIllustration } from "@/components/child/illustrations";
import { WeeklyPlanSection } from "@/components/child/WeeklyPlanSection";

function StudyContent() {
  const { session } = useSession();
  const queryClient = useQueryClient();
  const childId = session?.childId;

  const { data: child } = useQuery({
    queryKey: ["child", childId],
    queryFn: () => fetchChildById(childId!),
    enabled: !!childId,
  });

  const { data: reminders, isLoading } = useQuery({
    queryKey: ["reminders"],
    queryFn: fetchReminders,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: { status: "pending" | "completed" } }) =>
      updateReminder(id, patch),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["reminders"] }),
  });

  function handleComplete(r: Reminder) {
    const nextStatus = r.status === "completed" ? "pending" : "completed";
    updateMutation.mutate({ id: r.id, patch: { status: nextStatus } });
    if (nextStatus === "completed") {
      sendNotification({ ...r, status: nextStatus });
      logActivity(r.childId, "study", `Completed ${r.subject ?? ""} — ${r.topic ?? r.title}`);
    }
  }

  const mine = useMemo(
    () => (reminders ?? []).filter((r) => r.childId === childId && r.type === "study"),
    [reminders, childId]
  );

  const todo = mine.filter((r) => r.status === "pending");
  const done = mine.filter((r) => r.status === "completed");
  const overdueCount = todo.filter((r) => isOverdue(r)).length;
  const streak = done.length;
  const progress = mine.length > 0 ? Math.round((done.length / mine.length) * 100) : 0;

  const name = child?.name?.split(" ")[0] ?? "there";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="mx-auto min-h-screen max-w-4xl bg-[#faf7f2] px-4 py-6 sm:px-8 sm:py-10">
      <GreetingHeader
        childName={child?.name?.split(" ")[0]}
        subtitle="Let's learn something amazing today!"
        className="mb-6"
      />

      <HeroBanner
        greeting={`${greeting}, ${name} 👋`}
        subtitle="Let's learn something amazing today!"
        illustration={<TutorIllustration />}
        accent="text-violet-700"
        gradient="bg-gradient-to-br from-violet-50 via-white to-violet-100/30"
        className="mb-8"
      />

      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon={<StudyIcon className="h-5 w-5" />} label="Tasks Today" value={mine.length} accent="text-violet-600" delay={0.1} />
        <StatCard icon={<SparkleIcon className="h-5 w-5" />} label="Completed" value={done.length} accent="text-sun-600" delay={0.15} />
        <StatCard icon={<BadgeIcon className="h-5 w-5" />} label="Streak" value={`${streak}d`} accent="text-sage-600" delay={0.2} />
        <StatCard icon={<StudyIcon className="h-5 w-5" />} label="Progress" value={`${progress}%`} accent="text-violet-600" delay={0.25} />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }} className="mb-8">
        <WeeklyPlanSection />
      </motion.div>

      <ClayCard className="p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl italic text-ink">Today&apos;s Assignments</h2>
          {mine.length > 0 && (
            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">{done.length}/{mine.length} done</span>
          )}
        </div>
        {mine.length > 0 && (
          <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-violet-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="h-full rounded-full bg-violet-500"
            />
          </div>
        )}
        {isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-2xl bg-white/60" />
            ))}
          </div>
        ) : todo.length > 0 ? (
          <div className="flex flex-col gap-3">
            {todo.map((r, i) => (
              <motion.div key={r.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}>
                <ChildTaskCard reminder={r} overdue={isOverdue(r)} onComplete={handleComplete} />
              </motion.div>
            ))}
          </div>
        ) : mine.length > 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/30 px-6 py-10 text-center">
            <BadgeIcon className="h-10 w-10 text-violet-500" />
            <p className="font-display text-lg italic text-ink">All study tasks done! 🎉</p>
          </div>
        ) : (
          <p className="text-sm text-stone-400 italic">No study tasks today.</p>
        )}
        {overdueCount > 0 && (
          <p className="mt-3 text-xs font-medium text-clay-600">{overdueCount} task{overdueCount > 1 ? "s" : ""} need attention</p>
        )}
      </ClayCard>

      {done.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }} className="mt-8">
          <ClayCard className="p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <SparkleIcon className="h-5 w-5 text-sun-500" />
              <h2 className="font-display text-lg italic text-ink">Completed</h2>
            </div>
            <div className="flex flex-col gap-3">
              {done.map((r) => (
                <ChildTaskCard key={r.id} reminder={r} onComplete={handleComplete} />
              ))}
            </div>
          </ClayCard>
        </motion.div>
      )}
    </div>
  );
}

export default function StudyPage() {
  return (
    <RequireRole role="child">
      <StudyContent />
    </RequireRole>
  );
}
