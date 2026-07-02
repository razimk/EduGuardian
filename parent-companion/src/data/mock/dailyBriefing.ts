import { DailyBriefing } from "@/types";

export const mockDailyBriefing: DailyBriefing = {
  date: new Date().toISOString().split("T")[0],
  greeting: "Good Morning",
  yesterdaySummary: {
    missionsCompleted: 4,
    missionsTotal: 5,
    recoveryScore: 81,
    sleepHours: 8,
  },
  todayStrategy: [
    "Sprint Training — focus on explosive starts",
    "Hydration Focus — drink 2.5L water today",
    "Stretch Longer — 15 min post-training flexibility",
    "Protein-rich meals for muscle recovery",
  ],
  competitionCountdown: 45,
  coachConfidence: 95,
  planAccepted: false,
};
