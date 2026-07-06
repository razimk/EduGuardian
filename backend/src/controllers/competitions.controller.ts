import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function list(req: Request, res: Response): Promise<void> {
  const competitions = await prisma.competition.findMany({
    where: { childId: param(req, 'childId') },
    orderBy: { date: "asc" },
  });
  res.json(competitions);
}

export async function create(req: Request, res: Response): Promise<void> {
  const { name, date, preparationChecklist, trainingSuggestions, nutritionSuggestions, recoveryPlan, mentalPreparation } = req.body;
  if (!name || !date) {
    res.status(400).json({ error: "name and date are required" });
    return;
  }
  const comp = await prisma.competition.create({
    data: {
      childId: param(req, 'childId'),
      name,
      date: new Date(date),
      preparationChecklist: preparationChecklist || [],
      trainingSuggestions: trainingSuggestions || [],
      nutritionSuggestions: nutritionSuggestions || [],
      recoveryPlan: recoveryPlan || [],
      mentalPreparation: mentalPreparation || [],
    },
  });
  res.status(201).json(comp);
}

export async function update(req: Request, res: Response): Promise<void> {
  const data: Record<string, unknown> = { ...req.body };
  if (data.date) data.date = new Date(data.date as string);
  const comp = await prisma.competition.update({ where: { id: param(req, 'id') }, data });
  res.json(comp);
}

export async function remove(req: Request, res: Response): Promise<void> {
  await prisma.competition.delete({ where: { id: param(req, 'id') } });
  res.status(204).send();
}
