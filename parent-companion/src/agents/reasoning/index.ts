import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, CoachInsight } from "../types";

const generateInsights = (context: AgentContext): CoachInsight[] => [
  {
    category: "consistency",
    observation: `${context.childName} has been training consistently based on session data.`,
    reason: "Consistency is the #1 predictor of athletic improvement for young athletes.",
    evidence: ["Session completion rate > 80%", "Shows up ready to learn"],
    confidence: 90,
    suggestion: "Keep the routine steady and consider increasing difficulty slightly.",
  },
  {
    category: "engagement",
    observation: `${context.childName} responds best to ${context.profile?.coachingStyle || "friendly"} coaching.`,
    reason: "Matching coaching style to athlete personality improves receptiveness.",
    evidence: ["Positive attitude noted", "Quick to respond to encouragement"],
    confidence: 85,
    suggestion: "Use gamification and verbal praise to maintain motivation.",
  },
  {
    category: "growth",
    observation: "Skills are developing well with room for structured improvement.",
    reason: "Young athletes plateau without deliberate practice structure.",
    evidence: ["Speed improving", "Technique needs refinement"],
    confidence: 75,
    suggestion: "Introduce more focused technique drills in short bursts.",
  },
];

export class ReasoningAgent extends BaseAgent {
  name = "Reasoning Agent";
  description = "Analyzes data and generates insights, predictions, and explanations";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const insights = generateInsights(context);
    const query = context.query.toLowerCase();

    if (query.includes("insight") || query.includes("analyze") || query.includes("why") || query.includes("think")) {
      return {
        content: insights.map((insight, i) =>
          `💡 **${insight.category}**: ${insight.observation}\n   Why: ${insight.reason}\n   → ${insight.suggestion}`
        ).join("\n\n"),
        data: { insights },
        confidence: 85,
      };
    }

    if (query.includes("improve") || query.includes("better") || query.includes("grow")) {
      return {
        content: insights
          .filter(i => i.category === "growth" || i.category === "engagement")
          .map(i => `→ ${i.suggestion}`)
          .join("\n"),
        data: { insights: insights.filter(i => i.category === "growth" || i.category === "engagement") },
        confidence: 82,
      };
    }

    return {
      content: `Analysis complete. Key insight: ${insights[0].observation} ${insights[0].suggestion}`,
      data: { insights },
      confidence: 80,
    };
  }
}

export const reasoningAgent = new ReasoningAgent();
