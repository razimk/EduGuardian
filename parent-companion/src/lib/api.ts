const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

// In-process pub/sub for cross-component sync
type Listener = () => void;
const listeners = new Set<Listener>();

export function subscribe(cb: Listener): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function notify(): void {
  listeners.forEach((cb) => cb());
}

export function syncFromStorage(): void {
  // placeholder: could re-read localStorage caches here
}

function getToken(): string | null {
  try {
    return sessionStorage.getItem("parent-companion:token");
  } catch {
    return null;
  }
}

export function setToken(token: string | null): void {
  try {
    if (token) sessionStorage.setItem("parent-companion:token", token);
    else sessionStorage.removeItem("parent-companion:token");
  } catch {
    // ignore
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });

  if (res.status === 204) return undefined as T;

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }

  return data;
}

import {
  ActivityItem,
  Child,
  ChildSummary,
  Parent,
  Reminder,
  WeeklyPlan,
  PassionDef,
  PassionData,
  AthleteProfile,
  AthleteStats,
  DailyMission,
  DailyRoutineItem,
  NutritionPlan,
  SleepData,
  LegendAthlete,
  Competition,
  Achievement,
  CoachMessage,
  Sport,
  ParentInsights,
} from "@/types";
// Auth
export async function loginParent(
  email: string,
  password: string
): Promise<{ ok: true; parentId: string } | { ok: false; error: string }> {
  try {
    const data = await request<{ token: string; user: { id: string } }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setToken(data.token);
    return { ok: true, parentId: data.user.id };
  } catch (e: unknown) {
    return { ok: false, error: e instanceof Error ? e.message : "Login failed" };
  }
}

export async function loginChild(
  name: string,
  pin: string
): Promise<{ ok: true; childId: string } | { ok: false; error: string }> {
  try {
    const children = await request<Child[]>("/children");
    const match = children.find(
      (c) => c.name.toLowerCase() === name.trim().toLowerCase()
    );
    if (!match) return { ok: false, error: "We couldn't find that name." };
    if (match.pin !== pin) return { ok: false, error: "That PIN doesn't match." };
    return { ok: true, childId: match.id };
  } catch {
    return { ok: false, error: "Unable to verify child" };
  }
}

export async function registerUser(
  email: string,
  password: string,
  name: string
): Promise<{ ok: true; parentId: string } | { ok: false; error: string }> {
  try {
    const data = await request<{ token: string; user: { id: string } }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password, name }),
    });
    setToken(data.token);
    return { ok: true, parentId: data.user.id };
  } catch (e: unknown) {
    return { ok: false, error: e instanceof Error ? e.message : "Registration failed" };
  }
}

// Parent
export async function fetchParent(): Promise<Parent> {
  const data = await request<{ id: string; email: string; name: string; phone?: string; age?: number; createdAt: string }>("/auth/me");
  return {
    id: data.id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    age: data.age,
  };
}

// Children
function toChild(raw: any): Child {
  return {
    id: raw.id,
    externalGenexcelId: raw.externalGenexcelId ?? "",
    name: raw.name,
    avatarInitials: raw.avatarInitials ?? raw.name.charAt(0).toUpperCase(),
    linkedAt: raw.linkedAt ?? raw.createdAt ?? new Date().toISOString(),
    pin: raw.pin ?? "",
    age: raw.age ?? undefined,
    grade: raw.grade ?? undefined,
  };
}

export async function fetchChildren(): Promise<Child[]> {
  const raw = await request<any[]>("/children");
  return raw.map(toChild);
}

export async function fetchChildById(childId: string): Promise<Child> {
  const raw = await request<any>(`/children/${childId}`);
  return toChild(raw);
}

