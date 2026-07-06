import {
  mockParent,
  mockChildren,
  mockActivity,
  mockReminders,
  mockWeeklyPlan,
  getMockSummary,
  getPassionData,
  mockPassions,
  mockAthleteProfile,
  mockAthleteStats,
  mockDailyMissions,
  mockDailyRoutine,
  mockNutritionPlan,
  mockSleepData,
  mockLegendAthletes,
  mockCompetitions,
  mockAchievements,
  mockCoachMessages,
  mockWeeklyImprovements,
  mockParentInsights,
} from "@/data/mockData";
import { mockNotifications } from "@/data/mock/notifications";
import { ActivityItem, Child, ChildSummary, Parent, Reminder, WeeklyPlan, PassionDef, PassionData, AthleteProfile, AthleteStats, DailyMission, DailyRoutineItem, NutritionPlan, SleepData, LegendAthlete, Competition, Achievement, CoachMessage, Sport, ProactiveNotification, ReminderType } from "@/types";

// Simulates network latency so loading states are visible in the demo.
function delay<T>(value: T, ms = 350): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// Subscription support for real-time synchronization
type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function notify() {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch (err) {
      console.error("Listener error:", err);
    }
  });
}

// ─── localStorage persistence (cross-tab shared state) ──────────────

const STORAGE_PREFIX = "parent-companion:";
const SK = {
  reminders: `${STORAGE_PREFIX}reminders`,
  activity: `${STORAGE_PREFIX}activity`,
  notifications: `${STORAGE_PREFIX}notifications`,
  weeklyPlan: `${STORAGE_PREFIX}weeklyPlan`,
} as const;

function isClient(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

function saveToStorage(key: string, value: unknown): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded or private mode — fine for a demo
  }
}

function loadFromStorage<T>(key: string): T | null {
  if (!isClient()) return null;
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // corrupted entry — ignore
  }
  return null;
}

// Sync module variables from localStorage (called on storage events from other tabs)
export function syncFromStorage(): void {
  const r = loadFromStorage<Reminder[]>(SK.reminders);
  if (r) reminders = r;
  const a = loadFromStorage<ActivityItem[]>(SK.activity);
  if (a) activity = a;
  const n = loadFromStorage<ProactiveNotification[]>(SK.notifications);
  if (n) notifications = n;
  const w = loadFromStorage<WeeklyPlan>(SK.weeklyPlan);
  if (w) weeklyPlan = w;
}

// Clears persisted state (for testing / reset)
export function clearPersistedState(): void {
  if (!isClient()) return;
  Object.values(SK).forEach((k) => {
    try { localStorage.removeItem(k); } catch { /* ignore */ }
  });
}

// Working copies — initialize from localStorage if available (cross-tab sharing),
// otherwise fall back to mock data.
const storedReminders = loadFromStorage<Reminder[]>(SK.reminders);
export let reminders: Reminder[] = storedReminders ?? [...mockReminders];

const storedActivity = loadFromStorage<ActivityItem[]>(SK.activity);
export let activity: ActivityItem[] = storedActivity ?? [...mockActivity];

const storedNotifications = loadFromStorage<ProactiveNotification[]>(SK.notifications);
export let notifications: ProactiveNotification[] = storedNotifications ?? [...mockNotifications];

const storedWeeklyPlan = loadFromStorage<WeeklyPlan>(SK.weeklyPlan);
export let weeklyPlan: WeeklyPlan = storedWeeklyPlan ?? {
  ...mockWeeklyPlan,
  days: mockWeeklyPlan.days.map((d) => ({ ...d, items: [...d.items] })),
};

export function addActivityEntry(childId: string, kind: ReminderType | "note", label: string) {
  const newActivity: ActivityItem = {
    id: `act_${Math.random().toString(36).slice(2, 9)}`,
    childId,
    kind,
    label,
    occurredAt: new Date().toISOString(),
  };
  activity = [newActivity, ...activity];
  saveToStorage(SK.activity, activity);
}

