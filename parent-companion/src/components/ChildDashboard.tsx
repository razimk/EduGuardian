"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { fetchChildById } from "@/lib/mockApi";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";
import { useTasks, useChildProgress } from "@/hooks/useSharedStore";

/* ── Section card icons ── */
function StudyCardIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="rgba(167,139,250,0.25)" />
      <path d="M8 20.5 16 8l8 12.5H8Z" stroke="#7c3aed" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M11 20.5v4.5h10v-4.5" stroke="#7c3aed" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
function HealthCardIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="rgba(52,211,153,0.25)" />
      <path d="M6 16h4l3-7 5 14 3-9 2 2h3" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function AthleticsCardIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="rgba(251,113,133,0.25)" />
      <circle cx="16" cy="9" r="2.5" stroke="#e11d48" strokeWidth="1.8" />
      <path d="M11 17l5-4 5 4M13 25l2-5 2 2 2-5" stroke="#e11d48" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function PassionsCardIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="rgba(232,121,249,0.25)" />
      <path d="M16 24c-5-3-9-7-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 4-4 8-9 11Z" stroke="#a21caf" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}
function ChampionCardIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="rgba(250,204,21,0.25)" />
      <path d="M11 8h10v3c0 2.8-2.2 5-5 5s-5-2.2-5-5V8Z" stroke="#b45309" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M11 9H9a2 2 0 0 0-2 2v.5a2 2 0 0 0 2 2h2" stroke="#b45309" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M21 9h2a2 2 0 0 1 2 2v.5a2 2 0 0 1-2 2h-2" stroke="#b45309" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16 17v3M13 20h6" stroke="#b45309" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function GamesCardIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="rgba(34,211,238,0.25)" />
      <rect x="7" y="11" width="18" height="12" rx="3" stroke="#0891b2" strokeWidth="1.8" />
      <path d="M12 15v4M10 17h4" stroke="#0891b2" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="19" cy="16" r="1" fill="#0891b2" />
      <circle cx="21" cy="18" r="1" fill="#0891b2" />
    </svg>
  );
}

const SECTION_CARDS = [
  {
    id: "study",
    label: "Study",
    subtitle: "Learn something amazing!",
    href: "/child/study",
    icon: StudyCardIcon,
    gradient: "from-violet-400/20 via-purple-300/15 to-violet-200/10",
    border: "border-violet-200/50",
    accent: "text-violet-700",
    tag: "📚 Today's lessons",
    tagBg: "bg-violet-100 text-violet-600",
    hoverGlow: "hover:shadow-[0_8px_32px_rgba(139,92,246,0.25)]",
  },
  {
    id: "health",
    label: "Health",
    subtitle: "Stay strong & healthy!",
    href: "/child/health",
    icon: HealthCardIcon,
    gradient: "from-emerald-400/20 via-teal-300/15 to-green-200/10",
    border: "border-emerald-200/50",
    accent: "text-emerald-700",
    tag: "💚 Wellness goals",
    tagBg: "bg-emerald-100 text-emerald-600",
    hoverGlow: "hover:shadow-[0_8px_32px_rgba(52,211,153,0.25)]",
  },
  {
    id: "athletics",
    label: "Athletics",
    subtitle: "Move your body every day!",
    href: "/child/athletics",
    icon: AthleticsCardIcon,
    gradient: "from-rose-400/20 via-pink-300/15 to-red-200/10",
    border: "border-rose-200/50",
    accent: "text-rose-700",
    tag: "🏃 Active today",
    tagBg: "bg-rose-100 text-rose-600",
    hoverGlow: "hover:shadow-[0_8px_32px_rgba(244,63,94,0.25)]",
  },
  {
    id: "passions",
    label: "Passions",
    subtitle: "Explore what you love!",
    href: "/child/passion",
    icon: PassionsCardIcon,
    gradient: "from-fuchsia-400/20 via-purple-300/15 to-pink-200/10",
    border: "border-fuchsia-200/50",
    accent: "text-fuchsia-700",
    tag: "🎨 Creative zone",
    tagBg: "bg-fuchsia-100 text-fuchsia-600",
    hoverGlow: "hover:shadow-[0_8px_32px_rgba(192,38,211,0.25)]",
  },
  {
    id: "champion",
    label: "Champion Journey",
    subtitle: "Your personal AI coach! ⭐",
    href: "/child/champion-journey",
    icon: ChampionCardIcon,
    gradient: "from-yellow-400/20 via-amber-300/15 to-orange-200/10",
    border: "border-yellow-200/50",
    accent: "text-amber-700",
    tag: "🏆 Level up",
    tagBg: "bg-yellow-100 text-amber-600",
    hoverGlow: "hover:shadow-[0_8px_32px_rgba(245,158,11,0.3)]",
  },
  {
    id: "games",
    label: "Games & Puzzles",
    subtitle: "Play, think & have fun!",
    href: "/child/activities",
    icon: GamesCardIcon,
    gradient: "from-cyan-400/20 via-teal-300/15 to-sky-200/10",
    border: "border-cyan-200/50",
    accent: "text-cyan-700",
    tag: "🎮 Fun zone",
    tagBg: "bg-cyan-100 text-cyan-600",
    hoverGlow: "hover:shadow-[0_8px_32px_rgba(6,182,212,0.25)]",
  },
];

