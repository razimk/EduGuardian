import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, TrainingRecommendation } from "../types";

const defaultTraining: TrainingRecommendation = {
  type: "skill_focus",
  warmup: "Dynamic stretching + light jog — 10 min",
  mainDrills: [
    { name: "Dribbling through cones", sets: 6, reps: "1 lap", duration: "3 min per lap" },
    { name: "Passing against wall", sets: 3, reps: "15 each foot", duration: "5 min" },
    { name: "First touch control", sets: 3, reps: "10 drops", duration: "4 min" },
  ],
  strengthExercises: [
    { name: "Air squats", sets: 3, reps: 12 },
    { name: "Push-ups", sets: 3, reps: 8 },
    { name: "Plank", sets: 3, reps: 30 },
  ],
  cardio: { type: "Sprint intervals", duration: "12 min", intensity: "80%" },
  cooldown: ["Hamstring stretch 30s each", "Quad stretch 30s each", "Calf stretch 30s each"],
  difficulty: "intermediate",
  duration: "60 min",
  equipment: ["Cones", "Football", "Water bottle", "Timer"],
};

export class TrainingAgent extends BaseAgent {
  name = "Training Agent";
  description = "Provides drill recommendations, technique feedback, and workout advice";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("drill") || query.includes("practice") || query.includes("exercise") || query.includes("train")) {
      return {
        content: `Here's your training session:\n\n🔥 Warm-up (10 min): ${defaultTraining.warmup}\n\n⚡ Main Drills:\n${defaultTraining.mainDrills.map(d => `• ${d.name}: ${d.sets}×${d.reps} (${d.duration})`).join("\n")}\n\n💪 Strength:\n${defaultTraining.strengthExercises.map(s => `• ${s.name}: ${s.sets}×${s.reps}${typeof s.reps === 'number' ? '' : ''}`).join("\n")}\n\n🏃 Cardio: ${defaultTraining.cardio.type}, ${defaultTraining.cardio.duration}, ${defaultTraining.cardio.intensity}\n\n🛠 Need: ${defaultTraining.equipment.join(", ")}\n⏱ Total: ${defaultTraining.duration}`,
        data: defaultTraining,
        confidence: 87,
      };
    }

    if (query.includes("technique") || query.includes("form") || query.includes("correct")) {
      return {
        content: "Great question! Remember to stay on the balls of your feet when dribbling. Keep your head up and use your arms for balance. For passing, lock your ankle and follow through toward your target.",
        data: defaultTraining,
        confidence: 82,
      };
    }

    return {
      content: `Recommended training: ${defaultTraining.type}. Focus on ball control and sprinting today.`,
      data: defaultTraining,
      confidence: 80,
    };
  }
}

export const trainingAgent = new TrainingAgent();