export function addNotification(message: string, type: ProactiveNotification["type"], priority: ProactiveNotification["priority"] = "medium") {
  const newNotif: ProactiveNotification = {
    id: `notif_${Math.random().toString(36).slice(2, 9)}`,
    type,
    message,
    time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    priority,
    dismissed: false,
  };
  notifications = [newNotif, ...notifications];
  saveToStorage(SK.notifications, notifications);
}

export async function fetchParent(): Promise<Parent> {
  return delay(mockParent);
}

// Mirrors GET /parents/{id}/children
export async function fetchChildren(): Promise<Child[]> {
  return delay(mockChildren);
}

// Mirrors GET /children/{id}/summary
export async function fetchChildSummary(childId: string): Promise<ChildSummary> {
  // Dynamically compute summary counts based on current reminders
  const childReminders = reminders.filter(r => r.childId === childId);
  
  const studyReminders = childReminders.filter(r => r.type === "study");
  const studyCompleted = studyReminders.filter(r => r.status === "completed").length;
  const studyTotal = studyReminders.length;

  const mealReminders = childReminders.filter(r => r.type === "meal");
  const mealCompleted = mealReminders.filter(r => r.status === "completed").length;
  const mealTotal = mealReminders.length;

  const supplementReminders = childReminders.filter(r => r.type === "supplement");
  const supplementCompleted = supplementReminders.filter(r => r.status === "completed").length;
  const supplementTotal = supplementReminders.length;

  const nextAppt = childReminders.find(r => r.type === "appointment" && r.status === "pending");

  const baseSummary = getMockSummary(childId);

  return delay({
    childId,
    date: new Date().toISOString().slice(0, 10),
    meals: {
      logged: mealCompleted,
      target: Math.max(mealTotal, baseSummary.meals.target),
    },
    supplements: {
      taken: supplementCompleted,
      scheduled: Math.max(supplementTotal, baseSummary.supplements.scheduled),
    },
    nextAppointment: nextAppt ? {
      title: nextAppt.title,
      datetime: nextAppt.dueAt,
    } : null,
    pendingAssessments: childReminders.filter(r => r.type === "assessment" && r.status === "pending").length,
    study: {
      completed: studyCompleted,
      assigned: studyTotal,
    },
  });
}

// Mirrors GET /children/{id}/activity?range=
export async function fetchActivity(childId: string): Promise<ActivityItem[]> {
  return delay(activity.filter((a) => a.childId === childId));
}

export async function fetchChildById(childId: string): Promise<Child | undefined> {
  return delay(mockChildren.find((c) => c.id === childId));
}

// Demo-only auth: any email + any non-empty password logs the parent in.
export async function loginParent(
  email: string,
  _password: string
): Promise<{ ok: true; parentId: string } | { ok: false; error: string }> {
  await delay(null, 300);
  if (!email.trim()) return { ok: false, error: "Enter your email." };
  return { ok: true, parentId: mockParent.id };
}

// Demo-only auth: matches the child's name (case-insensitive) and 4-digit PIN.
export async function loginChild(
  name: string,
  pin: string
): Promise<{ ok: true; childId: string } | { ok: false; error: string }> {
  await delay(null, 300);
  const match = mockChildren.find(
    (c) => c.name.toLowerCase() === name.trim().toLowerCase()
  );
  if (!match) return { ok: false, error: "We couldn't find that name." };
  if (match.pin !== pin) return { ok: false, error: "That PIN doesn't match." };
  return { ok: true, childId: match.id };
}

export async function fetchPassions(): Promise<PassionDef[]> {
  return delay([...mockPassions]);
}

export async function fetchPassionData(passionId: string): Promise<PassionData | undefined> {
  return delay(getPassionData(passionId));
}

export async function fetchWeeklyPlan(): Promise<WeeklyPlan> {
  return delay({ ...weeklyPlan, days: weeklyPlan.days.map((d) => ({ ...d, items: [...d.items] })) });
}

export async function updateWeeklyPlan(plan: WeeklyPlan): Promise<WeeklyPlan> {
  weeklyPlan = { ...plan, days: plan.days.map((d) => ({ ...d, items: [...d.items] })) };
  saveToStorage(SK.weeklyPlan, weeklyPlan);
  notify();
  return delay({ ...weeklyPlan, days: weeklyPlan.days.map((d) => ({ ...d, items: [...d.items] })) }, 200);
}

