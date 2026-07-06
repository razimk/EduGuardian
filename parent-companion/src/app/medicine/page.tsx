"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { RequireRole } from "@/components/RequireRole";
import { MedicineIcon, EditIcon, TrashIcon } from "@/components/icons";
import { fetchChildren, fetchParent } from "@/lib/mockApi";
import { cn } from "@/lib/utils";
import { useTasks } from "@/hooks/useSharedStore";

function MedicineContent() {
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const { data: children } = useQuery({ queryKey: ["children"], queryFn: fetchChildren });
  const child = children?.[0];

  const { tasks, createTask, updateTask, deleteTask } = useTasks();

  const [medicines, setMedicines] = useState([""]);
  const [frequency, setFrequency] = useState("3 times");
  const [timing, setTiming] = useState("After food");
  const [notes, setNotes] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Read and serialize supplement tasks as assigned medicine schedules
  const assignedSchedules = tasks
    .filter((t) => t.type === "supplement" && t.childId === child?.id)
    .map((t) => {
      let freq = "3 times";
      let timeVal = "After food";
      let noteVal = t.notes || "";
      if (t.notes && t.notes.includes(" | ")) {
        const parts = t.notes.split(" | ");
        freq = parts[0] || freq;
        timeVal = parts[1] || timeVal;
        noteVal = parts.slice(2).join(" | ") || "";
      }
      return {
        id: t.id,
        medicines: [t.title],
        frequency: freq,
        timing: timeVal,
        notes: noteVal,
      };
    });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validMedicines = medicines.filter(m => m.trim() !== "");
    if (!child || validMedicines.length === 0) return;
    
    const serializedNotes = `${frequency} | ${timing} | ${notes.trim()}`;

    if (editingId !== null) {
      updateTask({
        id: editingId,
        patch: {
          title: validMedicines[0],
          notes: serializedNotes,
        },
      });
      setEditingId(null);
    } else {
      for (const med of validMedicines) {
        createTask({
          childId: child.id,
          title: med,
          type: "supplement",
          dueAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
          repeat: "daily",
          notes: serializedNotes,
        });
      }
    }
    
    setConfirmed(true);
    setMedicines([""]);
    setFrequency("3 times");
    setTiming("After food");
    setNotes("");
    setTimeout(() => setConfirmed(false), 2500);
  }

  function handleEdit(id: string) {
    const sched = assignedSchedules.find(s => s.id === id);
    if (!sched) return;
    setMedicines(sched.medicines);
    setFrequency(sched.frequency);
    setTiming(sched.timing);
    setNotes(sched.notes || "");
    setEditingId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id: string) {
    deleteTask(id);
    if (editingId === id) {
      setEditingId(null);
      setMedicines([""]);
      setFrequency("3 times");
      setTiming("After food");
      setNotes("");
    }
  }

  return (
    <AppShell>
      <PageHeader
        parent={parent}
        child={child}
        title="Set Medication"
        subtitle={`Manage medication schedule for ${child?.name?.split(" ")[0] ?? "your child"}.`}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 flex flex-col gap-6 rounded-card border border-sand-300 bg-white/70 p-6 shadow-soft"
        >
          <div>
            <label className="mb-1.5 block text-xs font-medium text-stone-500">
              Medicines
            </label>
            <div className="flex flex-col gap-2">
              {medicines.map((med, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={med}
                    onChange={(e) => {
                      const updated = [...medicines];
                      updated[index] = e.target.value;
                      setMedicines(updated);
                    }}
                    placeholder="e.g. Vitamin D3"
                    className="focus-ring w-full rounded-full border border-sand-300 bg-white/50 px-4 py-2 text-sm text-ink placeholder-stone-400"
                    required
                  />
                  {medicines.length > 1 && editingId === null && (
                    <button
                      type="button"
                      onClick={() => setMedicines(medicines.filter((_, i) => i !== index))}
                      className="text-stone-400 hover:text-red-500"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              {editingId === null && (
                <button
                  type="button"
                  onClick={() => setMedicines([...medicines, ""])}
                  className="mt-1 self-start text-xs font-semibold text-clay-600 hover:text-clay-700"
                >
                  + Add Medicine
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-stone-500">
                Frequency
              </label>
              <input
                type="text"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                placeholder="e.g. Once daily, 2 times"
                className="focus-ring w-full rounded-full border border-sand-300 bg-white/50 px-4 py-2 text-sm text-ink"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-stone-500">
                Timing
              </label>
              <input
                type="text"
                value={timing}
                onChange={(e) => setTiming(e.target.value)}
                placeholder="e.g. Before food, 8:00 AM"
                className="focus-ring w-full rounded-full border border-sand-300 bg-white/50 px-4 py-2 text-sm text-ink"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-stone-500">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Dissolve in water"
              rows={3}
              className="focus-ring w-full rounded-2xl border border-sand-300 bg-white/50 px-4 py-2.5 text-sm text-ink resize-none"
            />
          </div>

          <div>
            <button
              type="submit"
              className="focus-ring w-full rounded-full bg-clay-500 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-clay-600"
            >
              {editingId !== null ? "Save Changes" : "Save Schedule"}
            </button>
            {confirmed && (
              <p className="mt-2 text-center text-sm text-sage-700">
                {editingId !== null ? "Schedule updated." : "Schedule saved successfully."}
              </p>
            )}
          </div>
        </form>

        <div className="lg:col-span-3 rounded-card border border-sand-300 bg-white/70 p-6 shadow-soft">
          <h2 className="mb-5 font-display text-lg italic text-ink">
            Current Schedules
          </h2>
          {assignedSchedules.length === 0 ? (
            <p className="text-sm text-stone-400">No schedules assigned yet.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {assignedSchedules.map((schedule) => (
                <li
                  key={schedule.id}
                  className="flex items-start gap-4 rounded-lg border border-sand-300 bg-white px-4 py-3.5"
                >
                  <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-clay-50 text-clay-700">
                    <MedicineIcon className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <div className="mb-1.5">
                      {schedule.medicines.map((med, i) => (
                        <p key={i} className="text-sm font-medium text-ink">
                          • {med}
                        </p>
                      ))}
                    </div>
                    <p className="text-xs font-medium text-stone-500">
                      <span className="inline-block rounded-full bg-sage-50 px-2 py-0.5 text-sage-700">
                        {schedule.frequency}
                      </span>
                      <span className="ml-2 inline-block rounded-full bg-clay-50 px-2 py-0.5 text-clay-700">
                        {schedule.timing}
                      </span>
                    </p>
                    {schedule.notes && (
                      <p className="mt-2 text-xs italic text-stone-500">
                        Note: {schedule.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => handleEdit(schedule.id)}
                      className="focus-ring flex h-8 w-8 items-center justify-center rounded-full text-stone-400 hover:bg-sand-100 hover:text-stone-600 transition-colors"
                      title="Edit"
                    >
                      <EditIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(schedule.id)}
                      className="focus-ring flex h-8 w-8 items-center justify-center rounded-full text-stone-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                      title="Delete"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AppShell>
  );
}

export default function MedicinePage() {
  return (
    <RequireRole role="parent">
      <MedicineContent />
    </RequireRole>
  );
}
