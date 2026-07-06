import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function listAll(_req: Request, res: Response): Promise<void> {
  const achievements = await prisma.achievement.findMany();
  res.json(achievements);
}

export async function listChildAchievements(req: Request, res: Response): Promise<void> {
  const achievements = await prisma.childAchievement.findMany({
    where: { childId: param(req, 'childId') },
    include: { achievement: true },
    orderBy: { unlockedAt: "desc" },
  });
  res.json(achievements);
}

export async function unlock(req: Request, res: Response): Promise<void> {
  const { achievementId } = req.body;
  if (!achievementId) {
    res.status(400).json({ error: "achievementId is required" });
    return;
  }
  const existing = await prisma.childAchievement.findFirst({
    where: { childId: param(req, 'childId'), achievementId },
  });
  if (existing) {
    res.json(existing);
    return;
  }
  const ca = await prisma.childAchievement.create({
    data: { childId: param(req, 'childId'), achievementId },
    include: { achievement: true },
  });
  res.status(201).json(ca);
}