export async function createChild(input: { name: string; pin?: string; age?: string; grade?: string }): Promise<Child> {
  const raw = await request<any>("/children", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return toChild(raw);
}

export async function updateChild(id: string, input: { name?: string; pin?: string; age?: string; grade?: string }): Promise<Child> {
  const raw = await request<any>(`/children/${id}`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
  return toChild(raw);
}

export async function deleteChild(id: string): Promise<void> {
  await request(`/children/${id}`, { method: "DELETE" });
}

// Summary
export async function fetchChildSummary(childId: string): Promise<ChildSummary> {
  return request<ChildSummary>(`/children/${childId}/summary`);
}

// Activity
export async function fetchActivity(childId: string): Promise<ActivityItem[]> {
  return request<ActivityItem[]>(`/children/${childId}/activity`);
}

export async function logActivity(
  childId: string,
  kind: ActivityItem["kind"],
  label: string
): Promise<ActivityItem> {
  return request<ActivityItem>(`/children/${childId}/activity`, {
    method: "POST",
    body: JSON.stringify({ kind, label, occurredAt: new Date().toISOString() }),
  });
}

// Reminders
export async function fetchReminders(): Promise<Reminder[]> {
  const children = await fetchChildren();
  if (children.length === 0) return [];
  return request<Reminder[]>(`/children/${children[0].id}/reminders`);
}

export async function createReminder(
  input: Omit<Reminder, "id" | "status">
): Promise<Reminder> {
  const children = await fetchChildren();
  return request<Reminder>(`/children/${children[0].id}/reminders`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function updateReminder(
  id: string,
  patch: Partial<Reminder>
): Promise<Reminder> {
  const children = await fetchChildren();
  return request<Reminder>(`/children/${children[0].id}/reminders/${id}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

export async function deleteReminder(id: string): Promise<{ id: string }> {
  const children = await fetchChildren();
  await request(`/children/${children[0].id}/reminders/${id}`, { method: "DELETE" });
  return { id };
}

// Study Plan
export async function fetchWeeklyPlan(): Promise<WeeklyPlan> {
  const children = await fetchChildren();
  const plan = await request<{ weekLabel: string; items: { day: string; subject: string; topic: string }[] } | null>(
    `/children/${children[0].id}/study-plan`
  );
  if (!plan) throw new Error("No study plan found");
  const daysMap: Record<string, WeeklyPlan["days"][0]> = {};
  for (const item of plan.items) {
    if (!daysMap[item.day]) daysMap[item.day] = { day: item.day, items: [] };
    daysMap[item.day].items.push({ subject: item.subject as any, topic: item.topic });
  }
  return { weekLabel: plan.weekLabel, days: Object.values(daysMap) };
}

export async function updateWeeklyPlan(plan: WeeklyPlan): Promise<WeeklyPlan> {
  const children = await fetchChildren();
  await request(`/children/${children[0].id}/study-plan`, {
    method: "PUT",
    body: JSON.stringify({ weekLabel: plan.weekLabel, days: plan.days }),
  });
  return plan;
}

// Passions
export async function fetchPassions(): Promise<PassionDef[]> {
  return request<PassionDef[]>("/passions");
}

export async function fetchPassionData(passionId: string): Promise<PassionData | undefined> {
  const children = await fetchChildren();
  const [passions, childPassions] = await Promise.all([
    request<PassionDef[]>("/passions"),
    children.length > 0
      ? request<{
          id: string;
          passionId: string;
          selectedAt: string;
          level: string;
          progress: number;
          daysPracticed: number;
          completedLessons: number;
          currentStreak: number;
          currentStageIndex: number;
          practicePlan: any;
          passion: PassionDef;
        }[]>(`/children/${children[0].id}/passions`)
      : Promise.resolve([]),
  ]);
  const passion = passions.find((p) => p.id === passionId);
  if (!passion) return undefined;
  const cp = childPassions.find((p) => p.passionId === passionId || p.passion?.id === passionId);
  return {
    passion,
    progress: {
      passionId,
      selectedAt: cp?.selectedAt ?? new Date().toISOString(),
      level: (cp?.level as any) ?? "Beginner",
      progress: cp?.progress ?? 0,
      daysPracticed: cp?.daysPracticed ?? 0,
      completedLessons: cp?.completedLessons ?? 0,
      currentStreak: cp?.currentStreak ?? 0,
      currentStageIndex: cp?.currentStageIndex ?? 0,
      stages: [],
      practicePlan: cp?.practicePlan ?? { warmUp: "", skillPractice: "", physicalExercise: "", coolDown: "" },
    },
    roadmap: [],
    resources: [],
    quote: "",
  };
}

// Notifications
export async function sendNotification(_reminder: Reminder): Promise<{ sent: boolean }> {
  return { sent: true };
}

// ─── Champion Journey ──────────────────────────────────────────────────

export async function saveAthleteProfile(profile: AthleteProfile): Promise<AthleteProfile> {
  const children = await fetchChildren();
  return request<AthleteProfile>(`/children/${children[0].id}/athlete-profile`, {
    method: "PUT",
    body: JSON.stringify(profile),
  });
}

export async function fetchAthleteProfile(): Promise<AthleteProfile | null> {
  const children = await fetchChildren();
  return await request<AthleteProfile>(`/children/${children[0].id}/athlete-profile`);
}

export async function fetchAthleteStats(): Promise<AthleteStats> {
  const children = await fetchChildren();
  return await request<AthleteStats>(`/children/${children[0].id}/stats/latest`);
}

export async function fetchDailyMissions(): Promise<DailyMission[]> {
  const children = await fetchChildren();
  return request<DailyMission[]>(`/children/${children[0].id}/missions`);
}

export async function updateMission(
  missionId: string,
  patch: Partial<DailyMission>
): Promise<DailyMission> {
  const children = await fetchChildren();
  return request<DailyMission>(`/children/${children[0].id}/missions/${missionId}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

export async function fetchDailyRoutine(): Promise<DailyRoutineItem[]> {
  const children = await fetchChildren();
  return await request<DailyRoutineItem[]>(`/children/${children[0].id}/routine`);
}

export async function fetchNutritionPlan(): Promise<NutritionPlan> {
  const children = await fetchChildren();
  return await request<NutritionPlan>(`/children/${children[0].id}/nutrition`);
}

export async function fetchSleepData(): Promise<SleepData> {
  const children = await fetchChildren();
  const records = await request<{ duration: number; quality: string }[]>(`/children/${children[0].id}/sleep`);
  if (records.length === 0) {
    return { duration: 0, quality: "good", status: "pending" };
  }
  return {
    duration: records[0].duration,
    quality: records[0].quality as SleepData["quality"],
    status: "tracked",
  };
}

export async function fetchLegendAthletes(): Promise<LegendAthlete[]> {
  return await request<LegendAthlete[]>("/legends");
}

export async function fetchLegendAthlete(id: string): Promise<LegendAthlete | undefined> {
  try {
    return await request<LegendAthlete>(`/legends/${id}`);
  } catch {
    return undefined;
  }
}

export async function fetchCompetitions(): Promise<Competition[]> {
  const children = await fetchChildren();
  return request<Competition[]>(`/children/${children[0].id}/competitions`);
}

export async function fetchAchievements(): Promise<Achievement[]> {
  const children = await fetchChildren();
  const [allAchievements, childAchievements] = await Promise.all([
    request<{ id: string; title: string; description: string; emoji: string; xp: number }[]>("/achievements"),
    children.length > 0
      ? request<{ achievementId: string; unlockedAt: string }[]>(`/children/${children[0].id}/achievements`)
      : Promise.resolve([]),
  ]);
  const unlockedMap = new Map(childAchievements.map((ca) => [ca.achievementId, ca.unlockedAt]));
  return allAchievements.map((a) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    emoji: a.emoji,
    xp: a.xp,
    unlocked: unlockedMap.has(a.id),
    unlockedAt: unlockedMap.get(a.id),
  }));
}

export async function fetchCoachMessages(): Promise<CoachMessage[]> {
  const children = await fetchChildren();
  return request<CoachMessage[]>(`/children/${children[0].id}/coach`);
}

export async function sendCoachMessage(sport: Sport, text: string): Promise<CoachMessage> {
  const children = await fetchChildren();
  const result = await request<{ coach: CoachMessage }>(`/children/${children[0].id}/coach`, {
    method: "POST",
    body: JSON.stringify({ role: "athlete", text }),
  });
  return result.coach;
}

export async function fetchWeeklyImprovements(): Promise<{ week: string; strength: number; speed: number; endurance: number; agility: number }[]> {
  const children = await fetchChildren();
  return await request<{ week: string; strength: number; speed: number; endurance: number; agility: number }[]>(`/children/${children[0].id}/stats/improvements`);
}

export async function fetchParentInsights(): Promise<ParentInsights> {
  const children = await fetchChildren();
  return await request<ParentInsights>(`/children/${children[0].id}/insights`);
}
