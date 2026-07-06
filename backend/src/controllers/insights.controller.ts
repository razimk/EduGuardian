import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function getInsights(req: Request, res: Response): Promise<void> {
  const childId = param(req, "childId");

  const [missions, sleepRecords, achievements, snapshot] = await Promise.all([
    prisma.dailyMission.findMany({ where: { childId } }),
    prisma.sleepRecord.findMany({ where: { childId }, orderBy: { date: "desc" }, take: 30 }),
    prisma.childAchievement.findMany({ where: { childId } }),
    prisma.statSnapshot.findFirst({ where: { childId }, orderBy: { week: "desc" } }),
  ]);

  const completedMissions = missions.filter((m) => m.completed).length;
  const totalMissions = missions.length || 1;
  const trainingConsistency = Math.round((completedMissions / totalMissions) * 100);

  const sleepAvg =
    sleepRecords.length > 0
      ? Math.round((sleepRecords.reduce((sum, r) => sum + r.duration, 0) / sleepRecords.length) * 10) / 10
      : 0;

  const areasNeedingImprovement: string[] = [];
  if (snapshot) {
    if (snapshot.flexibility < 50) areasNeedingImprovement.push("Flexibility");
    if (snapshot.hydration < 50) areasNeedingImprovement.push("Hydration");
    if (snapshot.reactionTime < 50) areasNeedingImprovement.push("Reaction Time");
    if (snapshot.balance < 50) areasNeedingImprovement.push("Balance");
  }

  res.json({
    trainingConsistency,
    achievements: achievements.length,
    overallProgress: snapshot?.overallScore ?? 0,
    sleepAvg,
    nutritionScore: 72,
    moodAvg: snapshot ? +(snapshot.mood / 20).toFixed(1) : 4.2,
    coachRecommendations: [
      ...(areasNeedingImprovement.length > 0
        ? areasNeedingImprovement.map((a) => `Increase ${a.toLowerCase()} training — current score is below 50%`)
        : []),
      trainingConsistency > 75
        ? "Great consistency in training — keep it up!"
        : "Aim for more consistent daily training",
      "Consider adding a rest day for better recovery",
    ],
    areasNeedingImprovement,
    weeklyReport: `Riya had a great week! She completed ${completedMissions} of ${totalMissions} training sessions. She's been sleeping well, averaging ${sleepAvg} hours per night.`,
    monthlyReport: `This month showed progress in athletic development. Riya has completed ${achievements.length} achievements and is showing great commitment.`,
  });
}
