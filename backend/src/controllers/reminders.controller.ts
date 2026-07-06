import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function list(req: Request, res: Response): Promise<void> {
  const reminders = await prisma.reminder.findMany({
    where: { childId: param(req, 'childId') },
    orderBy: { dueAt: "asc" },
  });
  res.json(reminders);
}

export async function create(req: Request, res: Response): Promise<void> {
  const { title, type, dueAt, repeat, notes, subject, topic } = req.body;
  if (!title || !type || !dueAt) {
    res.status(400).json({ error: "title, type, and dueAt are required" });
    return;
  }
  const reminder = await prisma.reminder.create({
    data: { childId: param(req, 'childId'), title, type, dueAt: new Date(dueAt), repeat, notes, subject, topic },
  });
  res.status(201).json(reminder);
}

export async function update(req: Request, res: Response): Promise<void> {
  const existing = await prisma.reminder.findFirst({
    where: { id: param(req, 'id'), childId: param(req, 'childId') },
  });
  if (!existing) {
    res.status(404).json({ error: "Reminder not found" });
    return;
  }
  const data: Record<string, unknown> = { ...req.body };
  if (data.dueAt) data.dueAt = new Date(data.dueAt as string);
  const reminder = await prisma.reminder.update({ where: { id: param(req, 'id') }, data });
  res.json(reminder);
}

export async function remove(req: Request, res: Response): Promise<void> {
  const existing = await prisma.reminder.findFirst({
    where: { id: param(req, 'id'), childId: param(req, 'childId') },
  });
  if (!existing) {
    res.status(404).json({ error: "Reminder not found" });
    return;
  }
  await prisma.reminder.delete({ where: { id: param(req, 'id') } });
  res.status(204).send();
}
