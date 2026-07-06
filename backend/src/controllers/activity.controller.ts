import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function list(req: Request, res: Response): Promise<void> {
  const logs = await prisma.activityLog.findMany({
    where: { childId: param(req, 'childId') },
    orderBy: { occurredAt: "desc" },
    take: 50,
  });
  res.json(logs);
}

export async function create(req: Request, res: Response): Promise<void> {
  const { kind, label, occurredAt } = req.body;
  if (!kind || !label) {
    res.status(400).json({ error: "kind and label are required" });
    return;
  }
  const log = await prisma.activityLog.create({
    data: {
      childId: param(req, 'childId'),
      kind,
      label,
      occurredAt: occurredAt ? new Date(occurredAt) : new Date(),
    },
  });
  res.status(201).json(log);
}
