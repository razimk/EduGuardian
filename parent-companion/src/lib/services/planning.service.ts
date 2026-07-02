import { AdaptivePlan } from "@/types";
import { mockAdaptivePlan } from "@/data/mock/adaptivePlan";

export class PlanningService {
  async getAdaptivePlan(): Promise<AdaptivePlan> {
    return mockAdaptivePlan;
  }

  async modifyPlan(plan: AdaptivePlan): Promise<AdaptivePlan> {
    return plan;
  }
}

export const planningService = new PlanningService();
