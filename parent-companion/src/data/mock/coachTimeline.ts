import { TimelineEvent } from "@/types";

export const mockCoachTimeline: TimelineEvent[] = [
  { day: "Monday", emoji: "📋", description: "Coach adjusted sprint plan — reduced volume, added technique drills", type: "positive" },
  { day: "Tuesday", emoji: "📈", description: "Recovery score improved to 81% after active recovery session", type: "positive" },
  { day: "Wednesday", emoji: "⚡", description: "Speed increased by 0.3s in 50m sprint drill", type: "positive" },
  { day: "Thursday", emoji: "💧", description: "Hydration habits improving — drank 2.1L (up from 1.5L)", type: "positive" },
  { day: "Friday", emoji: "⚠️", description: "Flexibility session skipped — coach noted tight hamstrings", type: "negative" },
  { day: "Saturday", emoji: "🏆", description: "Completed all 5 missions! Rest day earned.", type: "positive" },
  { day: "Sunday", emoji: "📊", description: "Weekly review: 82% training consistency. Competition readiness: 68%", type: "neutral" },
];
