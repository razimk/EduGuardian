import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function list(req: Request, res: Response): Promise<void> {
  const missions = await prisma.dailyMission.findMany({
    where: { childId: param(req, 'childId') },
    orderBy: { date: "desc" },
  });
  res.json(missions);
}

export async function create(req: Request, res: Response): Promise<void> {
  const { title, description, xp, coins, progress, target, emoji } = req.body;
  if (!title) {
    res.status(400).json({ error: "title is required" });
    return;
  }
  const mission = await prisma.dailyMission.create({
    data: { childId: param(req, 'childId'), title, description, xp, coins, progress, target, emoji },
  });
  res.status(201).json(mission);
}

export async function updateProgress(req: Request, res: Response): Promise<void> {
  const { progress, completed } = req.body;
  const mission = await prisma.dailyMission.update({
    where: { id: param(req, 'id') },
    data: { progress, completed },
  });
  res.json(mission);
}