function ArrowRight() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DashboardContent() {
  const { session } = useSession();
  const router = useRouter();
  const childId = session?.childId!;

  const { data: child } = useQuery({
    queryKey: ["child", childId],
    queryFn: () => fetchChildById(childId),
    enabled: !!childId,
  });

  const { tasks: reminders } = useTasks();
  const { streak, pendingCount: pending } = useChildProgress();

  const firstName = child?.name?.split(" ")[0] ?? "Explorer";
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const emoji = hour < 12 ? "☀️" : hour < 17 ? "🌤️" : "🌙";

  return (
    <div className="child-dashboard-home">
      {/* Welcome Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="child-hero-banner"
      >
        {/* Decorative blobs */}
        <div className="child-hero-blob child-hero-blob-1" />
        <div className="child-hero-blob child-hero-blob-2" />

        <div className="relative z-10">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-3xl">{emoji}</span>
            <span className="rounded-full bg-white/30 px-3 py-1 text-[12px] font-semibold text-white/90 backdrop-blur-sm">
              {timeGreeting}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white drop-shadow-sm sm:text-4xl">
            Hi, {firstName}! 👋
          </h1>
          <p className="mt-1 text-[15px] text-white/80">
            Ready for an amazing day of learning and fun?
          </p>

          {/* Stats row */}
          <div className="mt-5 flex flex-wrap gap-3">
            <div className="child-hero-stat">
              <span className="text-xl">🔥</span>
              <div>
                <p className="text-[18px] font-black text-white leading-none">{streak}</p>
                <p className="text-[11px] text-white/70">Tasks Done</p>
              </div>
            </div>
            <div className="child-hero-stat">
              <span className="text-xl">⏳</span>
              <div>
                <p className="text-[18px] font-black text-white leading-none">{pending}</p>
                <p className="text-[11px] text-white/70">Pending</p>
              </div>
            </div>
            <div className="child-hero-stat">
              <span className="text-xl">⭐</span>
              <div>
                <p className="text-[18px] font-black text-white leading-none">
                  {streak > 0 ? "Active!" : "Start!"}
                </p>
                <p className="text-[11px] text-white/70">Today&apos;s Streak</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Section Title */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="mb-4 flex items-center justify-between"
      >
        <div>
          <h2 className="text-lg font-bold text-slate-800">Your Sections</h2>
          <p className="text-[12px] text-slate-500">Tap a section to explore</p>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-600">
          {SECTION_CARDS.length} sections
        </span>
      </motion.div>

      {/* Section Cards Grid */}
      <div className="child-cards-grid">
        {SECTION_CARDS.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 + i * 0.07 }}
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => router.push(card.href)}
              className={cn(
                "child-section-card group",
                `bg-gradient-to-br ${card.gradient}`,
                card.border,
                card.hoverGlow
              )}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-3">
                <div className="child-card-icon-wrap">
                  <Icon />
                </div>
                <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-bold", card.tagBg)}>
                  {card.tag}
                </span>
              </div>

              {/* Text */}
              <h3 className={cn("text-[16px] font-extrabold mb-1", card.accent)}>
                {card.label}
              </h3>
              <p className="text-[12px] text-slate-500 leading-snug">{card.subtitle}</p>

              {/* Arrow */}
              <div className={cn(
                "mt-4 flex items-center gap-1 text-[12px] font-semibold transition-all",
                card.accent,
                "opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1"
              )}>
                <span>Explore</span>
                <ArrowRight />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export function ChildDashboard() {
  const { session } = useSession();
  const router = useRouter();

  if (!session?.childId) {
    router.push("/login");
    return null;
  }

  return <DashboardContent />;
}
