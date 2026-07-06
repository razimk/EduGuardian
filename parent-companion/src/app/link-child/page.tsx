"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { createChild } from "@/lib/mockApi";

export default function LinkChildPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Child's name is required.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await createChild({ name: name.trim(), pin: pin || undefined, age: age || undefined, grade: grade || undefined });
      queryClient.invalidateQueries({ queryKey: ["children"] });
      router.push("/dashboard");
    } catch {
      setError("Failed to add child. Make sure you're logged in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="font-display text-2xl italic text-ink">
            Add your child
          </h1>
          <p className="mt-1.5 text-sm text-stone-500">
            Enter your child&apos;s details to get started.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-card border border-sand-300 bg-white/70 p-6 shadow-soft"
        >
          <div className="mb-4">
            <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-stone-500">
              Name <span className="text-clay-500">*</span>
            </label>
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Riya"
              className="focus-ring w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-stone-400"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="pin" className="mb-1.5 block text-xs font-medium text-stone-500">
              4-digit PIN
            </label>
            <input
              id="pin"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
              placeholder="1234"
              className="focus-ring w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-center text-lg tracking-[0.5em] text-ink outline-none placeholder:text-stone-400"
            />
          </div>

          <div className="mb-4 grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="age" className="mb-1.5 block text-xs font-medium text-stone-500">
                Age
              </label>
              <input
                id="age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="10"
                className="focus-ring w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-stone-400"
              />
            </div>
            <div>
              <label htmlFor="grade" className="mb-1.5 block text-xs font-medium text-stone-500">
                Grade
              </label>
              <input
                id="grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="5th Grade"
                className="focus-ring w-full rounded-lg border border-sand-300 bg-white px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-stone-400"
              />
            </div>
          </div>

          {error && <p className="mt-2 text-xs text-clay-600" role="alert">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="focus-ring mt-5 w-full rounded-full bg-sage-500 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-sage-600 disabled:opacity-60"
          >
            {submitting ? "Adding…" : "Add child"}
          </button>

          <p className="mt-4 text-center text-xs text-stone-400">
            Already added?{" "}
            <Link href="/dashboard" className="font-medium text-sage-600 underline underline-offset-2 hover:text-sage-700">
              Go to dashboard
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