export async function fetchReminders(): Promise<Reminder[]> {
  return delay([...reminders]);
}

export async function createReminder(
  input: Omit<Reminder, "id" | "status">
): Promise<Reminder> {
  const newReminder: Reminder = {
    ...input,
    id: `rem_${Math.random().toString(36).slice(2, 9)}`,
    status: "pending",
  };
  reminders = [newReminder, ...reminders];
  saveToStorage(SK.reminders, reminders);
  
  // Automatically generate activity and notifications
  let displayCategory = input.type.charAt(0).toUpperCase() + input.type.slice(1);
  if (input.type === "study" && input.subject) {
    displayCategory = `${input.subject} Homework`;
  } else if (input.type === "supplement") {
    displayCategory = "Medicine Reminder";
  }
  
  addActivityEntry(input.childId, input.type, `Parent assigned ${displayCategory}.`);
  addNotification(`Parent Assigned Task: ${input.title}`, "encouragement");

  notify();
  return delay(newReminder, 250);
}

export async function updateReminder(
  id: string,
  patch: Partial<Reminder>
): Promise<Reminder> {
  const oldReminder = reminders.find(r => r.id === id);
  
  // Auto-set completedAt when marking completed
  if (patch.status === "completed" && oldReminder?.status !== "completed") {
    patch = { ...patch, completedAt: new Date().toISOString() };
  }
  
  reminders = reminders.map((r) => (r.id === id ? { ...r, ...patch } : r));
  saveToStorage(SK.reminders, reminders);
  const updated = reminders.find((r) => r.id === id);
  if (!updated) throw new Error("Reminder not found");

  // If status changed to completed, generate log & award stars
  if (patch.status === "completed" && oldReminder?.status !== "completed") {
    let displayCategory = updated.type.charAt(0).toUpperCase() + updated.type.slice(1);
    if (updated.type === "study") {
      displayCategory = "Study Assignment";
    } else if (updated.type === "supplement") {
      displayCategory = "Medicine";
    } else if (updated.type === "meal") {
      // e.g. "Breakfast" or "Lunch" from title or default to Meal
      const titleLower = updated.title.toLowerCase();
      if (titleLower.includes("breakfast")) displayCategory = "Breakfast";
      else if (titleLower.includes("lunch")) displayCategory = "Lunch";
      else if (titleLower.includes("dinner")) displayCategory = "Dinner";
      else displayCategory = "Meal";
    }
    
    addActivityEntry(updated.childId, updated.type, `Child completed ${displayCategory}.`);
    addNotification(`Child Completed Task: ${updated.title}`, "encouragement");
    // Award stars notification
    addNotification(`Child Earned Stars!`, "encouragement", "high");
  } else if (patch.status === "pending" && oldReminder?.status === "completed") {
    addActivityEntry(updated.childId, updated.type, `Task marked incomplete: ${updated.title}`);
  } else if (patch.title || patch.dueAt || patch.priority || patch.type) {
    // Other edits (like due date, priority, etc)
    addActivityEntry(updated.childId, updated.type, `Parent updated ${updated.title}.`);
    addNotification(`Parent Updated Task: ${updated.title}`, "encouragement");
  }

  notify();
  return delay(updated, 200);
}

export async function deleteReminder(id: string): Promise<{ id: string }> {
  const target = reminders.find(r => r.id === id);
  reminders = reminders.filter((r) => r.id !== id);
  saveToStorage(SK.reminders, reminders);
  
  if (target) {
    addActivityEntry(target.childId, target.type, `Parent deleted ${target.title}.`);
    addNotification(`Parent Deleted Task: ${target.title}`, "encouragement");
  }

  notify();
  return delay({ id }, 200);
}

// Mirrors POST /notifications/send — in the demo this just logs.
export async function sendNotification(reminder: Reminder): Promise<{ sent: boolean }> {
  console.log(`[mock notification] "${reminder.title}" sent to parent`);
  return delay({ sent: true }, 150);
}

// ─── Champion Journey API ──────────────────────────────────────────────

let athleteProfile: AthleteProfile | null = null;

