import { AgentContext, DailyPlan, WeeklyPlan, TrainingRecommendation, CoachDecision } from "../../../agents/types";
import { plannerAgent } from "../../../agents/planner";
import { trainingAgent } from "../../../agents/training";
import { nutritionAgent } from "../../../agents/nutrition";
import { recoveryAgent } from "../../../agents/recovery";
import { competitionAgent } from "../../../agents/competition";
import { schedulerAgent } from "../../../agents/scheduler";

export class PlannerService {
  async getDailyPlan(context: AgentContext): Promise<{ plan: DailyPlan; decisions: CoachDecision[] }> {
    const output = await plannerAgent.execute(context);
    return {
      plan: output.data as DailyPlan,
      decisions: [{ area: "Planner", decision: "Generated daily plan", reason: "Athlete requested today's plan", evidence: [], confidence: output.confidence, priority: "high" }],
    };
  }

  async getTrainingRecommendation(context: AgentContext): Promise<{ training: TrainingRecommendation; decisions: CoachDecision[] }> {
    const output = await trainingAgent.execute(context);
    return {
      training: output.data as TrainingRecommendation,
      decisions: [{ area: "Training", decision: "Generated training recommendation", reason: "Athlete requested training advice", evidence: [], confidence: output.confidence, priority: "high" }],
    };
  }

  async getNutritionPlan(context: AgentContext): Promise<{ decisions: CoachDecision[] }> {
    const output = await nutritionAgent.execute(context);
    return {
      decisions: [{ area: "Nutrition", decision: "Generated nutrition plan", reason: "Athlete requested nutrition advice", evidence: [], confidence: output.confidence, priority: "medium" }],
    };
  }

  async getRecoveryPlan(context: AgentContext): Promise<{ decisions: CoachDecision[] }> {
    const output = await recoveryAgent.execute(context);
    return {
      decisions: [{ area: "Recovery", decision: output.content.substring(0, 100), reason: "Athlete requested recovery advice", evidence: [], confidence: output.confidence, priority: "medium" }],
    };
  }

  async getCompetitionPlan(context: AgentContext): Promise<{ decisions: CoachDecision[] }> {
    const output = await competitionAgent.execute(context);
    return {
      decisions: [{ area: "Competition", decision: "Generated competition plan", reason: "Athlete requested competition prep", evidence: [], confidence: output.confidence, priority: "medium" }],
    };
  }

  async getSchedule(context: AgentContext): Promise<{ decisions: CoachDecision[] }> {
    const output = await schedulerAgent.execute(context);
    return {
      decisions: [{ area: "Scheduler", decision: "Generated daily schedule", reason: "Athlete requested schedule", evidence: [], confidence: output.confidence, priority: "medium" }],
    };
  }
}

export const plannerService = new PlannerService();
