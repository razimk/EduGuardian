import { PerformancePrediction } from "@/types";
import { mockPredictions } from "@/data/mock/predictions";

export class PredictionService {
  async getPredictions(): Promise<PerformancePrediction[]> {
    return mockPredictions;
  }
}

export const predictionService = new PredictionService();
