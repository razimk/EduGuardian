"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { RequireRole } from "@/components/RequireRole";
import { PlusIcon, TrashIcon } from "@/components/icons";
import { fetchChildren, fetchParent } from "@/lib/mockApi";

interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
}

const CATEGORIES = ["School Fees", "Activities", "Supplies", "Health", "Transport", "Food", "Other"];

const CATEGORY_COLORS: Record<string, string> = {
  "School Fees": "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
  Activities: "bg-sage-100 text-sage-700 dark:bg-sage-500/20 dark:text-sage-300",
  Supplies: "bg-sun-100 text-sun-700 dark:bg-sun-500/20 dark:text-sun-300",
  Health: "bg-coral-100 text-coral-700 dark:bg-coral-500/20 dark:text-coral-300",
  Transport: "bg-clay-100 text-clay-700 dark:bg-clay-500/20 dark:text-clay-300",
  Food: "bg-sage-100 text-sage-700 dark:bg-sage-500/20 dark:text-sage-300",
  Other: "bg-sand-100 text-stone-600 dark:bg-white/10 dark:text-stone-400",
};

const INITIAL: Expense[] = [
  { id: "1", category: "School Fees", description: "Tuition Fee", amount: 25000, date: "2026-06-01" },
  { id: "2", category: "Activities", description: "Swimming Class", amount: 3000, date: "2026-06-05" },
  { id: "3", category: "Supplies", description: "Books & Stationery", amount: 4500, date: "2026-06-10" },
];

function ExpenseContent() {
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const { data: children } = useQuery({ queryKey: ["children"], queryFn: fetchChildren });
  const child = children?.[0];
  const [expenses, setExpenses] = useState(INITIAL);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ category: "Other", description: "", amount: "", date: "" });

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  function handleAdd() {
    if (!form.description.trim() || !form.amount || !form.date) return;
    setExpenses((prev) => [...prev, { id: Date.now().toString(), category: form.category, description: form.description, amount: Number(form.amount), date: form.date }]);
    setForm({ category: "Other", description: "", amount: "", date: "" });
    setShowForm(false);
  }

  function handleRemove(id: string) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <AppShell>
      <PageHeader parent={parent} child={child} title="Expenses" subtitle="Track education and activity costs." />
      <div className="mb-6 rounded-xl border border-sand-300/60 bg-white/60 p-4 text-center shadow-soft dark:border-white/10 dark:bg-white/5">
        <p className="text-xs text-stone-500 dark:text-stone-400">Total Spent</p>
        <p className="text-3xl font-bold text-ink">₹{total.toLocaleString()}</p>
      </div>
      <div className="flex flex-col gap-3">
        {expenses.map((e) => (
          <div key={e.id} className="group flex items-center gap-4 rounded-2xl border border-sand-300 bg-white/70 p-4 shadow-soft transition-all hover:shadow-md dark:border-white/10 dark:bg-white/5">
            <span className={cn("flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl text-xs font-bold", CATEGORY_COLORS[e.category])}>{e.category.charAt(0)}</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-ink">{e.description}</p>
              <p className="text-xs text-stone-500">{e.category} · {new Date(e.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
            </div>
            <p className="text-sm font-semibold text-ink">₹{e.amount.toLocaleString()}</p>
            <button onClick={() => handleRemove(e.id)} className="rounded-lg p-1.5 text-stone-400 opacity-0 transition-all hover:bg-clay-50 hover:text-clay-600 group-hover:opacity-100"><TrashIcon className="h-4 w-4" /></button>
          </div>
        ))}
        {showForm && (
          <div className="rounded-2xl border border-sage-200 bg-white/70 p-4 shadow-soft dark:border-sage-500/20 dark:bg-white/5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-500">Category</label>
                <select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} className="w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5">{CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}</select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-500">Amount (₹)</label>
                <input type="number" placeholder="0" value={form.amount} onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))} className="w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-500">Description</label>
                <input type="text" placeholder="e.g. Tuition fee" value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-500">Date</label>
                <input type="date" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} className="w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5" />
              </div>
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <button onClick={() => setShowForm(false)} className="rounded-lg px-4 py-2 text-sm text-stone-500 hover:bg-sand-100">Cancel</button>
              <button onClick={handleAdd} disabled={!form.description.trim() || !form.amount || !form.date} className="rounded-lg bg-sage-500 px-4 py-2 text-sm font-medium text-white hover:bg-sage-600 disabled:opacity-50">Add Expense</button>
            </div>
          </div>
        )}
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-sand-300/70 py-3 text-sm font-medium text-stone-500 transition-colors hover:border-sage-400 hover:text-sage-600 dark:border-white/10">
            <PlusIcon className="h-4 w-4" /> Add Expense
          </button>
        )}
      </div>
    </AppShell>
  );
}

function cn(...classes: (string | false | null | undefined)[]) { return classes.filter(Boolean).join(" "); }

export default function ExpensePage() {
  return <RequireRole role="parent"><ExpenseContent /></RequireRole>;
}
