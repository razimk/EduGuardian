import { memoryService } from "./memory.service";
import { planningService } from "./planning.service";
import { decisionService } from "./decision.service";
import { insightService } from "./insight.service";
import { predictionService } from "./prediction.service";
import { DailyBriefing, WeeklyReview, MonthlyReview, TimelineEvent, ProactiveNotification, SmartMission, GoalNode } from "@/types";
import { mockDailyBriefing } from "@/data/mock/dailyBriefing";
import { mockWeeklyReview } from "@/data/mock/weeklyReview";
import { mockMonthlyReview } from "@/data/mock/monthlyReview";
import { mockCoachTimeline } from "@/data/mock/coachTimeline";
import { mockNotifications } from "@/data/mock/notifications";
import { mockSmartMissions } from "@/data/mock/smartMissions";
import { mockGoalTree } from "@/data/mock/goalTree";

export class LivingCoachService {
  async getDailyBriefing(): Promise<DailyBriefing> {
    return mockDailyBriefing;
  }

  async acceptBriefing(): Promise<void> {
    return;
  }

  async getWeeklyReview(): Promise<WeeklyReview> {
    return mockWeeklyReview;
  }

  async getMonthlyReview(): Promise<MonthlyReview> {
    return mockMonthlyReview;
  }

  async getTimeline(): Promise<TimelineEvent[]> {
    return mockCoachTimeline;
  }

  async getNotifications(): Promise<ProactiveNotification[]> {
    const { notifications } = await import("@/lib/mockApi");
    return notifications;
  }

  async dismissNotification(id: string): Promise<void> {
    return;
  }

  async getSmartMissions(): Promise<SmartMission[]> {
    return mockSmartMissions;
  }

  async getGoalTree(): Promise<GoalNode> {
    return mockGoalTree;
  }

  getMemory() {
    return memoryService.getMemory();
  }

  getPlan() {
    return planningService.getAdaptivePlan();
  }

  getDecisions() {
    return decisionService.getDecisions();
  }

  getInsights() {
    return insightService.getInsights();
  }

  getPredictions() {
    return predictionService.getPredictions();
  }
}

export const livingCoachService = new LivingCoachService();
