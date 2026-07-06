"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { RequireRole } from "@/components/RequireRole";
import { cn } from "@/lib/utils";
import { fetchChildren, fetchParent, fetchReminders } from "@/lib/mockApi";
import { TYPE_LABEL } from "@/lib/utils";

function ActivityContent() {
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const { data: children } = useQuery({ queryKey: ["children"], queryFn: fetchChildren });
  const child = children?.[0];
  const { data: reminders } = useQuery({ queryKey: ["reminders"], queryFn: fetchReminders });

  const timeline = useMemo(() => {
    return (reminders ?? [])
      .filter((r) => r.status === "completed")
      .sort((a, b) => new Date(b.dueAt).getTime() - new Date(a.dueAt).getTime());
  }, [reminders]);

  return (
    <AppShell>
      <PageHeader parent={parent} child={child} title="Activity Log" subtitle="See everything your child has completed." />
      <div className="rounded-2xl border border-sand-300 bg-white/70 p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
        {timeline.length === 0 ? (
          <p className="py-8 text-center text-sm text-stone-500">No completed activities yet.</p>
        ) : (
          <div className="relative flex flex-col gap-0">
            {timeline.map((r, i) => (
              <div key={r.id} className="relative flex gap-4 pb-5 pl-6 last:pb-0">
                {i < timeline.length - 1 && <span className="absolute left-[7px] top-3 h-full w-px bg-sand-300 dark:bg-white/10" />}
                <span className="absolute left-0 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-sage-500 bg-white dark:bg-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-ink">{r.title}</p>
                  <p className="text-xs text-stone-500">{TYPE_LABEL[r.type]} · {new Date(r.dueAt).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</p>
                </div>
                <span className="rounded-full bg-sage-100 px-2 py-0.5 text-[10px] font-medium text-sage-700 dark:bg-sage-500/20 dark:text-sage-300">Done</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default function ActivityPage() {
  return <RequireRole role="parent"><ActivityContent /></RequireRole>;
}
