import { CoachInsight } from "@/types";

export const mockInsights: CoachInsight[] = [
  {
    area: "Endurance",
    insight: "Your endurance improved by 9% this month — consistent running drills are working.",
    suggestion: "Add interval training twice a week to accelerate improvement.",
    risk: "low",
    confidence: 92,
    trend: "up",
  },
  {
    area: "Hydration",
    insight: "Hydration has become more consistent on training days but drops on weekends.",
    suggestion: "Set hourly water reminders. Track intake with a marked bottle.",
    risk: "medium",
    confidence: 85,
    trend: "up",
  },
  {
    area: "Sleep",
    insight: "Sleep quality declined during exam week (avg 6.5h). Recovery scores dropped 12%.",
    suggestion: "Maintain 8.5h sleep schedule even during exams. Sleep is when your body repairs.",
    risk: "medium",
    confidence: 90,
    trend: "down",
  },
  {
    area: "Flexibility",
    insight: "Flexibility has plateaued at 48% for 3 weeks. Current stretching routine may be insufficient.",
    suggestion: "Add 15 min daily stretching — focus on hamstrings and hip flexors after every session.",
    risk: "high",
    confidence: 78,
    trend: "stable",
  },
  {
    area: "Speed",
    insight: "Sprint speed improved from 14.8s to 14.2s — explosive start drills are effective.",
    suggestion: "Continue acceleration work. Add resistance band sprints for explosive power.",
    risk: "low",
    confidence: 94,
    trend: "up",
  },
];
