import { PerformancePrediction } from "@/types";

export const mockPredictions: PerformancePrediction[] = [
  {
    metric: "Sprint (100m)",
    currentValue: "14.2s",
    predictedValue: "13.8s",
    estimatedWeeks: 5,
    confidence: 89,
  },
  {
    metric: "Endurance",
    currentValue: "72%",
    predictedValue: "80%",
    estimatedWeeks: 8,
    confidence: 82,
  },
  {
    metric: "Strength",
    currentValue: "65%",
    predictedValue: "72%",
    estimatedWeeks: 6,
    confidence: 78,
  },
  {
    metric: "Flexibility",
    currentValue: "48%",
    predictedValue: "60%",
    estimatedWeeks: 10,
    confidence: 85,
  },
];
