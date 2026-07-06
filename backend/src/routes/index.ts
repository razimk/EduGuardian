import { Router } from "express";
import { authenticate } from "../middleware/auth";

import * as children from "../controllers/children.controller";
import * as reminders from "../controllers/reminders.controller";
import * as activity from "../controllers/activity.controller";
import * as study from "../controllers/study.controller";
import * as passions from "../controllers/passions.controller";
import * as athlete from "../controllers/athlete.controller";
import * as missions from "../controllers/missions.controller";
import * as sleep from "../controllers/sleep.controller";
import * as competitions from "../controllers/competitions.controller";
import * as achievements from "../controllers/achievements.controller";
import * as coach from "../controllers/coach.controller";
import * as routine from "../controllers/routine.controller";
import * as nutrition from "../controllers/nutrition.controller";
import * as legends from "../controllers/legends.controller";
import * as stats from "../controllers/stats.controller";
import * as insights from "../controllers/insights.controller";

const router = Router();

router.use(authenticate);

// Children
router.get("/children", children.list);
router.post("/children", children.create);
router.get("/children/:id", children.getById);
router.patch("/children/:id", children.update);
router.delete("/children/:id", children.remove);
router.get("/children/:id/summary", children.getSummary);

// Reminders
router.get("/children/:childId/reminders", reminders.list);
router.post("/children/:childId/reminders", reminders.create);
router.patch("/children/:childId/reminders/:id", reminders.update);
router.delete("/children/:childId/reminders/:id", reminders.remove);

// Activity
router.get("/children/:childId/activity", activity.list);
router.post("/children/:childId/activity", activity.create);

// Study Plans
router.get("/children/:childId/study-plan", study.getPlan);
router.put("/children/:childId/study-plan", study.upsertPlan);

// Passions
router.get("/passions", passions.listPassions);
router.get("/children/:childId/passions", passions.listChildPassions);
router.post("/children/:childId/passions", passions.selectPassion);
router.patch("/children/:childId/passions/:id", passions.updateProgress);

// Athlete Profile
router.get("/children/:childId/athlete-profile", athlete.getProfile);
router.put("/children/:childId/athlete-profile", athlete.upsertProfile);

// Daily Missions
router.get("/children/:childId/missions", missions.list);
router.post("/children/:childId/missions", missions.create);
router.patch("/children/:childId/missions/:id", missions.updateProgress);

// Sleep
router.get("/children/:childId/sleep", sleep.list);
router.post("/children/:childId/sleep", sleep.create);

// Competitions
router.get("/children/:childId/competitions", competitions.list);
router.post("/children/:childId/competitions", competitions.create);
router.patch("/children/:childId/competitions/:id", competitions.update);
router.delete("/children/:childId/competitions/:id", competitions.remove);

// Achievements
router.get("/achievements", achievements.listAll);
router.get("/children/:childId/achievements", achievements.listChildAchievements);
router.post("/children/:childId/achievements", achievements.unlock);

// Coach
router.get("/children/:childId/coach", coach.listMessages);
router.post("/children/:childId/coach", coach.sendMessage);

// Daily Routine
router.get("/children/:childId/routine", routine.list);
router.put("/children/:childId/routine", routine.upsert);

// Nutrition Plan
router.get("/children/:childId/nutrition", nutrition.getPlan);
router.put("/children/:childId/nutrition", nutrition.upsertPlan);

// Legend Athletes
router.get("/legends", legends.listAll);
router.get("/legends/:id", legends.getById);

// Stats
router.get("/children/:childId/stats/latest", stats.getLatest);
router.get("/children/:childId/stats/improvements", stats.listImprovements);
router.put("/children/:childId/stats", stats.upsertSnapshot);

// Insights
router.get("/children/:childId/insights", insights.getInsights);

export default router;
