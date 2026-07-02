import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, RecoveryPlan } from "../types";

const defaultRecovery: RecoveryPlan = {
  sleep: { target: 9, current: 8, quality: "good" },
  hydration: { target: "1.5L", current: "1.2L", status: "on track" },
  recoveryScore: 78,
  stretching: ["Hamstring stretch", "Quad stretch", "Hip flexor stretch", "Shoulder rolls"],
  muscleSoreness: "Mild soreness in quads after sprint work",
  restRecommendation: "Light active recovery today. Consider a 20-min walk and foam rolling.",
  activeRecovery: ["15 min light jog", "Stretching routine", "Foam rolling legs"],
};

export class RecoveryAgent extends BaseAgent {
  name = "Recovery Agent";
  description = "Monitors recovery, sleep, soreness, and recommends rest";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("recover") || query.includes("rest") || query.includes("sore") || query.includes("tired")) {
      return {
        content: `Your recovery score is ${defaultRecovery.recoveryScore}/100.\n\n😴 Sleep: ${defaultRecovery.sleep.current}h (target ${defaultRecovery.sleep.target}h, quality: ${defaultRecovery.sleep.quality})\n💧 Hydration: ${defaultRecovery.hydration.current} / ${defaultRecovery.hydration.target} — ${defaultRecovery.hydration.status}\n🦵 Soreness: ${defaultRecovery.muscleSoreness}\n\n🧘 Stretching recommended:\n${defaultRecovery.stretching.map(s => `• ${s}`).join("\n")}\n\n🔄 Active Recovery:\n${defaultRecovery.activeRecovery.map(a => `• ${a}`).join("\n")}\n\n📋 ${defaultRecovery.restRecommendation}`,
        data: defaultRecovery,
        confidence: 85,
      };
    }

    if (query.includes("sleep")) {
      return {
        content: `You got ${defaultRecovery.sleep.current}h of sleep last night. Aim for ${defaultRecovery.sleep.target}h. Quality was ${defaultRecovery.sleep.quality}. Try a consistent bedtime routine — no screens 30 min before bed.`,
        data: defaultRecovery,
        confidence: 90,
      };
    }

    return {
      content: `Recovery status: score ${defaultRecovery.recoveryScore}/100. Sleep ${defaultRecovery.sleep.current}h/${defaultRecovery.sleep.target}h. Hydration ${defaultRecovery.hydration.status}.`,
      data: defaultRecovery,
      confidence: 83,
    };
  }
}

export const recoveryAgent = new RecoveryAgent();
