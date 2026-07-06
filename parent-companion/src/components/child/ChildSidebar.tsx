"use client";

import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "@/lib/session";
import { fetchChildById, fetchReminders } from "@/lib/mockApi";
import { LogoutIcon, ProfileIcon, StarIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/* ── Icons ── */
function HomeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3 12L12 4L21 12V20C21 20.6 20.6 21 20 21H15V16H9V21H4C3.4 21 3 20.6 3 20V12Z"
        stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
function BookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
function HeartPulseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3 12h3l2-6 4 12 3-9 2 3h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function RunIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="4.5" r="1.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M9 9l3 2 2-3 3 2M7 20l2-5 3 2 2-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function FlameIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 22C8 22 5 19 5 15c0-3 2-5 3-7 0 2 1 3 2 3 0-3 2-6 4-8-1 4 2 6 2 9 1-1 1-2 1-3 1 1 2 3 2 5 0 4-3 6-7 6Z"
        stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
function TrophyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 3h12v3c0 3.3-2.7 6-6 6s-6-2.7-6-6V3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M6 5H4a2 2 0 0 0-2 2v1a2 2 0 0 0 2 2h2" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M18 5h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M12 15v4M8 19h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}
function GamepadIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="7" width="18" height="12" rx="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 11v4M6 13h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="15.5" cy="12" r="1" fill="currentColor" />
      <circle cx="17.5" cy="14" r="1" fill="currentColor" />
    </svg>
  );
}
function MenuIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ── Nav config ── */
const NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/child",
    icon: HomeIcon,
    gradient: "from-sage-500 to-sage-600",
    glow: "rgba(91,122,107,0.35)",
    bg: "bg-sage-50",
    text: "text-sage-700",
    active: "bg-gradient-to-br from-sage-500 to-sage-600",
  },
  {
    id: "study",
    label: "Study",
    href: "/child/study",
    icon: BookIcon,
    gradient: "from-sky-500 to-sky-600",
    glow: "rgba(62,146,184,0.35)",
    bg: "bg-sky-50",
    text: "text-sky-700",
    active: "bg-gradient-to-br from-sky-500 to-sky-600",
  },
  {
    id: "health",
    label: "Health",
    href: "/child/health",
    icon: HeartPulseIcon,
    gradient: "from-sage-400 to-sage-500",
    glow: "rgba(91,122,107,0.3)",
    bg: "bg-sage-50",
    text: "text-sage-700",
    active: "bg-gradient-to-br from-sage-400 to-sage-500",
  },
  {
    id: "athletics",
    label: "Athletics",
    href: "/child/athletics",
    icon: RunIcon,
    gradient: "from-clay-500 to-clay-600",
    glow: "rgba(200,116,92,0.35)",
    bg: "bg-clay-50",
    text: "text-clay-700",
    active: "bg-gradient-to-br from-clay-500 to-clay-600",
  },
  {
    id: "passions",
    label: "Passions",
    href: "/child/passion",
    icon: FlameIcon,
    gradient: "from-sun-500 to-clay-500",
    glow: "rgba(239,162,43,0.3)",
    bg: "bg-sun-50",
    text: "text-clay-700",
    active: "bg-gradient-to-br from-sun-500 to-clay-500",
  },
  {
    id: "champion",
    label: "Champion",
    href: "/child/champion-journey",
    icon: TrophyIcon,
    gradient: "from-sun-500 to-sun-600",
    glow: "rgba(239,162,43,0.35)",
    bg: "bg-sun-50",
    text: "text-clay-600",
    active: "bg-gradient-to-br from-sun-500 to-sun-600",
  },
  {
    id: "games",
    label: "Games & Puzzles",
    href: "/child/activities",
    icon: GamepadIcon,
    gradient: "from-sky-500 to-sky-700",
    glow: "rgba(62,146,184,0.3)",
    bg: "bg-sky-50",
    text: "text-sky-700",
    active: "bg-gradient-to-br from-sky-500 to-sky-700",
  },
];

