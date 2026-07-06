"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { RequireRole } from "@/components/RequireRole";
import { PlusIcon } from "@/components/icons";
import { fetchChildren, fetchParent } from "@/lib/mockApi";

interface HealthRecord {
  id: string;
  type: "vaccination" | "checkup" | "illness" | "measurement";
  title: string;
  date: string;
  notes: string;
}

const INITIAL_RECORDS: HealthRecord[] = [
  { id: "1", type: "vaccination", title: "Hepatitis B", date: "2026-03-15", notes: "Second dose" },
  { id: "2", type: "checkup", title: "Annual Checkup", date: "2026-05-20", notes: "All healthy" },
  { id: "3", type: "measurement", title: "Height & Weight", date: "2026-06-10", notes: "120cm, 24kg" },
];

const TYPE_STYLES: Record<string, string> = {
  vaccination: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
  checkup: "bg-sage-100 text-sage-700 dark:bg-sage-500/20 dark:text-sage-300",
  illness: "bg-coral-100 text-coral-700 dark:bg-coral-500/20 dark:text-coral-300",
  measurement: "bg-sun-100 text-sun-700 dark:bg-sun-500/20 dark:text-sun-300",
};

const TYPE_LABELS: Record<string, string> = {
  vaccination: "Vaccination",
  checkup: "Checkup",
  illness: "Illness",
  measurement: "Measurement",
};

function HealthContent() {
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const { data: children } = useQuery({ queryKey: ["children"], queryFn: fetchChildren });
  const child = children?.[0];
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ type: "checkup" as HealthRecord["type"], title: "", date: "", notes: "" });

  function handleAdd() {
    if (!form.title.trim() || !form.date) return;
    setRecords((prev) => [...prev, { ...form, id: Date.now().toString() }]);
    setForm({ type: "checkup", title: "", date: "", notes: "" });
    setShowForm(false);
  }

  return (
    <AppShell>
      <PageHeader parent={parent} child={child} title="Health Records" subtitle="Track vaccinations, checkups, and measurements." />
      <div className="flex flex-col gap-4">
        {records.map((r) => (
          <div key={r.id} className="flex items-start gap-4 rounded-2xl border border-sand-300 bg-white/70 p-4 shadow-soft dark:border-white/10 dark:bg-white/5">
            <span className={cn("flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-xs font-bold", TYPE_STYLES[r.type])}>
              {r.type === "vaccination" ? "💉" : r.type === "checkup" ? "🩺" : r.type === "illness" ? "🤒" : "📏"}
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium text-ink">{r.title}</h3>
                <span className="rounded-full bg-sand-100 px-2 py-0.5 text-[10px] text-stone-500 dark:bg-white/10">{TYPE_LABELS[r.type]}</span>
              </div>
              <p className="mt-1 text-xs text-stone-500">{new Date(r.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
              {r.notes && <p className="mt-1 text-xs text-stone-400">{r.notes}</p>}
            </div>
          </div>
        ))}
        {showForm && (
          <div className="rounded-2xl border border-sage-200 bg-white/70 p-4 shadow-soft dark:border-sage-500/20 dark:bg-white/5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-500">Type</label>
                <select value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value as HealthRecord["type"] }))} className="w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5">
                  <option value="checkup">Checkup</option>
                  <option value="vaccination">Vaccination</option>
                  <option value="illness">Illness</option>
                  <option value="measurement">Measurement</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-500">Date</label>
                <input type="date" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} className="w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-stone-500">Title</label>
                <input type="text" placeholder="e.g. Flu shot" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} className="w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5" />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-stone-500">Notes</label>
                <textarea rows={2} placeholder="Any details..." value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} className="w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm resize-none dark:border-white/10 dark:bg-white/5" />
              </div>
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <button onClick={() => setShowForm(false)} className="rounded-lg px-4 py-2 text-sm text-stone-500 hover:bg-sand-100">Cancel</button>
              <button onClick={handleAdd} disabled={!form.title.trim() || !form.date} className="rounded-lg bg-sage-500 px-4 py-2 text-sm font-medium text-white hover:bg-sage-600 disabled:opacity-50">Add Record</button>
            </div>
          </div>
        )}
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-sand-300/70 py-3 text-sm font-medium text-stone-500 transition-colors hover:border-sage-400 hover:text-sage-600 dark:border-white/10">
            <PlusIcon className="h-4 w-4" /> Add Health Record
          </button>
        )}
      </div>
    </AppShell>
  );
}

function cn(...classes: (string | false | null | undefined)[]) { return classes.filter(Boolean).join(" "); }

export default function HealthPage() {
  return <RequireRole role="parent"><HealthContent /></RequireRole>;
}
