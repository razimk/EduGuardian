import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, CoachReflection } from "../types";

const defaultReflection: CoachReflection = {
  date: new Date().toISOString().split("T")[0],
  missionsCompleted: 4,
  missionsTotal: 5,
  nutritionScore: 85,
  sleepHours: 8,
  sleepQuality: "good",
  trainingCompleted: true,
  hydrationScore: 80,
  moodScore: 9,
  achievementsUnlocked: 1,
  summary: "Great day! Riya completed most missions, ate well, and trained hard. Sleep was good. Keep building on this momentum.",
  tomorrowFocus: ["Hydrate more", "Stretch after training", "Finish all missions"],
};

export class ReflectionAgent extends BaseAgent {
  name = "Reflection Agent";
  description = "Reviews past performance and provides insights for improvement";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("reflect") || query.includes("review") || query.includes("summary") || query.includes("how was") || query.includes("today")) {
      return {
        content: `📊 Today's Reflection:\n\n✅ Missions: ${defaultReflection.missionsCompleted}/${defaultReflection.missionsTotal}\n🥗 Nutrition: ${defaultReflection.nutritionScore}/100\n😴 Sleep: ${defaultReflection.sleepHours}h (${defaultReflection.sleepQuality})\n🏃 Training completed: ${defaultReflection.trainingCompleted ? "Yes ✅" : "No ❌"}\n💧 Hydration: ${defaultReflection.hydrationScore}/100\n😊 Mood: ${defaultReflection.moodScore}/10\n🏅 Achievements: ${defaultReflection.achievementsUnlocked} new\n\n📝 ${defaultReflection.summary}\n\n🎯 Tomorrow's focus:\n${defaultReflection.tomorrowFocus.map(f => `• ${f}`).join("\n")}`,
        data: defaultReflection,
        confidence: 86,
      };
    }

    if (query.includes("yesterday") || query.includes("last session")) {
      return {
        content: `Looking back at your last session: ${defaultReflection.summary}`,
        data: defaultReflection,
        confidence: 80,
      };
    }

    return {
      content: `Daily reflection: ${defaultReflection.missionsCompleted}/${defaultReflection.missionsTotal} missions done. ${defaultReflection.nutritionScore}/100 nutrition. Mood ${defaultReflection.moodScore}/10. Great day overall!`,
      data: defaultReflection,
      confidence: 83,
    };
  }
}

export const reflectionAgent = new ReflectionAgent();
