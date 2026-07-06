export type ReminderType =
  | "meal"
  | "supplement"
  | "appointment"
  | "assessment"
  | "study"
  | "water"
  | "exercise"
  | "sleep"
  | "custom"
  | "mission";
export type ReminderRepeat = "none" | "daily" | "weekly";
export type ReminderStatus = "pending" | "completed";

export const SUBJECTS = [
  "Math",
  "Science",
  "English",
  "Social Studies",
  "Computer Science",
] as const;
export type Subject = (typeof SUBJECTS)[number];

export interface Reminder {
  id: string;
  childId: string;
  title: string;
  type: ReminderType;
  dueAt: string; // ISO datetime
  repeat: ReminderRepeat;
  status: ReminderStatus;
  notes?: string;
  subject?: Subject; // only set when type === "study"
  topic?: string; // only set when type === "study", e.g. "Fractions"
  
  // Shared Task Model additions
  description?: string;
  category?: string;
  assignedBy?: string;
  assignedTo?: string;
  createdAt?: string;
  dueDate?: string;
  priority?: "low" | "medium" | "high";
  completedAt?: string;
  starsReward?: number;
  progress?: number;
}

export interface Child {
  id: string;
  externalGenexcelId: string;
  name: string;
  avatarInitials: string;
  linkedAt: string;
  pin: string; // 4-digit PIN used for child login (demo only, not secure)
  age?: string;
  grade?: string;
}

export interface Parent {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatarInitials?: string;
  age?: number;
}

export type Role = "parent" | "child";

export interface Session {
  role: Role;
  parentId?: string;
  childId?: string;
}

// Mirrors GET /children/{id}/summary
export interface ChildSummary {
  childId: string;
  date: string;
  meals: {
    logged: number;
    target: number;
  };
  supplements: {
    taken: number;
    scheduled: number;
  };
  nextAppointment: {
    title: string;
    datetime: string;
  } | null;
  pendingAssessments: number;
  study: {
    completed: number;
    assigned: number;
  };
}

export interface WeeklyPlanItem {
  subject: Subject;
  topic: string;
}

export interface WeeklyPlanDay {
  day: string;
  items: WeeklyPlanItem[];
}

export interface WeeklyPlan {
  weekLabel: string;
  days: WeeklyPlanDay[];
}

export interface RoadmapStage {
  id: string;
  name: string;
  description: string;
  completed: boolean;
  locked: boolean;
}

export interface PracticePlan {
  warmUp: string;
  skillPractice: string;
  physicalExercise: string;
  coolDown: string;
}

export interface LearningResource {
  title: string;
  type: "tutorial" | "article" | "video" | "tip";
  url?: string;
  content: string;
}

export interface PassionDef {
  id: string;
  name: string;
  emoji: string;
  category: string;
}

export interface PassionProgress {
  passionId: string;
  selectedAt: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  progress: number;
  daysPracticed: number;
  completedLessons: number;
  currentStreak: number;
  currentStageIndex: number;
  stages: RoadmapStage[];
  practicePlan: PracticePlan;
}

export interface PassionData {
  passion: PassionDef;
  progress: PassionProgress;
  roadmap: RoadmapStage[];
  resources: LearningResource[];
  quote: string;
}

// Mirrors GET /children/{id}/activity
export interface ActivityItem {
  id: string;
  childId: string;
  kind: ReminderType | "note";
  label: string;
  occurredAt: string;
}

export interface AIMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: string;
}

export type AIInsightType = "alert" | "tip" | "praise" | "suggestion";

export interface AIInsight {
  id: string;
  type: AIInsightType;
  title: string;
  description: string;
}

export type TaskStatus = "pending" | "completed";
export type TaskPriority = "low" | "medium" | "high";
export type TaskCategory = "meal" | "supplement" | "appointment" | "assessment" | "study" | "water" | "exercise" | "sleep" | "medicine" | "mission";

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  assignedBy: string;
  assignedTo: string;
  createdAt: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  completedAt?: string;
  starsReward: number;
  progress: number;
  notes?: string;
  // Study-specific
  subject?: Subject;
  topic?: string;
  // Medicine-specific  
  frequency?: string;
  timing?: string;
}

export interface NotificationEvent {
  id: string;
  type: "task_assigned" | "task_updated" | "task_due_soon" | "task_overdue" | "child_completed" | "child_earned_stars";
  message: string;
  timestamp: string;
  read: boolean;
  taskId?: string;
}

// ─── Champion Journey Types ────────────────────────────────────────────

export type Sport =
  | "football"
  | "running"
  | "cricket"
  | "basketball"
  | "badminton"
  | "swimming"
  | "athletics"
  | "volleyball"
  | "martial_arts"
  | "cycling"
  | "gymnastics";

export type FitnessLevel = "sedentary" | "lightly_active" | "active" | "very_active";
export type ExperienceLevel = "beginner" | "intermediate" | "advanced";
export type TrainingTime = "morning" | "evening" | "weekends";
export type AthleteLevel = "beginner" | "rookie" | "athlete" | "competitor" | "elite" | "champion" | "legend";

