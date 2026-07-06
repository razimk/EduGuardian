"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GreetingHeaderProps {
  childName?: string;
  subtitle: string;
  className?: string;
}

export function GreetingHeader({ childName, subtitle, className }: GreetingHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn("flex items-center justify-between", className)}
    >
      <div>
        <h1 className="font-display text-2xl italic text-ink sm:text-3xl">
          Hi, {childName ?? "there"}! 👋
        </h1>
        <p className="mt-1 text-sm text-stone-500">{subtitle}</p>
      </div>
    </motion.div>
  );
}
