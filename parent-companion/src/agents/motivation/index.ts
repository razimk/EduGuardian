import { BaseAgent } from "../base";
import { AgentContext, AgentOutput } from "../types";

const encouragements = [
  "You're doing an amazing job, Riya! Every session makes you stronger! 💪",
  "Remember why you started. Your dream of becoming a football player is getting closer every day! ⚽",
  "Champions aren't made in the spotlight — they're made in the early morning practices. Keep going! 🌟",
  "Your speed has improved so much! I'm proud of your consistency! 🔥",
  "Small daily improvements lead to big results. You've got this! 🌱",
  "The only bad practice is the one that didn't happen. You showed up — that's a win! 🏆",
  "Your positive attitude is your superpower. Keep that smile on! 😊",
  "Even the best players started where you are. Keep believing in yourself! ✨",
];

const getRandomEncouragement = () => encouragements[Math.floor(Math.random() * encouragements.length)];

export class MotivationAgent extends BaseAgent {
  name = "Motivation Agent";
  description = "Provides encouragement, celebrates wins, and boosts morale";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("motivate") || query.includes("encourage") || query.includes("feeling") || query.includes("sad") || query.includes("tired") || query.includes("hard")) {
      return {
        content: getRandomEncouragement(),
        confidence: 95,
      };
    }

    if (query.includes("proud") || query.includes("achievement") || query.includes("progress") || query.includes("improve")) {
      return {
        content: `You've come such a long way! Your ${context.stats?.speed ?? "speed"} and ${context.stats?.endurance ?? "endurance"} are getting better every week. Keep up the amazing work! 🌟`,
        confidence: 93,
      };
    }

    return {
      content: getRandomEncouragement(),
      confidence: 90,
    };
  }
}

export const motivationAgent = new MotivationAgent();