export interface AthleteProfile {
  age: number;
  gender: string;
  height: number;
  weight: number;
  schoolGrade: string;
  fitnessLevel: FitnessLevel;
  sportsInterested: Sport[];
  primarySport: Sport;
  secondarySport?: Sport;
  experienceLevel: ExperienceLevel;
  trainingDaysPerWeek: number;
  availableTrainingTime: TrainingTime[];
  previousInjuries: string;
  medicalRestrictions: string;
  availableEquipment: string;
  goals: string[];
  dreamAthlete: string;
  createdAt: string;
}

export interface AthleteStats {
  strength: number;
  speed: number;
  endurance: number;
  flexibility: number;
  agility: number;
  balance: number;
  reactionTime: number;
  sleep: number;
  hydration: number;
  trainingConsistency: number;
  mood: number;
  overallScore: number;
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  xp: number;
  coins: number;
  progress: number;
  target: number;
  completed: boolean;
  emoji: string;
}

export interface DailyRoutineItem {
  time: string;
  label: string;
  emoji: string;
  category: "morning" | "training" | "school" | "recovery" | "evening" | "night";
}

export interface MealRecommendation {
  meal: string;
  items: string[];
  explanation: string;
  emoji: string;
}

export interface NutritionPlan {
  breakfast: MealRecommendation;
  lunch: MealRecommendation;
  dinner: MealRecommendation;
  snacks: MealRecommendation;
  hydration: string[];
  preWorkout: string[];
  postWorkout: string[];
  healthyAlternatives: string[];
}

export interface SleepData {
  duration: number;
  quality: "poor" | "fair" | "good" | "excellent";
  status: "tracked" | "pending";
}

export interface LegendAthlete {
  id: string;
  name: string;
  sport: string;
  emoji: string;
  biography: string;
  dailyRoutine: string;
  diet: string;
  training: string;
  sleepAndRecovery: string;
  challenges: string[];
  failures: string[];
  achievements: string[];
  mindset: string[];
  lessons: string[];
}

export interface Competition {
  id: string;
  name: string;
  date: string;
  countdown: number;
  preparationChecklist: string[];
  trainingSuggestions: string[];
  nutritionSuggestions: string[];
  recoveryPlan: string[];
  mentalPreparation: string[];
  completed: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlocked: boolean;
  unlockedAt?: string;
  xp: number;
}

export interface CoachMessage {
  id: string;
  role: "coach" | "athlete";
  text: string;
  timestamp: string;
}

// ─── Living Coach Engine Types ─────────────────────────────────────────

export type CoachPersonalityType = "friendly" | "champion" | "strict" | "teacher" | "motivational";

export interface CoachMemory {
  favoriteSport: string;
  dreamGoal: string;
  strength: string;
  weakness: string;
  preferredTrainingTime: string;
  lastInjury: string;
  currentFocus: string;
  upcomingCompetition: string;
  coachNotes: string;
  currentMotivation: number;
  lastConversationTopics: string[];
  rememberedHealthIssues: string[];
}

export interface DailyBriefing {
  date: string;
  greeting: string;
  yesterdaySummary: {
    missionsCompleted: number;
    missionsTotal: number;
    recoveryScore: number;
    sleepHours: number;
  };
  todayStrategy: string[];
  competitionCountdown: number | null;
  coachConfidence: number;
  planAccepted: boolean;
}

export interface DecisionItem {
  area: string;
  decision: string;
  status: "on_track" | "attention" | "critical";
  confidence: number;
  reason: string;
}

export interface CoachDecisions {
  training: DecisionItem;
  recovery: DecisionItem;
  nutrition: DecisionItem;
  hydration: DecisionItem;
  mindset: DecisionItem;
  competition: DecisionItem;
}

export interface PlanItem {
  time: string;
  label: string;
  emoji: string;
  duration: string;
  priority: "high" | "medium" | "low";
  reason: string;
}

export interface AdaptivePlan {
  date: string;
  title: string;
  items: PlanItem[];
}

export interface WeeklyReview {
  weekLabel: string;
  training: number;
  nutrition: number;
  recovery: number;
  consistency: number;
  mindset: number;
  achievements: number;
  biggestImprovement: string;
  needsAttention: string;
  coachSummary: string;
}

export interface MonthlyReview {
  monthLabel: string;
  narrative: string;
  improvements: string[];
  declines: string[];
  nextMonthFocus: string[];
}

export interface PerformancePrediction {
  metric: string;
  currentValue: string;
  predictedValue: string;
  estimatedWeeks: number;
  confidence: number;
}

export interface GoalNode {
  id: string;
  title: string;
  description: string;
  type: "dream" | "national" | "state" | "district" | "current" | "daily";
  emoji: string;
  completed: boolean;
  children?: GoalNode[];
}

export interface CoachInsight {
  area: string;
  insight: string;
  suggestion: string;
  risk: "low" | "medium" | "high";
  confidence: number;
  trend: "up" | "down" | "stable";
}

export interface TimelineEvent {
  day: string;
  emoji: string;
  description: string;
  type: "positive" | "negative" | "neutral";
}

export interface ProactiveNotification {
  id: string;
  type: "hydrate" | "stretch" | "competition" | "sleep" | "protein" | "encouragement";
  message: string;
  time: string;
  priority: "high" | "medium" | "low";
  dismissed: boolean;
}

export interface SmartMission {
  id: string;
  title: string;
  description: string;
  emoji: string;
  xp: number;
  reason: string;
  duration: string;
}
