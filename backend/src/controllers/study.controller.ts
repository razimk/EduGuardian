import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function getPlan(req: Request, res: Response): Promise<void> {
  const plan = await prisma.studyPlan.findFirst({
    where: { childId: param(req, 'childId') },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });
  res.json(plan);
}

export async function upsertPlan(req: Request, res: Response): Promise<void> {
  const { weekLabel, days } = req.body;
  if (!weekLabel || !days) {
    res.status(400).json({ error: "weekLabel and days are required" });
    return;
  }

  const plan = await prisma.studyPlan.upsert({
    where: { id: param(req, 'id') || "none" },
    update: {
      weekLabel,
      items: {
        deleteMany: {},
        create: days.flatMap((d: { day: string; items: { subject: string; topic: string }[] }) =>
          d.items.map((i) => ({ day: d.day, subject: i.subject, topic: i.topic }))
        ),
      },
    },
    create: {
      childId: param(req, 'childId'),
      weekLabel,
      items: {
        create: days.flatMap((d: { day: string; items: { subject: string; topic: string }[] }) =>
          d.items.map((i) => ({ day: d.day, subject: i.subject, topic: i.topic }))
        ),
      },
    },
    include: { items: true },
  });
  res.json(plan);
}