export async function saveAthleteProfile(profile: AthleteProfile): Promise<AthleteProfile> {
  athleteProfile = profile;
  localStorage.setItem("champion_athlete_profile", JSON.stringify(profile));
  return delay(profile, 300);
}

export async function fetchAthleteProfile(): Promise<AthleteProfile | null> {
  if (athleteProfile) return delay(athleteProfile);
  const stored = typeof window !== "undefined" ? localStorage.getItem("champion_athlete_profile") : null;
  if (stored) {
    athleteProfile = JSON.parse(stored);
    return delay(athleteProfile);
  }
  return delay(mockAthleteProfile);
}

export async function fetchAthleteStats(): Promise<AthleteStats> {
  return delay(mockAthleteStats());
}

export async function fetchDailyMissions(): Promise<DailyMission[]> {
  return delay([...mockDailyMissions]);
}

export async function updateMission(missionId: string, patch: Partial<DailyMission>): Promise<DailyMission> {
  return delay({ ...mockDailyMissions.find((m) => m.id === missionId)!, ...patch });
}

export async function fetchDailyRoutine(): Promise<DailyRoutineItem[]> {
  return delay([...mockDailyRoutine]);
}

export async function fetchNutritionPlan(): Promise<NutritionPlan> {
  return delay({ ...mockNutritionPlan });
}

export async function fetchSleepData(): Promise<SleepData> {
  return delay({ ...mockSleepData });
}

export async function fetchLegendAthletes(): Promise<LegendAthlete[]> {
  return delay([...mockLegendAthletes]);
}

export async function fetchLegendAthlete(id: string): Promise<LegendAthlete | undefined> {
  return delay(mockLegendAthletes.find((a) => a.id === id));
}

export async function fetchCompetitions(): Promise<Competition[]> {
  return delay([...mockCompetitions]);
}

export async function fetchAchievements(): Promise<Achievement[]> {
  return delay([...mockAchievements]);
}

export async function fetchCoachMessages(): Promise<CoachMessage[]> {
  return delay([...mockCoachMessages]);
}

export async function sendCoachMessage(
  sport: Sport,
  text: string,
  history?: { role: "coach" | "athlete"; text: string }[]
): Promise<CoachMessage> {
  try {
    const [
      children,
      profile,
      stats,
      missions,
      routine,
      nutrition,
      sleep,
      achievements,
      improvements,
      insights,
    ] = await Promise.all([
      fetchChildren(),
      fetchAthleteProfile(),
      fetchAthleteStats(),
      fetchDailyMissions(),
      fetchDailyRoutine(),
      fetchNutritionPlan(),
      fetchSleepData(),
      fetchAchievements(),
      fetchWeeklyImprovements(),
      fetchParentInsights(),
    ]);

    const childName = children[0]?.name || "Champion";

    const { headCoachService } = await import("@/lib/services/agents/headCoach.service");
    const { memoryService } = await import("@/lib/services/agents/memory.service");

    const context = memoryService.createContext({
      childName,
      sport,
      query: text,
      history: history || [],
      profile: profile || {},
      stats: stats || {},
      missions: missions || [],
      routine: routine || [],
      nutrition: nutrition || null,
      sleep: sleep || null,
      achievements: achievements || [],
      improvements: improvements || [],
      insights: insights || null,
    });

    const result = await headCoachService.processQuery(context);
    const response = result.text;

    const msg: CoachMessage = {
      id: `coach_${Math.random().toString(36).slice(2, 9)}`,
      role: "coach",
      text: response,
      timestamp: new Date().toISOString(),
    };
    return delay(msg, 500);
  } catch (err) {
    console.error("Coach LLM error:", err);
    const msg: CoachMessage = {
      id: `coach_${Math.random().toString(36).slice(2, 9)}`,
      role: "coach",
      text: "Sorry champion, my coaching brain stumbled! Can you ask that again? 💪",
      timestamp: new Date().toISOString(),
    };
    return delay(msg, 500);
  }
}

export async function fetchWeeklyImprovements(): Promise<typeof mockWeeklyImprovements> {
  return delay([...mockWeeklyImprovements]);
}

export async function fetchParentInsights(): Promise<typeof mockParentInsights> {
  return delay({ ...mockParentInsights });
}
