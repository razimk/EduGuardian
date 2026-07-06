import { Request, Response } from "express";
import prisma from "../utils/prisma";
import { param } from "../utils/params";

export async function list(req: Request, res: Response): Promise<void> {
  const children = await prisma.child.findMany({
    where: { parentId: req.user!.userId },
  });
  res.json(children);
}

export async function getById(req: Request, res: Response): Promise<void> {
  const child = await prisma.child.findFirst({
    where: { id: param(req, 'id'), parentId: req.user!.userId },
  });
  if (!child) {
    res.status(404).json({ error: "Child not found" });
    return;
  }
  res.json(child);
}

export async function create(req: Request, res: Response): Promise<void> {
  const { name, externalGenexcelId, avatarInitials, pin, age, grade } = req.body;
  if (!name) {
    res.status(400).json({ error: "name is required" });
    return;
  }
  const child = await prisma.child.create({
    data: {
      name,
      externalGenexcelId,
      avatarInitials,
      pin,
      age,
      grade,
      parentId: req.user!.userId,
    },
  });
  res.status(201).json(child);
}

export async function update(req: Request, res: Response): Promise<void> {
  const existing = await prisma.child.findFirst({
    where: { id: param(req, 'id'), parentId: req.user!.userId },
  });
  if (!existing) {
    res.status(404).json({ error: "Child not found" });
    return;
  }
  const child = await prisma.child.update({
    where: { id: param(req, 'id') },
    data: req.body,
  });
  res.json(child);
}

export async function remove(req: Request, res: Response): Promise<void> {
  const existing = await prisma.child.findFirst({
    where: { id: param(req, 'id'), parentId: req.user!.userId },
  });
  if (!existing) {
    res.status(404).json({ error: "Child not found" });
    return;
  }
  await prisma.child.delete({ where: { id: param(req, 'id') } });
  res.status(204).send();
}

export async function getSummary(req: Request, res: Response): Promise<void> {
  const child = await prisma.child.findFirst({
    where: { id: param(req, 'id'), parentId: req.user!.userId },
  });
  if (!child) {
    res.status(404).json({ error: "Child not found" });
    return;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [
    mealsLogged,
    supplements,
    appointments,
    pendingAssessments,
    studyCompleted,
    studyAssigned,
  ] = await Promise.all([
    prisma.activityLog.count({ where: { childId: child.id, kind: "meal", occurredAt: { gte: today } } }),
    prisma.reminder.count({ where: { childId: child.id, type: "supplement", status: "completed", dueAt: { gte: today } } }),
    prisma.reminder.findFirst({ where: { childId: child.id, type: "appointment", dueAt: { gte: new Date() } }, orderBy: { dueAt: "asc" } }),
    prisma.reminder.count({ where: { childId: child.id, type: "assessment", status: "pending" } }),
    prisma.reminder.count({ where: { childId: child.id, type: "study", status: "completed", dueAt: { gte: today } } }),
    prisma.reminder.count({ where: { childId: child.id, type: "study", dueAt: { gte: today } } }),
  ]);

  res.json({
    childId: child.id,
    date: today.toISOString().split("T")[0],
    meals: { logged: mealsLogged, target: 3 },
    supplements: { taken: supplements, scheduled: Math.max(supplements, 2) },
    nextAppointment: appointments
      ? { title: appointments.title, datetime: appointments.dueAt.toISOString() }
      : null,
    pendingAssessments,
    study: { completed: studyCompleted, assigned: Math.max(studyAssigned, studyCompleted) },
  });
}
