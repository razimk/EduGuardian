"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { RequireRole } from "@/components/RequireRole";
import { cn } from "@/lib/utils";
import { fetchChildren, fetchParent } from "@/lib/mockApi";

const RESOURCES = [
  { id: "1", title: "Introduction to Fractions", subject: "Math", type: "Video", desc: "Learn fractions with visual examples.", url: "#" },
  { id: "2", title: "Photosynthesis Explained", subject: "Science", type: "Article", desc: "How plants make their food.", url: "#" },
  { id: "3", title: "Grammar Essentials", subject: "English", type: "Worksheet", desc: "Practice nouns, verbs, and adjectives.", url: "#" },
  { id: "4", title: "The Solar System", subject: "Science", type: "Video", desc: "Explore planets and the sun.", url: "#" },
  { id: "5", title: "Multiplication Tables", subject: "Math", type: "Game", desc: "Fun way to learn 1-12 tables.", url: "#" },
  { id: "6", title: "World Geography Quiz", subject: "Social Studies", type: "Quiz", desc: "Test knowledge of countries and capitals.", url: "#" },
  { id: "7", title: "Coding Basics", subject: "Computer Science", type: "Interactive", desc: "Introduction to logic and loops.", url: "#" },
  { id: "8", title: "Creative Writing Prompts", subject: "English", type: "Worksheet", desc: "Ideas to spark imagination.", url: "#" },
];

const SUBJECTS = ["All", "Math", "Science", "English", "Social Studies", "Computer Science"];

const TYPE_STYLES: Record<string, string> = {
  Video: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
  Article: "bg-sage-100 text-sage-700 dark:bg-sage-500/20 dark:text-sage-300",
  Worksheet: "bg-sun-100 text-sun-700 dark:bg-sun-500/20 dark:text-sun-300",
  Game: "bg-clay-100 text-clay-700 dark:bg-clay-500/20 dark:text-clay-300",
  Quiz: "bg-coral-100 text-coral-700 dark:bg-coral-500/20 dark:text-coral-300",
  Interactive: "bg-sage-100 text-sage-700 dark:bg-sage-500/20 dark:text-sage-300",
};

function ResourcesContent() {
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const { data: children } = useQuery({ queryKey: ["children"], queryFn: fetchChildren });
  const child = children?.[0];
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? RESOURCES : RESOURCES.filter((r) => r.subject === filter);

  return (
    <AppShell>
      <PageHeader parent={parent} child={child} title="Learning Resources" subtitle="Curated content to support your child's learning." />
      <div className="mb-5 flex flex-wrap gap-2">
        {SUBJECTS.map((s) => (
          <button key={s} onClick={() => setFilter(s)} className={cn("rounded-full px-4 py-1.5 text-sm transition-colors", filter === s ? "bg-sage-500 font-medium text-white" : "bg-white/60 text-stone-500 hover:bg-sand-100 dark:bg-white/5 dark:hover:bg-white/10")}>{s}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filtered.map((r) => (
          <a key={r.id} href={r.url} className="block rounded-2xl border border-sand-300 bg-white/70 p-5 shadow-soft transition-all hover:shadow-md dark:border-white/10 dark:bg-white/5">
            <div className="flex items-start justify-between mb-2">
              <span className={cn("rounded-full px-2.5 py-0.5 text-[10px] font-medium", TYPE_STYLES[r.type])}>{r.type}</span>
              <span className="text-xs text-stone-400">{r.subject}</span>
            </div>
            <h3 className="font-display text-base italic text-ink">{r.title}</h3>
            <p className="mt-1 text-xs text-stone-500">{r.desc}</p>
          </a>
        ))}
      </div>
    </AppShell>
  );
}

export default function ResourcesPage() {
  return <RequireRole role="parent"><ResourcesContent /></RequireRole>;
}
