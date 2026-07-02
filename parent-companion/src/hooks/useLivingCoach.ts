"use client";

import { useQuery } from "@tanstack/react-query";
import { livingCoachService } from "@/lib/services/livingCoach.service";

export function useDailyBriefing() {
  return useQuery({
    queryKey: ["dailyBriefing"],
    queryFn: () => livingCoachService.getDailyBriefing(),
  });
}

export function useCoachMemory() {
  return useQuery({
    queryKey: ["coachMemory"],
    queryFn: () => livingCoachService.getMemory(),
  });
}

export function useCoachDecisions() {
  return useQuery({
    queryKey: ["coachDecisions"],
    queryFn: () => livingCoachService.getDecisions(),
  });
}

export function useAdaptivePlan() {
  return useQuery({
    queryKey: ["adaptivePlan"],
    queryFn: () => livingCoachService.getPlan(),
  });
}

export function useWeeklyReview() {
  return useQuery({
    queryKey: ["weeklyReview"],
    queryFn: () => livingCoachService.getWeeklyReview(),
  });
}

export function useMonthlyReview() {
  return useQuery({
    queryKey: ["monthlyReview"],
    queryFn: () => livingCoachService.getMonthlyReview(),
  });
}

export function usePredictions() {
  return useQuery({
    queryKey: ["predictions"],
    queryFn: () => livingCoachService.getPredictions(),
  });
}

export function useInsights() {
  return useQuery({
    queryKey: ["insights"],
    queryFn: () => livingCoachService.getInsights(),
  });
}

export function useCoachTimeline() {
  return useQuery({
    queryKey: ["coachTimeline"],
    queryFn: () => livingCoachService.getTimeline(),
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: () => livingCoachService.getNotifications(),
  });
}

export function useSmartMissions() {
  return useQuery({
    queryKey: ["smartMissions"],
    queryFn: () => livingCoachService.getSmartMissions(),
  });
}

export function useGoalTree() {
  return useQuery({
    queryKey: ["goalTree"],
    queryFn: () => livingCoachService.getGoalTree(),
  });
}
