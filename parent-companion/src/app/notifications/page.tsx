"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { RequireRole } from "@/components/RequireRole";
import { cn } from "@/lib/utils";
import { fetchChildren, fetchParent, fetchReminders } from "@/lib/mockApi";

function NotificationsContent() {
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const { data: children } = useQuery({ queryKey: ["children"], queryFn: fetchChildren });
  const child = children?.[0];
  const { data: reminders } = useQuery({ queryKey: ["reminders"], queryFn: fetchReminders });

  const [clearedIds, setClearedIds] = useState<Set<string>>(new Set());

  const notifications = useMemo(() => {
    const list: { id: string; title: string; message: string; time: Date; read: boolean }[] = [];
    (reminders ?? [])
      .filter((r) => r.status === "pending")
      .forEach((r) => {
        const due = new Date(r.dueAt);
        if (due < new Date()) {
          list.push({ id: `overdue_${r.id}`, title: "Overdue Task", message: `"${r.title}" is overdue.`, time: due, read: false });
        }
      });
    (reminders ?? [])
      .filter((r) => r.status === "completed")
      .forEach((r) => {
        list.push({ id: `done_${r.id}`, title: "Task Completed", message: `"${r.title}" was marked done.`, time: new Date(r.dueAt), read: true });
      });
    return list.sort((a, b) => b.time.getTime() - a.time.getTime()).filter((n) => !clearedIds.has(n.id));
  }, [reminders, clearedIds]);

  return (
    <AppShell>
      <PageHeader parent={parent} child={child} title="Notifications" subtitle="Stay updated on your child's activity." />
      <div className="rounded-2xl border border-sand-300 bg-white/70 p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
        {notifications.length === 0 && clearedIds.size > 0 ? (
          <div className="flex flex-col items-center gap-4 py-8">
            <p className="text-sm text-stone-500">All notifications cleared.</p>
            <button
              onClick={() => setClearedIds(new Set())}
              className="focus-ring text-sm font-medium text-sage-600 underline underline-offset-2 hover:text-sage-700"
            >
              Undo
            </button>
          </div>
        ) : notifications.length === 0 ? (
          <p className="py-8 text-center text-sm text-stone-500">No notifications yet.</p>
        ) : (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium text-stone-400">{notifications.length} notification{notifications.length !== 1 ? "s" : ""}</p>
              <button
                onClick={() => setClearedIds(new Set(notifications.map((n) => n.id)))}
                className="focus-ring rounded-lg border border-sand-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-500 transition-colors hover:bg-sand-100 hover:text-stone-700"
              >
                Clear all
              </button>
            </div>
          <div className="flex flex-col gap-2">
            {notifications.map((n) => (
              <div key={n.id} className={cn("flex items-start gap-3 rounded-xl border p-4", n.read ? "border-sand-300/60 bg-white/40 dark:border-white/10 dark:bg-white/5" : "border-sage-200 bg-sage-50/60 dark:border-sage-500/20 dark:bg-sage-500/10")}>
                <span className={cn("mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full", n.title === "Overdue Task" ? "bg-coral-100 text-coral-600 dark:bg-coral-500/20 dark:text-coral-300" : "bg-sage-100 text-sage-600 dark:bg-sage-500/20 dark:text-sage-300")}>
                  {n.title === "Overdue Task" ? "!" : "✓"}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-ink">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-sage-500" />}
                  </div>
                  <p className="text-xs text-stone-500">{n.message}</p>
                  <p className="mt-1 text-[10px] text-stone-400">{n.time.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</p>
                </div>
              </div>
            ))}
          </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default function NotificationsPage() {
  return <RequireRole role="parent"><NotificationsContent /></RequireRole>;
}
