import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchReminders,
  createReminder,
  updateReminder,
  deleteReminder,
  fetchActivity,
  fetchWeeklyPlan,
  updateWeeklyPlan,
  fetchChildSummary,
} from "@/lib/mockApi";
import { livingCoachService } from "@/lib/services/livingCoach.service";
import { Reminder, ActivityItem, WeeklyPlan, ChildSummary, ProactiveNotification } from "@/types";
import { useSession } from "@/lib/session";
import { isOverdue } from "@/lib/utils";

const SHARED_KEYS = {
  reminders: ["reminders"],
  summary: ["summary"],
  activity: ["activity"],
  notifications: ["notifications"],
  weeklyPlan: ["weeklyPlan"],
  child: ["child"],
} as const;

function invalidateAllSharedQueries(queryClient: ReturnType<typeof useQueryClient>) {
  Object.values(SHARED_KEYS).forEach((key) => {
    queryClient.invalidateQueries({ queryKey: key });
  });
}

export function useTasks() {
  const queryClient = useQueryClient();
  const { session } = useSession();
  const childId = session?.childId || "child_1";

  const { data: tasks = [], isLoading } = useQuery<Reminder[]>({
    queryKey: SHARED_KEYS.reminders,
    queryFn: fetchReminders,
    staleTime: 0,
  });

  function onMutationSuccess() {
    invalidateAllSharedQueries(queryClient);
  }

  const createMutation = useMutation({
    mutationFn: createReminder,
    onSuccess: onMutationSuccess,
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Reminder> }) =>
      updateReminder(id, patch),
    onSuccess: onMutationSuccess,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteReminder,
    onSuccess: onMutationSuccess,
  });

  return {
    tasks,
    isLoading,
    createTask: createMutation.mutateAsync,
    updateTask: updateMutation.mutateAsync,
    deleteTask: deleteMutation.mutateAsync,
  };
}

export function useActivity() {
  const { session } = useSession();
  const childId = session?.childId || "child_1";

  const { data: activity = [], isLoading } = useQuery<ActivityItem[]>({
    queryKey: [...SHARED_KEYS.activity, childId],
    queryFn: () => fetchActivity(childId),
  });

  return {
    activity,
    isLoading,
  };
}

export function useAssignments() {
  const queryClient = useQueryClient();

  const { data: weeklyPlan, isLoading } = useQuery<WeeklyPlan>({
    queryKey: SHARED_KEYS.weeklyPlan,
    queryFn: fetchWeeklyPlan,
  });

  const updatePlanMutation = useMutation({
    mutationFn: updateWeeklyPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SHARED_KEYS.weeklyPlan });
    },
  });

  return {
    weeklyPlan,
    isLoading,
    updateWeeklyPlan: updatePlanMutation.mutateAsync,
  };
}

export function useChildProgress() {
  const { session } = useSession();
  const childId = session?.childId || "child_1";

  const { data: summary, isLoading: summaryLoading } = useQuery<ChildSummary>({
    queryKey: [...SHARED_KEYS.summary, childId],
    queryFn: () => fetchChildSummary(childId),
    enabled: !!childId,
  });

  const { data: reminders = [] } = useQuery<Reminder[]>({
    queryKey: SHARED_KEYS.reminders,
    queryFn: fetchReminders,
  });

  const childReminders = reminders.filter((r) => r.childId === childId);
  const completed = childReminders.filter((r) => r.status === "completed");
  const pending = childReminders.filter((r) => r.status === "pending");
  const overdue = pending.filter((r) => isOverdue(r));

  const stars = completed.length * 10;
  const streak = completed.length;

  return {
    summary,
    isLoading: summaryLoading,
    completedCount: completed.length,
    pendingCount: pending.length,
    overdueCount: overdue.length,
    stars,
    streak,
    totalCount: childReminders.length,
  };
}

export function useNotifications() {
  const { data: notifications = [], isLoading } = useQuery<ProactiveNotification[]>({
    queryKey: SHARED_KEYS.notifications,
    queryFn: () => livingCoachService.getNotifications(),
  });

  return {
    notifications,
    isLoading,
  };
}
