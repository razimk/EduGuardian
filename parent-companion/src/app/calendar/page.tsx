"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { RequireRole } from "@/components/RequireRole";
import { cn } from "@/lib/utils";
import { fetchChildren, fetchParent, fetchReminders } from "@/lib/mockApi";
import { Reminder } from "@/types";

const DAY_MS = 24 * 60 * 60 * 1000;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getMonthData(year: number, month: number) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const startPad = first.getDay();
  const daysInMonth = last.getDate();
  const totalCells = Math.ceil((startPad + daysInMonth) / 7) * 7;
  return { startPad, daysInMonth, totalCells };
}

function CalendarContent() {
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const { data: children } = useQuery({ queryKey: ["children"], queryFn: fetchChildren });
  const child = children?.[0];
  const { data: reminders } = useQuery({ queryKey: ["reminders"], queryFn: fetchReminders });

  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const { startPad, daysInMonth, totalCells } = getMonthData(viewYear, viewMonth);

  const remindersByDay = useMemo(() => {
    const map: Record<number, Reminder[]> = {};
    (reminders ?? []).forEach((r) => {
      const d = new Date(r.dueAt);
      if (d.getMonth() === viewMonth && d.getFullYear() === viewYear) {
        const day = d.getDate();
        if (!map[day]) map[day] = [];
        map[day].push(r);
      }
    });
    return map;
  }, [reminders, viewMonth, viewYear]);

  function prev() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
    else { setViewMonth((m) => m - 1); }
  }

  function next() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
    else { setViewMonth((m) => m + 1); }
  }

  const monthLabel = new Date(viewYear, viewMonth).toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <AppShell>
      <PageHeader parent={parent} child={child} title="Calendar" subtitle="View all scheduled tasks at a glance." />
      <div className="rounded-2xl border border-sand-300 bg-white/70 p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
        <div className="mb-4 flex items-center justify-between">
          <button onClick={prev} className="focus-ring flex h-8 w-8 items-center justify-center rounded-full text-stone-500 hover:bg-sand-100 dark:hover:bg-white/10">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <h2 className="font-display text-lg italic text-ink">{monthLabel}</h2>
          <button onClick={next} className="focus-ring flex h-8 w-8 items-center justify-center rounded-full text-stone-500 hover:bg-sand-100 dark:hover:bg-white/10">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <div className="grid grid-cols-7 gap-px">
          {DAYS.map((d) => (
            <div key={d} className="p-2 text-center text-[11px] font-semibold uppercase tracking-wider text-stone-400">{d}</div>
          ))}
          {Array.from({ length: startPad }).map((_, i) => <div key={`pad-${i}`} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dayReminders = remindersByDay[day] ?? [];
            const isToday = day === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
            return (
              <div key={day} className={cn("min-h-[72px] rounded-lg border p-1.5 text-sm transition-colors", isToday ? "border-sage-500 bg-sage-50 dark:border-sage-500/50 dark:bg-sage-500/10" : "border-sand-300/60 bg-white/60 dark:border-white/10 dark:bg-white/5")}>
                <span className={cn("inline-flex h-6 w-6 items-center justify-center rounded-full text-xs", isToday && "bg-sage-500 font-medium text-white")}>{day}</span>
                {dayReminders.length > 0 && (
                  <div className="mt-1 flex flex-col gap-0.5">
                    {dayReminders.slice(0, 2).map((r) => (
                      <span key={r.id} className="truncate rounded bg-sage-100 px-1 py-0.5 text-[10px] text-sage-700 dark:bg-sage-500/20 dark:text-sage-300">{r.title}</span>
                    ))}
                    {dayReminders.length > 2 && <span className="text-[10px] text-stone-400">+{dayReminders.length - 2} more</span>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}

export default function CalendarPage() {
  return <RequireRole role="parent"><CalendarContent /></RequireRole>;
}
