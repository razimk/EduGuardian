import { AIInsight } from "@/types";
import { mockInsights } from "@/data/mock/insights";

export class InsightService {
  async getInsights(): Promise<AIInsight[]> {
    return mockInsights;
  }
}

export const insightService = new InsightService();
