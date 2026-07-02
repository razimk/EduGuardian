"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useNotifications } from "@/hooks/useLivingCoach";
import { cn } from "@/lib/utils";

const typeConfig = {
  hydrate: { icon: "💧", label: "Hydrate" },
  stretch: { icon: "🤸", label: "Stretch" },
  competition: { icon: "🏆", label: "Competition" },
  sleep: { icon: "😴", label: "Sleep" },
  protein: { icon: "🥚", label: "Protein" },
  encouragement: { icon: "🔥", label: "Coach" },
};

export function ProactiveNotifications() {
  const { data: notifications, isLoading } = useNotifications();
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  if (isLoading || !notifications) return null;

  const visible = notifications.filter((n) => !dismissed.has(n.id));

  if (visible.length === 0) return null;

  return (
    <div className="fixed bottom-24 left-4 z-40 flex w-72 flex-col gap-2 sm:left-6">
      <AnimatePresence>
        {visible.slice(0, 3).map((notif) => {
          const cfg = typeConfig[notif.type];
          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "rounded-2xl border border-white/20 px-4 py-3 shadow-[0_8px_24px_rgba(45,42,38,0.12),0_-4px_12px_rgba(255,255,255,0.7)] backdrop-blur-xl",
                notif.priority === "high"
                  ? "bg-gradient-to-r from-sun-500/90 to-sun-600/90 text-white"
                  : "bg-white/90 text-ink"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <span className="text-lg">{cfg.icon}</span>
                  <div>
                    <p className="text-xs font-semibold">{cfg.label}</p>
                    <p className="text-xs leading-relaxed opacity-90">{notif.message}</p>
                  </div>
                </div>
                <button
                  onClick={() => setDismissed((prev) => new Set(prev).add(notif.id))}
                  className="flex-shrink-0 rounded-full p-0.5 text-xs opacity-60 hover:opacity-100"
                  aria-label="Dismiss"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
