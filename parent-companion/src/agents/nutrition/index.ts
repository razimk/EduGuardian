import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, NutritionPlan } from "../types";

const defaultNutrition: NutritionPlan = {
  breakfast: { items: ["Oatmeal with banana", "Glass of milk", "Scrambled eggs"], timing: "7:30 AM", explanation: "Slow-release carbs + protein for sustained energy" },
  lunch: { items: ["Grilled chicken wrap", "Mixed salad", "Yogurt"], timing: "12:30 PM", explanation: "Lean protein + veggies for recovery" },
  dinner: { items: ["Rice with dal", "Roasted veggies", "Fruit bowl"], timing: "7:00 PM", explanation: "Balanced meal for muscle repair" },
  snacks: { items: ["Mixed nuts", "Apple with peanut butter", "Smoothie"], timing: "10:00 AM & 4:00 PM", explanation: "Quick energy between meals" },
  hydration: { target: "1.5L per day", schedule: ["500ml morning", "500ml during training", "500ml evening"] },
  protein: { recommendation: "40-50g daily", sources: ["Eggs", "Milk", "Chicken", "Dal", "Nuts"] },
  calories: 1800,
};

export class NutritionAgent extends BaseAgent {
  name = "Nutrition Agent";
  description = "Advises on meals, hydration, protein intake, and fueling strategies";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("eat") || query.includes("food") || query.includes("meal") || query.includes("nutrition") || query.includes("diet")) {
      return {
        content: `Today's meal plan:\n\n🌅 Breakfast (7:30 AM): ${defaultNutrition.breakfast.items.join(", ")}\n   → ${defaultNutrition.breakfast.explanation}\n\n☀️ Lunch (12:30 PM): ${defaultNutrition.lunch.items.join(", ")}\n   → ${defaultNutrition.lunch.explanation}\n\n🌙 Dinner (7:00 PM): ${defaultNutrition.dinner.items.join(", ")}\n   → ${defaultNutrition.dinner.explanation}\n\n🍎 Snacks: ${defaultNutrition.snacks.items.join(", ")} @ ${defaultNutrition.snacks.timing}\n\n💧 Hydration target: ${defaultNutrition.hydration.target}\n🥩 Protein: ${defaultNutrition.protein.recommendation}`,
        data: defaultNutrition,
        confidence: 90,
      };
    }

    if (query.includes("hydrate") || query.includes("water") || query.includes("drink")) {
      return {
        content: `Stay hydrated! Your daily target is ${defaultNutrition.hydration.target}. ${defaultNutrition.hydration.schedule.map(s => `• ${s}`).join("\n")}`,
        data: defaultNutrition,
        confidence: 92,
      };
    }

    if (query.includes("protein")) {
      return {
        content: `Your daily protein target is ${defaultNutrition.protein.recommendation}. Great sources: ${defaultNutrition.protein.sources.join(", ")}.`,
        data: defaultNutrition,
        confidence: 88,
      };
    }

    return {
      content: `Nutrition plan loaded. ${defaultNutrition.calories} cal/day target with ${defaultNutrition.hydration.target} hydration goal.`,
      data: defaultNutrition,
      confidence: 85,
    };
  }
}

export const nutritionAgent = new NutritionAgent();
