import { AgentContext, AgentOutput, CoachDecision } from "../../../agents/types";
import { headCoach } from "../../../agents/headCoach";
import { memoryAgent } from "../../../agents/memory";
import { plannerAgent } from "../../../agents/planner";
import { trainingAgent } from "../../../agents/training";
import { nutritionAgent } from "../../../agents/nutrition";
import { recoveryAgent } from "../../../agents/recovery";
import { competitionAgent } from "../../../agents/competition";
import { motivationAgent } from "../../../agents/motivation";
import { reflectionAgent } from "../../../agents/reflection";
import { knowledgeAgent } from "../../../agents/knowledge";
import { schedulerAgent } from "../../../agents/scheduler";
import { toolsAgent } from "../../../agents/tools";

interface CoachResponse {
  text: string;
  decisions: CoachDecision[];
  agentOutputs: { agent: string; confidence: number }[];
  confidence: number;
}

export class HeadCoachService {
  private initialized = false;

  async initialize() {
    if (this.initialized) return;

    headCoach.registerAgent(memoryAgent, ["remember", "what do you know", "about me", "who am i"], 9);
    headCoach.registerAgent(plannerAgent, ["plan", "schedule", "today", "routine", "today's", "week"], 8);
    headCoach.registerAgent(trainingAgent, ["drill", "practice", "exercise", "train", "technique", "form", "workout"], 8);
    headCoach.registerAgent(nutritionAgent, ["eat", "food", "meal", "nutrition", "diet", "hydrate", "water", "drink", "protein"], 7);
    headCoach.registerAgent(recoveryAgent, ["recover", "rest", "sore", "tired", "sleep", "stretch"], 7);
    headCoach.registerAgent(competitionAgent, ["competition", "event", "tournament", "match", "game", "sports day"], 6);
    headCoach.registerAgent(motivationAgent, ["motivate", "encourage", "feeling", "sad", "hard", "proud", "achievement"], 6);
    headCoach.registerAgent(reflectionAgent, ["reflect", "review", "summary", "how was", "yesterday", "today was"], 5);
    headCoach.registerAgent(schedulerAgent, ["schedule", "remind", "timeline", "next", "upcoming", "what's next"], 5);
    headCoach.registerAgent(knowledgeAgent, ["fact", "know", "interesting", "tell me", "why", "how does", "explain"], 4);
    headCoach.registerAgent(toolsAgent, ["calculate", "calc", "convert", "tool"], 3);

    await headCoach.initialize();
    this.initialized = true;
  }

  async processQuery(context: AgentContext): Promise<CoachResponse> {
    await this.initialize();

    headCoach.clearDecisions();
    const output = await headCoach.execute(context);
    const decisions = headCoach.getDecisions();

    return {
      text: output.content,
      decisions,
      agentOutputs: (output.data as any)?.agentOutputs || [],
      confidence: output.confidence,
    };
  }

  getConsultedAgents(): string[] {
    return headCoach.consultAll({} as AgentContext);
  }
}

export const headCoachService = new HeadCoachService();
