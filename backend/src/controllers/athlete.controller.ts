import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function getProfile(req: Request, res: Response): Promise<void> {
  const profile = await prisma.athleteProfile.findUnique({
    where: { childId: param(req, 'childId') },
  });
  res.json(profile);
}

export async function upsertProfile(req: Request, res: Response): Promise<void> {
  const data = req.body;
  const profile = await prisma.athleteProfile.upsert({
    where: { childId: param(req, 'childId') },
    update: data,
    create: { childId: param(req, 'childId'), ...data },
  });
  res.json(profile);
}
