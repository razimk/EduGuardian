import { CoachDecisions } from "@/types";

export const mockCoachDecisions: CoachDecisions = {
  training: {
    area: "Training",
    decision: "Medium Intensity — focus on technique over power",
    status: "on_track",
    confidence: 92,
    reason: "Recovery score is good (81%). Competition in 45 days. Building technical foundation.",
  },
  recovery: {
    area: "Recovery",
    decision: "High Priority — active recovery today",
    status: "attention",
    confidence: 85,
    reason: "Sleep quality dropped to 'fair' last night. Hydration below target. Increased injury risk.",
  },
  nutrition: {
    area: "Nutrition",
    decision: "Increase Protein — add post-training shake",
    status: "on_track",
    confidence: 78,
    reason: "Current protein intake is adequate for maintenance but insufficient for muscle growth at this training volume.",
  },
  hydration: {
    area: "Hydration",
    decision: "2.5L Goal — water tracking recommended",
    status: "attention",
    confidence: 72,
    reason: "Hydration score is 45/100. Below optimal for training intensity. Risk of early fatigue.",
  },
  mindset: {
    area: "Mindset",
    decision: "Stay Consistent — one day at a time",
    status: "on_track",
    confidence: 95,
    reason: "Mood score is 85/100. Motivation is high. Continue positive reinforcement.",
  },
  competition: {
    area: "Competition",
    decision: "Prepare — 45 days until School Sports Day",
    status: "on_track",
    confidence: 88,
    reason: "Progress is steady across all metrics. Focus area: sprint acceleration for 100m dash.",
  },
};
