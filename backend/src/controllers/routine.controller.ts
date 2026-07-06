import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function list(req: Request, res: Response): Promise<void> {
  const items = await prisma.dailyRoutineItem.findMany({
    where: { childId: param(req, "childId") },
    orderBy: { sortOrder: "asc" },
  });
  res.json(items);
}

export async function upsert(req: Request, res: Response): Promise<void> {
  const { items } = req.body;
  if (!Array.isArray(items)) {
    res.status(400).json({ error: "items array is required" });
    return;
  }
  const childId = param(req, "childId");
  await prisma.dailyRoutineItem.deleteMany({ where: { childId } });
  const created = await prisma.$transaction(
    items.map((item: any, i: number) =>
      prisma.dailyRoutineItem.create({
        data: {
          childId,
          time: item.time,
          label: item.label,
          emoji: item.emoji,
          category: item.category,
          sortOrder: i,
        },
      })
    )
  );
  res.json(created);
}
