import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, SchedulerEvent } from "../types";

const defaultEvents: SchedulerEvent[] = [
  { time: "7:00 AM", type: "hydrate", message: "Wake up and drink a glass of water! 💧", recurring: true },
  { time: "7:30 AM", type: "meal", message: "Time for a healthy breakfast!", recurring: true },
  { time: "8:00 AM", type: "stretch", message: "Morning stretch routine — 5 min", recurring: true },
  { time: "10:00 AM", type: "snack", message: "Snack time! Grab some fruit or nuts.", recurring: true },
  { time: "4:00 PM", type: "training", message: "Training session time! Get your gear ready! ⚽", recurring: true },
  { time: "5:00 PM", type: "hydrate", message: "Rehydrate after training! 💧", recurring: true },
  { time: "6:00 PM", type: "homework", message: "Time for homework or reading 📚", recurring: true },
  { time: "7:30 PM", type: "meal", message: "Dinner time! Refuel your body.", recurring: true },
  { time: "9:00 PM", type: "sleep", message: "Wind down — no screens, time to relax 😴", recurring: true },
];

export class SchedulerAgent extends BaseAgent {
  name = "Scheduler Agent";
  description = "Manages daily schedule, reminders, and timing of events";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("schedule") || query.includes("remind") || query.includes("timeline") || query.includes("today")) {
      return {
        content: `Here's your schedule for today:\n\n${defaultEvents.map(e => `• **${e.time}** — ${e.message}`).join("\n")}`,
        data: defaultEvents,
        confidence: 90,
      };
    }

    if (query.includes("next") || query.includes("what's next") || query.includes("upcoming")) {
      const now = new Date();
      const currentHour = now.getHours();
      const currentMinute = now.getMinutes();
      const currentTotalMinutes = currentHour * 60 + currentMinute;

      const nextEvent = defaultEvents.find(e => {
        const [h, m] = e.time.match(/\d+/g)!.map(Number);
        const isPM = e.time.includes("PM");
        let eventHour = h;
        if (isPM && h !== 12) eventHour += 12;
        if (!isPM && h === 12) eventHour = 0;
        return (eventHour * 60 + m) > currentTotalMinutes;
      });

      if (nextEvent) {
        return {
          content: `Coming up next: **${nextEvent.time}** — ${nextEvent.message}`,
          data: nextEvent,
          confidence: 92,
        };
      }

      return {
        content: "All done for today! Great job sticking to the schedule. Rest up for tomorrow! 🌟",
        data: null,
        confidence: 88,
      };
    }

    return {
      content: `Daily schedule loaded. ${defaultEvents.length} events planned today.`,
      data: defaultEvents,
      confidence: 85,
    };
  }
}

export const schedulerAgent = new SchedulerAgent();
