import { SmartMission } from "@/types";

export const mockSmartMissions: SmartMission[] = [
  {
    id: "ai_m1",
    title: "Explosive Start Drills",
    description: "5 sets of 20m explosive starts from crouch position",
    emoji: "⚡",
    xp: 100,
    reason: "Speed is improving but starts need work. Competition prep priority.",
    duration: "15 min",
  },
  {
    id: "ai_m2",
    title: "Hamstring Stretching",
    description: "15 min full body stretch with hamstring focus",
    emoji: "🧘",
    xp: 60,
    reason: "Flexibility is plateaued at 48%. Tight hamstrings increase injury risk.",
    duration: "15 min",
  },
  {
    id: "ai_m3",
    title: "Hydration Tracking",
    description: "Drink 2.5L water and log every 500ml",
    emoji: "💧",
    xp: 40,
    reason: "Hydration score is 45/100. Below optimal for current training intensity.",
    duration: "All day",
  },
  {
    id: "ai_m4",
    title: "Ball Control — Right Foot",
    description: "15 min dribbling through cones with dominant foot",
    emoji: "⚽",
    xp: 80,
    reason: "Current focus area. Right-foot control needs refinement for match situations.",
    duration: "15 min",
  },
];
