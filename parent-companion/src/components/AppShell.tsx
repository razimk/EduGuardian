"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useSession } from "@/lib/session";
import { fetchParent } from "@/lib/mockApi";
import { AIAssistant } from "./AIAssistant";
import {
  DashboardIcon,
  RemindersIcon,
  SettingsIcon,
  AssignIcon,
  LogoutIcon,
  MedicineIcon,
  SparkleIcon,
  ProfileIcon,
  StarIcon,
  CalendarIcon,
  ChartIcon,
  HealthIcon,
  ExpenseIcon,
  ActivityIcon,
  RewardIcon,
  NotificationIcon,
  ResourceIcon,
} from "./icons";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
      { href: "/performance", label: "Performance", icon: StarIcon },
      { href: "/calendar", label: "Calendar", icon: CalendarIcon },
    ],
  },
  {
    label: "Schedule",
    items: [
      { href: "/reminders", label: "Reminders", icon: RemindersIcon },
      { href: "/medicine", label: "Medicine", icon: MedicineIcon },
      { href: "/assign", label: "Assign Study", icon: AssignIcon },
    ],
  },
  {
    label: "Tracking",
    items: [
      { href: "/progress", label: "Progress", icon: ChartIcon },
      { href: "/health", label: "Health", icon: HealthIcon },
      { href: "/expenses", label: "Expenses", icon: ExpenseIcon },
      { href: "/activity", label: "Activity", icon: ActivityIcon },
    ],
  },
  {
    label: "Engagement",
    items: [
      { href: "/rewards", label: "Rewards", icon: RewardIcon },
      { href: "/notifications", label: "Notifications", icon: NotificationIcon },
      { href: "/resources", label: "Resources", icon: ResourceIcon },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { setSession } = useSession();
  const { data: parent } = useQuery({ queryKey: ["parent"], queryFn: fetchParent });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);

  function handleLogout() {
    setSession(null);
    router.push("/login");
  }

  const initials = parent?.name
    ? parent.name
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "P";

  function NavItems({ mobileClose }: { mobileClose?: () => void }) {
    const linkClass = (active: boolean) =>
      cn(
        "focus-ring flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-sm transition-colors",
        active
          ? "bg-sage-50 font-medium text-sage-700 dark:bg-sage-500/20 dark:text-sage-300"
          : "text-stone-500 hover:bg-sand-100 hover:text-ink dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-ink"
      );

    const iconClass = "h-4 w-4 flex-shrink-0";

    return (
      <>
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-2">
            <p className="mb-1 px-3.5 text-[11px] font-semibold uppercase tracking-widest text-stone-400">
              {group.label}
            </p>
            {group.items.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={mobileClose}
                  className={cn(linkClass(active), "relative")}
                >
                  {active && (
                    <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-sage-600" />
                  )}
                  <Icon className={iconClass} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}
      </>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-paper overscroll-none">
      {/* Mobile top bar */}
      <div className="z-30 flex flex-shrink-0 items-center justify-between border-b border-sand-300/70 bg-paper/95 px-5 py-3.5 backdrop-blur-sm md:hidden">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sage-500 font-display text-xs italic text-paper">
            P
          </span>
          <span className="font-display text-base italic text-ink">
            Parent Companion
          </span>
        </div>
        <button
          onClick={() => setMobileNavOpen((v) => !v)}
          aria-label="Toggle navigation"
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-full text-stone-500 shadow-clay-btn hover:bg-sand-100 dark:text-stone-400 dark:hover:bg-white/10"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {mobileNavOpen && (
        <nav className="flex-shrink-0 border-b border-sand-300/70 bg-white/80 px-5 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            <NavItems mobileClose={() => setMobileNavOpen(false)} />
            <button
              onClick={() => { setAiPanelOpen(true); setMobileNavOpen(false); }}
              className="focus-ring mt-1 flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-sage-500 to-sage-600 px-3.5 py-2.5 text-sm font-medium text-white transition-colors hover:from-sage-600 hover:to-sage-700"
            >
              <SparkleIcon className="h-4 w-4 flex-shrink-0" />
              AI Co-pilot
            </button>
            <Link
              href="/profile"
              onClick={() => setMobileNavOpen(false)}
              className="focus-ring flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm text-stone-500 transition-colors hover:bg-sand-100 hover:text-ink dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-ink"
            >
              <ProfileIcon className="h-4 w-4 flex-shrink-0" />
              Profile
            </Link>
            <Link
              href="/settings"
              onClick={() => setMobileNavOpen(false)}
              className="focus-ring flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-sm text-stone-500 transition-colors hover:bg-sand-100 hover:text-ink dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-ink"
            >
              <SettingsIcon className="h-4 w-4 flex-shrink-0" />
              Settings
            </Link>
            <button
              onClick={handleLogout}
              className="focus-ring flex items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-sm text-stone-500 transition-all hover:bg-clay-50 hover:text-clay-700 hover:shadow-clay-btn dark:text-stone-400 dark:hover:bg-clay-500/15 dark:hover:text-clay-400"
            >
              <LogoutIcon className="h-4 w-4 flex-shrink-0" />
              Log out
            </button>
          </div>
        </nav>
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden w-64 flex-shrink-0 flex-col justify-between overflow-y-auto overscroll-none border-r border-sand-300/70 bg-white/40 px-5 py-6 md:flex">
          <div>
            <div className="mb-8 flex items-center gap-2.5 px-1.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-500 font-display text-sm italic text-paper">
                P
              </span>
              <span className="font-display text-lg italic text-ink">
                Parent Companion
              </span>
            </div>
            <NavItems />

            {/* AI Co-pilot — special styled button */}
            <button
              onClick={() => setAiPanelOpen(true)}
              className="focus-ring mt-3 flex w-full items-center gap-2.5 rounded-xl bg-gradient-to-r from-sage-500 to-sage-600 px-3.5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:from-sage-600 hover:to-sage-700 hover:shadow"
            >
              <SparkleIcon className="h-4 w-4 flex-shrink-0" />
              AI Co-pilot
            </button>

            {/* Separator */}
            <div className="my-4 border-t border-sand-300/60" />

            {/* Secondary actions */}
            <Link
              href="/profile"
              className={cn(
                "focus-ring flex w-full items-center gap-2.5 rounded-lg px-3.5 py-2 text-sm transition-colors",
                pathname === "/profile"
                  ? "bg-sage-50 font-medium text-sage-700 dark:bg-sage-500/20 dark:text-sage-300"
                  : "text-stone-500 hover:bg-sand-100 hover:text-ink dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-ink"
              )}
            >
              <ProfileIcon className="h-4 w-4 flex-shrink-0" />
              Profile
            </Link>
            <Link
              href="/settings"
              className={cn(
                "focus-ring flex w-full items-center gap-2.5 rounded-lg px-3.5 py-2 text-sm transition-colors",
                pathname === "/settings"
                  ? "bg-sage-50 font-medium text-sage-700 dark:bg-sage-500/20 dark:text-sage-300"
                  : "text-stone-500 hover:bg-sand-100 hover:text-ink dark:text-stone-400 dark:hover:bg-white/10 dark:hover:text-ink"
              )}
            >
              <SettingsIcon className="h-4 w-4 flex-shrink-0" />
              Settings
            </Link>
          </div>

          {/* Bottom: user profile + logout */}
          <div className="flex flex-col gap-2 pt-4">
            <div className="flex items-center gap-2.5 rounded-2xl border border-sand-300 bg-white/70 px-3.5 py-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-sage-100 text-xs font-medium text-sage-700">
                {initials}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-medium text-ink">{parent?.name ?? "Parent"}</p>
                <p className="truncate text-xs text-stone-400">{parent?.email}</p>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-sand-100 px-4 py-2.5 shadow-clay-inset dark:bg-white/10">
              <p className="text-xs leading-relaxed text-stone-500">
                <span className="font-medium text-ink">Mock</span> preview
              </p>
              <button
                onClick={handleLogout}
                className="focus-ring flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs text-stone-500 transition-colors hover:bg-clay-50 hover:text-clay-700 dark:text-stone-400 dark:hover:bg-clay-500/15 dark:hover:text-clay-400"
              >
                <LogoutIcon className="h-3.5 w-3.5" />
                Log out
              </button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto overscroll-none px-5 py-7 md:px-10 md:py-10">
          {children}
        </main>
      </div>

      <AIAssistant open={aiPanelOpen} onClose={() => setAiPanelOpen(false)} />
    </div>
  );
}
