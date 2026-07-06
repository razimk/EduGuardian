import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function listPassions(_req: Request, res: Response): Promise<void> {
  const passions = await prisma.passion.findMany({ orderBy: { category: "asc" } });
  res.json(passions);
}

export async function listChildPassions(req: Request, res: Response): Promise<void> {
  const passions = await prisma.childPassion.findMany({
    where: { childId: param(req, 'childId') },
    include: { passion: true },
  });
  res.json(passions);
}

export async function selectPassion(req: Request, res: Response): Promise<void> {
  const { passionId } = req.body;
  if (!passionId) {
    res.status(400).json({ error: "passionId is required" });
    return;
  }
  const existing = await prisma.childPassion.findFirst({
    where: { childId: param(req, 'childId'), passionId },
  });
  if (existing) {
    res.json(existing);
    return;
  }
  const cp = await prisma.childPassion.create({
    data: { childId: param(req, 'childId'), passionId },
    include: { passion: true },
  });
  res.status(201).json(cp);
}

export async function updateProgress(req: Request, res: Response): Promise<void> {
  const { level, progress, daysPracticed, completedLessons, currentStreak, currentStageIndex, practicePlan } = req.body;
  const cp = await prisma.childPassion.update({
    where: { id: param(req, 'id') },
    data: { level, progress, daysPracticed, completedLessons, currentStreak, currentStageIndex, practicePlan },
    include: { passion: true },
  });
  res.json(cp);
}
