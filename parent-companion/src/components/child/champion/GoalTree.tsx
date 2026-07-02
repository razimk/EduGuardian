"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClayCard } from "@/components/child/ClayCard";
import { useGoalTree } from "@/hooks/useLivingCoach";
import { GoalNode } from "@/types";
import { cn } from "@/lib/utils";

function GoalNodeItem({ node, depth = 0 }: { node: GoalNode; depth?: number }) {
  const [expanded, setExpanded] = useState(depth < 2);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative"
    >
      <div className={cn("flex items-start gap-3", depth > 0 && "ml-6 mt-2")}>
        {depth > 0 && (
          <div className="absolute -left-3 top-4 h-[calc(100%+8px)] w-0.5 bg-sand-200" style={{ height: node.children ? "calc(100% + 8px)" : "0" }} />
        )}
        <div className="flex flex-1 items-center justify-between rounded-xl border border-sand-200 bg-white/60 px-4 py-3 shadow-[0_2px_6px_rgba(0,0,0,0.03)]">
          <div className="flex items-center gap-3">
            <span className="text-xl">{node.emoji}</span>
            <div>
              <p className="text-sm font-medium text-ink">{node.title}</p>
              <p className="text-[11px] text-stone-500">{node.description}</p>
            </div>
          </div>
          {node.children && node.children.length > 0 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex h-6 w-6 items-center justify-center rounded-full bg-sun-100 text-xs text-sun-600 transition-all hover:bg-sun-200"
              aria-label={expanded ? "Collapse" : "Expand"}
            >
              <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                ▼
              </motion.span>
            </button>
          )}
        </div>
      </div>
      <AnimatePresence>
        {expanded && node.children && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            {node.children.map((child) => (
              <GoalNodeItem key={child.id} node={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function GoalTreeCard() {
  const { data: goalTree, isLoading } = useGoalTree();

  if (isLoading || !goalTree) return null;

  return (
    <ClayCard className="p-5 sm:p-6">
      <h3 className="mb-4 flex items-center gap-2 font-display text-lg italic text-ink">
        <span>🎯</span> Goal Tree
      </h3>
      <GoalNodeItem node={goalTree} />
    </ClayCard>
  );
}
