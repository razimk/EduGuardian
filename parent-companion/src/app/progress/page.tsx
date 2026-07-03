"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { RequireRole } from "@/components/RequireRole";
import { cn } from "@/lib/utils";
import { fetchChildren, fetchParent, fetchReminders } from "@/lib/mockApi";

const SUBJECT_COLORS: Record<string, string> = {
  Math: "bg-sky-500",
  Science: "bg-sage-500",
  English: "bg-clay-500",
  "Social Studies": "bg-sun-500",
  "Computer Science": "bg-coral-500",
};

function ProgressContent() {
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const { data: children } = useQuery({ queryKey: ["children"], queryFn: fetchChildren });
  const child = children?.[0];
  const { data: reminders } = useQuery({ queryKey: ["reminders"], queryFn: fetchReminders });

  const studyStats = useMemo(() => {
    const study = (reminders ?? []).filter((r) => r.type === "study");
    const subjects = [...new Set(study.map((r) => r.subject).filter(Boolean))] as string[];
    return subjects.map((subj) => {
      const subjReminders = study.filter((r) => r.subject === subj);
      const completed = subjReminders.filter((r) => r.status === "completed").length;
      const total = subjReminders.length;
      return { subject: subj, completed, total, pct: total > 0 ? Math.round((completed / total) * 100) : 0 };
    });
  }, [reminders]);

  const allStats = useMemo(() => {
    const total = (reminders ?? []).length;
    const completed = (reminders ?? []).filter((r) => r.status === "completed").length;
    const overdue = (reminders ?? []).filter((r) => r.status === "pending" && new Date(r.dueAt) < new Date()).length;
    return { total, completed, overdue, pct: total > 0 ? Math.round((completed / total) * 100) : 0 };
  }, [reminders]);

  return (
    <AppShell>
      <PageHeader parent={parent} child={child} title="Progress" subtitle="Track completion rates and subject performance." />

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl border border-sand-300/60 bg-white/60 p-4 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
          <p className="text-2xl font-bold text-sage-700 dark:text-sage-300">{allStats.pct}%</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">Completion</p>
        </div>
        <div className="rounded-xl border border-sand-300/60 bg-white/60 p-4 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
          <p className="text-2xl font-bold text-sage-700 dark:text-sage-300">{allStats.completed}/{allStats.total}</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">Tasks done</p>
        </div>
        <div className="rounded-xl border border-sand-300/60 bg-white/60 p-4 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
          <p className="text-2xl font-bold text-clay-600">{allStats.overdue}</p>
          <p className="text-xs text-stone-500 dark:text-stone-400">Overdue</p>
        </div>
      </div>

      <div className="rounded-2xl border border-sand-300 bg-white/70 p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
        <h2 className="mb-4 font-display text-lg italic text-ink">Subject Breakdown</h2>
        <div className="flex flex-col gap-4">
          {studyStats.length === 0 ? (
            <p className="text-sm text-stone-500">No study data yet.</p>
          ) : (
            studyStats.map((s) => (
              <div key={s.subject}>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-sm font-medium text-ink">{s.subject}</span>
                  <span className="text-xs text-stone-500">{s.completed}/{s.total} tasks</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-sand-100 dark:bg-white/10">
                  <div className={cn("h-full rounded-full transition-all duration-500", SUBJECT_COLORS[s.subject] || "bg-sage-500")} style={{ width: `${s.pct}%` }} />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AppShell>
  );
}

export default function ProgressPage() {
  return <RequireRole role="parent"><ProgressContent /></RequireRole>;
}
