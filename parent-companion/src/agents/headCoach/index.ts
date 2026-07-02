import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, AgentModule, CoachDecision } from "../types";

interface AgentEntry {
  agent: AgentModule;
  keywords: string[];
  priority: number;
}

export class HeadCoachAgent extends BaseAgent {
  name = "Head Coach";
  description = "Orchestrates specialist agents to deliver comprehensive coaching responses";

  private agents: AgentEntry[] = [];
  private decisions: CoachDecision[] = [];

  registerAgent(agent: AgentModule, keywords: string[], priority: number = 5) {
    this.agents.push({ agent, keywords, priority });
  }

  consultAll(context: AgentContext): string[] {
    return this.agents.map(a => a.agent.name);
  }

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    const relevantAgents = this.agents
      .filter(entry => entry.keywords.some(k => query.includes(k)))
      .sort((a, b) => b.priority - a.priority);

    const consulted = relevantAgents.length > 0 ? relevantAgents : this.agents;
    const results = await Promise.all(
      consulted.map(async entry => {
        try {
          const output = await entry.agent.execute(context);
          this.decisions.push({
            area: entry.agent.name,
            decision: output.content.substring(0, 100),
            reason: `Query matched keywords for ${entry.agent.name}`,
            evidence: [output.content.substring(0, 80)],
            confidence: output.confidence,
            priority: entry.priority >= 8 ? "high" : entry.priority >= 4 ? "medium" : "low",
          });
          return { agentName: entry.agent.name, output };
        } catch (err) {
          return { agentName: entry.agent.name, output: { content: "", confidence: 0 } };
        }
      })
    );

    const validResults = results.filter(r => r.output.confidence > 0);
    const finalContent = this.buildResponse(validResults, context);

    return {
      content: finalContent,
      data: { decisions: this.decisions, agentOutputs: results.map(r => ({ agent: r.agentName, confidence: r.output.confidence })) },
      confidence: Math.round(validResults.reduce((sum, r) => sum + r.output.confidence, 0) / Math.max(validResults.length, 1)),
    };
  }

  private buildResponse(results: { agentName: string; output: AgentOutput }[], context: AgentContext): string {
    if (results.length === 0) {
      return `Hey ${context.childName}! 👋 I'm your Head Coach. How can I help you with your training today? Try asking me about training, nutrition, recovery, or your schedule!`;
    }

    if (results.length === 1) {
      return `**${results[0].agentName}** here!\n\n${results[0].output.content}`;
    }

    const mainContent = results[0].output.content;
    const extras = results.slice(1).map(r => r.output.content).filter(c => c.length > 0);

    return `${mainContent}\n\n---\n\n${extras.join("\n\n---\n\n")}`;
  }

  getDecisions(): CoachDecision[] {
    return [...this.decisions];
  }

  clearDecisions() {
    this.decisions = [];
  }
}

export const headCoach = new HeadCoachAgent();
