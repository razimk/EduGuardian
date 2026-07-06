import { CoachInsight } from "@/types";
import { mockInsights } from "@/data/mock/insights";

export class InsightService {
  async getInsights(): Promise<CoachInsight[]> {
    return mockInsights;
  }
}

export const insightService = new InsightService();
