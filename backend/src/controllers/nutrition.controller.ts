import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function getPlan(req: Request, res: Response): Promise<void> {
  const plan = await prisma.nutritionPlan.findUnique({
    where: { childId: param(req, "childId") },
  });
  res.json(plan);
}

export async function upsertPlan(req: Request, res: Response): Promise<void> {
  const { breakfast, lunch, dinner, snacks, hydration, preWorkout, postWorkout, healthyAlternatives } = req.body;
  const plan = await prisma.nutritionPlan.upsert({
    where: { childId: param(req, "childId") },
    update: { breakfast, lunch, dinner, snacks, hydration, preWorkout, postWorkout, healthyAlternatives },
    create: {
      childId: param(req, "childId"),
      breakfast,
      lunch,
      dinner,
      snacks,
      hydration: hydration ?? [],
      preWorkout: preWorkout ?? [],
      postWorkout: postWorkout ?? [],
      healthyAlternatives: healthyAlternatives ?? [],
    },
  });
  res.json(plan);
}
