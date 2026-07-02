import { CoachDecisions } from "@/types";
import { mockCoachDecisions } from "@/data/mock/coachDecision";

export class DecisionService {
  async getDecisions(): Promise<CoachDecisions> {
    return mockCoachDecisions;
  }

  async acceptDecision(area: string): Promise<void> {
    return;
  }
}

export const decisionService = new DecisionService();
