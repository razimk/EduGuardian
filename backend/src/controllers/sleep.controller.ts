import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function list(req: Request, res: Response): Promise<void> {
  const records = await prisma.sleepRecord.findMany({
    where: { childId: param(req, 'childId') },
    orderBy: { date: "desc" },
    take: 30,
  });
  res.json(records);
}

export async function create(req: Request, res: Response): Promise<void> {
  const { date, duration, quality } = req.body;
  if (!date || duration == null || !quality) {
    res.status(400).json({ error: "date, duration, and quality are required" });
    return;
  }
  const record = await prisma.sleepRecord.create({
    data: { childId: param(req, 'childId'), date: new Date(date), duration, quality },
  });
  res.status(201).json(record);
}
