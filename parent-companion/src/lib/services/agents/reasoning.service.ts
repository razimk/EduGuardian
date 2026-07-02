import { AgentContext, CoachInsight, CoachReflection, CoachDecision } from "../../../agents/types";
import { reasoningAgent } from "../../../agents/reasoning";
import { reflectionAgent } from "../../../agents/reflection";

export class ReasoningService {
  async getInsights(context: AgentContext): Promise<{ insights: CoachInsight[]; decisions: CoachDecision[] }> {
    const output = await reasoningAgent.execute(context);
    return {
      insights: (output.data as any)?.insights || [],
      decisions: [{ area: "Reasoning", decision: "Generated coach insights", reason: "Analysis requested", evidence: [], confidence: output.confidence, priority: "medium" }],
    };
  }

  async getReflection(context: AgentContext): Promise<{ reflection: CoachReflection; decisions: CoachDecision[] }> {
    const output = await reflectionAgent.execute(context);
    return {
      reflection: output.data as CoachReflection,
      decisions: [{ area: "Reflection", decision: "Generated daily reflection", reason: "Review requested", evidence: [], confidence: output.confidence, priority: "medium" }],
    };
  }

  async getMotivation(context: AgentContext): Promise<{ message: string; decisions: CoachDecision[] }> {
    const motivationAgent = (await import("../../../agents/motivation")).motivationAgent;
    const output = await motivationAgent.execute(context);
    return {
      message: output.content,
      decisions: [{ area: "Motivation", decision: "Generated encouragement", reason: "Motivation requested", evidence: [], confidence: output.confidence, priority: "low" }],
    };
  }
}

export const reasoningService = new ReasoningService();
