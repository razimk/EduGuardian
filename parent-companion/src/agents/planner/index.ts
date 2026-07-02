import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, DailyPlan, WeeklyPlan } from "../types";

const mockDaily: DailyPlan = {
  date: new Date().toISOString().split("T")[0],
  warmup: "Dynamic stretching: leg swings, high knees, butt kicks, torso twists — 10 min",
  skillDrills: [
    "Cone dribbling — weave through 5 cones, 6 reps",
    "Passing accuracy — wall passes, 20 reps each foot",
    "First touch control — ball drops from waist height, 15 reps",
  ],
  strengthWork: [
    "Bodyweight squats — 3x12",
    "Push-ups — 3x8",
    "Plank holds — 3x30 seconds",
    "Lunges — 3x10 each leg",
  ],
  cardio: "Sprint intervals: 5x40m at 80% effort, walk back recovery",
  cooldown: "Static stretching: hamstrings, quads, calves, hip flexors — 10 min",
  recovery: "Foam rolling legs + 2L water target",
  difficulty: "intermediate",
  duration: 75,
  equipment: ["Football", "Cones", "Agility ladder", "Water bottle", "Foam roller"],
};

export class PlannerAgent extends BaseAgent {
  name = "Planner Agent";
  description = "Generates daily, weekly, and competition training plans";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();
    const todayPlan = { ...mockDaily };
    todayPlan.date = new Date().toISOString().split("T")[0];

    if (query.includes("plan") || query.includes("schedule") || query.includes("today") || query.includes("routine")) {
      return {
        content: `Here's today's training plan:\n\n🌅 Warm-up: ${todayPlan.warmup}\n\n⚽ Skill Drills:\n${todayPlan.skillDrills.map((d, i) => `${i + 1}. ${d}`).join("\n")}\n\n💪 Strength:\n${todayPlan.strengthWork.map((s) => `• ${s}`).join("\n")}\n\n🏃 Cardio: ${todayPlan.cardio}\n\n🧘 Cool-down: ${todayPlan.cooldown}\n\n⏱ Duration: ${todayPlan.duration} min\n🛠 Equipment: ${todayPlan.equipment.join(", ")}`,
        data: todayPlan,
        confidence: 88,
      };
    }

    if (query.includes("week") || query.includes("weekly")) {
      return {
        content: `Your weekly focus is on footwork and acceleration. Each session is 60-75 minutes with a mix of skill work, strength, and cardio. Rest day on Sunday.`,
        data: todayPlan,
        confidence: 85,
      };
    }

    return {
      content: `Training plan ready. Today's session: ${todayPlan.duration} min, focus on ball control and sprinting.`,
      data: todayPlan,
      confidence: 82,
    };
  }
}

export const plannerAgent = new PlannerAgent();
