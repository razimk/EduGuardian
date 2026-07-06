import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function listAll(_req: Request, res: Response): Promise<void> {
  const legends = await prisma.legendAthlete.findMany({ orderBy: { name: "asc" } });
  res.json(legends);
}

export async function getById(req: Request, res: Response): Promise<void> {
  const legend = await prisma.legendAthlete.findUnique({ where: { id: param(req, "id") } });
  if (!legend) {
    res.status(404).json({ error: "Legend athlete not found" });
    return;
  }
  res.json(legend);
}
