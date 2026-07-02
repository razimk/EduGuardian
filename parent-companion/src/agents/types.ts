export interface AgentContext {
  childName: string;
  sport: string;
  query: string;
  history: { role: "coach" | "athlete"; text: string }[];
  profile: Record<string, any>;
  stats: Record<string, any>;
  missions: Record<string, any>[];
  routine: Record<string, any>[];
  nutrition: Record<string, any> | null;
  sleep: Record<string, any> | null;
  achievements: Record<string, any>[];
  improvements: Record<string, any>[];
  insights: Record<string, any> | null;
  memory: AthleteMemory | null;
}

export interface AgentOutput {
  content: string;
  data?: Record<string, any> | null;
  confidence: number;
}

export interface AthleteMemory {
  name: string;
  age: number;
  sport: string;
  goals: string[];
  weaknesses: string[];
  strengths: string[];
  favoriteExercises: string[];
  preferredCoachingStyle: "friendly" | "champion" | "strict" | "teacher" | "motivational";
  competitionHistory: { event: string; date: string; result: string }[];
  achievements: string[];
  conversationHistory: { role: string; summary: string }[];
  currentInjuries: string;
  coachNotes: string;
  lastWeekPerformance: string;
  createdAt: string;
  updatedAt: string;
}

export interface DailyPlan {
  date: string;
  warmup: string;
  skillDrills: string[];
  strengthWork: string[];
  cardio: string;
  cooldown: string;
  recovery: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: number;
  equipment: string[];
}

export interface WeeklyPlan {
  weekLabel: string;
  days: DailyPlan[];
  focus: string;
}

export interface TrainingRecommendation {
  type: string;
  warmup: string;
  mainDrills: { name: string; sets: number; reps: string; duration: string }[];
  strengthExercises: { name: string; sets: number; reps: number }[];
  cardio: { type: string; duration: string; intensity: string };
  cooldown: string[];
  difficulty: string;
  duration: string;
  equipment: string[];
}

export interface NutritionPlan {
  breakfast: { items: string[]; timing: string; explanation: string };
  lunch: { items: string[]; timing: string; explanation: string };
  dinner: { items: string[]; timing: string; explanation: string };
  snacks: { items: string[]; timing: string; explanation: string };
  hydration: { target: string; schedule: string[] };
  protein: { recommendation: string; sources: string[] };
  calories: number;
}

export interface RecoveryPlan {
  sleep: { target: number; current: number; quality: string };
  hydration: { target: string; current: string; status: string };
  recoveryScore: number;
  stretching: string[];
  muscleSoreness: string;
  restRecommendation: string;
  activeRecovery: string[];
}

export interface CompetitionPlan {
  name: string;
  date: string;
  countdown: number;
  preparationPercent: number;
  packingChecklist: string[];
  trainingFocus: string[];
  nutritionStrategy: string[];
  mentalPrep: string[];
  reminders: string[];
}

export interface CoachInsight {
  category: string;
  observation: string;
  reason: string;
  evidence: string[];
  confidence: number;
  suggestion: string;
}

export interface CoachReflection {
  date: string;
  missionsCompleted: number;
  missionsTotal: number;
  nutritionScore: number;
  sleepHours: number;
  sleepQuality: string;
  trainingCompleted: boolean;
  hydrationScore: number;
  moodScore: number;
  achievementsUnlocked: number;
  summary: string;
  tomorrowFocus: string[];
}

export interface SchedulerEvent {
  time: string;
  type: "hydrate" | "stretch" | "meal" | "snack" | "training" | "homework" | "competition" | "sleep" | "encouragement";
  message: string;
  recurring: boolean;
}

export interface CoachDecision {
  area: string;
  decision: string;
  reason: string;
  evidence: string[];
  confidence: number;
  priority: "high" | "medium" | "low";
}

export interface AgentModule {
  name: string;
  description: string;
  initialize(): Promise<void>;
  execute(context: AgentContext): Promise<AgentOutput>;
  reflect(result: any): Promise<void>;
  update(data: any): Promise<void>;
  shutdown(): Promise<void>;
}
