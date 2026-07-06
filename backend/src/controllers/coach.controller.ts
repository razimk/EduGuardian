import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";
import { generateCoachResponse } from "../services/coach.service";

export async function listMessages(req: Request, res: Response): Promise<void> {
  const messages = await prisma.coachMessage.findMany({
    where: { childId: param(req, 'childId') },
    orderBy: { timestamp: "asc" },
    take: 100,
  });
  res.json(messages);
}

export async function sendMessage(req: Request, res: Response): Promise<void> {
  const { role, text } = req.body;
  if (!role || !text) {
    res.status(400).json({ error: "role and text are required" });
    return;
  }

  const childId = param(req, 'childId');

  const userMessage = await prisma.coachMessage.create({
    data: { childId, role, text },
  });

  if (role === "athlete") {
    const profile = await prisma.athleteProfile.findUnique({ where: { childId } });
    const sport = profile?.primarySport || "football";
    const reply = generateCoachResponse(sport, text);

    const coachMessage = await prisma.coachMessage.create({
      data: { childId, role: "coach", text: reply },
    });

    res.status(201).json({ user: userMessage, coach: coachMessage });
    return;
  }

  res.status(201).json({ user: userMessage });
}
