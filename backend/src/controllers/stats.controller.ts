import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function getLatest(req: Request, res: Response): Promise<void> {
  const snapshot = await prisma.statSnapshot.findFirst({
    where: { childId: param(req, "childId") },
    orderBy: { week: "desc" },
  });
  if (!snapshot) {
    res.json({
      strength: 0, speed: 0, endurance: 0, flexibility: 0,
      agility: 0, balance: 0, reactionTime: 0, sleep: 0,
      hydration: 0, trainingConsistency: 0, mood: 0, overallScore: 0,
    });
    return;
  }
  res.json({
    strength: snapshot.strength,
    speed: snapshot.speed,
    endurance: snapshot.endurance,
    flexibility: snapshot.flexibility,
    agility: snapshot.agility,
    balance: snapshot.balance,
    reactionTime: snapshot.reactionTime,
    sleep: snapshot.sleep,
    hydration: snapshot.hydration,
    trainingConsistency: snapshot.trainingConsistency,
    mood: snapshot.mood,
    overallScore: snapshot.overallScore,
  });
}

export async function listImprovements(req: Request, res: Response): Promise<void> {
  const snapshots = await prisma.statSnapshot.findMany({
    where: { childId: param(req, "childId") },
    orderBy: { week: "asc" },
  });
  res.json(
    snapshots.map((s) => ({
      week: `Week ${s.week}`,
      strength: s.strength,
      speed: s.speed,
      endurance: s.endurance,
      agility: s.agility,
    }))
  );
}

export async function upsertSnapshot(req: Request, res: Response): Promise<void> {
  const data = req.body;
  const snapshot = await prisma.statSnapshot.upsert({
    where: { id: data.id ?? "none" },
    update: data,
    create: { childId: param(req, "childId"), ...data },
  });
  res.json(snapshot);
}