export function ChildSidebar({ children }: { children: React.ReactNode }) {
  const { session, setSession } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const childId = session?.childId;

  const { data: child } = useQuery({
    queryKey: ["child", childId],
    queryFn: () => fetchChildById(childId!),
    enabled: !!childId,
  });

  const { data: reminders } = useQuery({
    queryKey: ["reminders"],
    queryFn: fetchReminders,
  });

  const streak = (reminders ?? []).filter(
    (r) => r.childId === childId && r.status === "completed"
  ).length;

  function handleLogout() {
    setSession(null);
    router.push("/login");
  }

  function handleNav(href: string) {
    router.push(href);
    setMobileOpen(false);
  }

  // Determine active nav — exact match for dashboard, prefix for others
  function isActive(href: string) {
    if (href === "/child") return pathname === "/child";
    return pathname.startsWith(href);
  }

  const SidebarContent = () => (
    <div className="child-sidebar flex h-full flex-col">
      {/* Logo / Brand */}
      <div className="mb-8 flex items-center gap-2.5 px-1.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-500 font-display text-sm italic text-paper">
          P
        </span>
        <span className="font-display text-lg italic text-ink">
          My World
        </span>
      </div>

      {/* Profile Card */}
      <div className="child-sidebar-profile mb-6">
        <div className="flex items-center gap-3">
          <div className="child-avatar">
            <span>{child?.avatarInitials ?? "?"}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-ink text-[15px]">
              {child?.name?.split(" ")[0] ?? "Explorer"}
            </p>
            <p className="text-[11px] text-stone-400">Super Learner ✨</p>
          </div>
        </div>
        {streak > 0 && (
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-sage-50 border border-sage-100 px-3 py-2">
            <span className="text-base">🔥</span>
            <span className="text-[12px] font-semibold text-sage-700">{streak} tasks done today!</span>
          </div>
        )}
      </div>

      {/* Section Label */}
      <p className="mb-2 px-3.5 text-[11px] font-semibold uppercase tracking-widest text-stone-400">Navigate</p>

      {/* Nav Items */}
      <nav className="flex flex-col gap-1 flex-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <motion.button
              key={item.id}
              onClick={() => handleNav(item.href)}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                "focus-ring group relative flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-left transition-colors text-sm",
                active
                  ? "child-nav-active font-medium text-sage-700"
                  : "text-stone-500 hover:bg-sand-100 hover:text-ink"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-sage-600" />
              )}
              <div
                className={cn(
                  "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg shadow-sm transition-all",
                  active
                    ? `bg-gradient-to-br ${item.gradient}`
                    : "bg-sand-100"
                )}
                style={active ? { boxShadow: `0 3px 10px ${item.glow}` } : {}}
              >
                <Icon className={cn("h-4 w-4", active ? "text-white" : "text-stone-500")} />
              </div>
              <span>{item.label}</span>
              {active && (
                <motion.div
                  layoutId="sidebar-active-pill"
                  className="absolute inset-0 rounded-lg bg-sage-50 -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="mt-4 border-t border-sand-300/60 pt-4 flex flex-col gap-1">
        <motion.button
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push("/child")}
          className="focus-ring flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-sm text-stone-500 transition-colors hover:bg-sand-100 hover:text-ink"
        >
          <ProfileIcon className="h-4 w-4 flex-shrink-0 text-stone-400" />
          <span>Profile</span>
        </motion.button>

        <motion.button
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleLogout}
          className="focus-ring flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-left text-sm text-stone-500 transition-all hover:bg-clay-50 hover:text-clay-700"
        >
          <LogoutIcon className="h-4 w-4 flex-shrink-0" />
          <span>Log Out</span>
        </motion.button>
      </div>
    </div>
  );

  return (
    <div className="child-layout">
      {/* Mobile top bar */}
      <div className="child-mobile-bar">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sage-500 font-display text-xs italic text-paper">
            P
          </span>
          <span className="text-[13px] font-display italic text-ink">
            {child?.name?.split(" ")[0] ?? "Explorer"}&apos;s World
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-full text-stone-500 shadow-clay-btn hover:bg-sand-100"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
            className="child-sidebar-mobile fixed left-0 top-0 z-50 h-full w-[260px] overflow-y-auto p-5 lg:hidden"
          >
            <SidebarContent />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <div className="child-sidebar-desktop p-5 overflow-y-auto">
        <SidebarContent />
      </div>

      {/* Main Content */}
      <main className="child-main overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
