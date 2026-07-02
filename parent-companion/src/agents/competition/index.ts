import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, CompetitionPlan } from "../types";

const defaultCompetition: CompetitionPlan = {
  name: "School Sports Day",
  date: "2026-08-12",
  countdown: 12,
  preparationPercent: 55,
  packingChecklist: ["Football boots", "Shin guards", "Water bottle", "Extra jersey", "Snacks", "Towel"],
  trainingFocus: ["Sprint starts", "Ball control under pressure", "Team passing drills"],
  nutritionStrategy: ["Carb load 2 days before", "Hydrate well", "Light meal 2h before event"],
  mentalPrep: ["Visualization routine", "Deep breathing", "Positive affirmations"],
  reminders: [
    "Arrive 30 min early",
    "Warm up properly",
    "Hydrate during breaks",
    "Have fun!",
  ],
};

export class CompetitionAgent extends BaseAgent {
  name = "Competition Agent";
  description = "Prepares for competitions, tournaments, and events";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("competition") || query.includes("event") || query.includes("tournament") || query.includes("sports day") || query.includes("match") || query.includes("game")) {
      return {
        content: `🏆 ${defaultCompetition.name} is in ${defaultCompetition.countdown} days!\n\n📊 Preparation: ${defaultCompetition.preparationPercent}% complete\n\n🎯 Training Focus:\n${defaultCompetition.trainingFocus.map(t => `• ${t}`).join("\n")}\n\n🥗 Nutrition Strategy:\n${defaultCompetition.nutritionStrategy.map(n => `• ${n}`).join("\n")}\n\n🧠 Mental Prep:\n${defaultCompetition.mentalPrep.map(m => `• ${m}`).join("\n")}\n\n🎒 Packing Checklist:\n${defaultCompetition.packingChecklist.map(p => `• ${p}`).join("\n")}\n\n📌 Reminders:\n${defaultCompetition.reminders.map(r => `• ${r}`).join("\n")}`,
        data: defaultCompetition,
        confidence: 89,
      };
    }

    return {
      content: `Next competition: ${defaultCompetition.name} on ${defaultCompetition.date} (${defaultCompetition.countdown} days away). Preparation is ${defaultCompetition.preparationPercent}% complete.`,
      data: defaultCompetition,
      confidence: 85,
    };
  }
}

export const competitionAgent = new CompetitionAgent();
