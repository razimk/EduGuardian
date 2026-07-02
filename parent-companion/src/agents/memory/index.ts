import { BaseAgent } from "../base";
import { AgentContext, AgentOutput, AthleteMemory } from "../types";

const defaultMemory: AthleteMemory = {
  name: "Riya",
  age: 10,
  sport: "football",
  goals: ["Become faster", "Improve stamina", "Become a football player"],
  weaknesses: ["Flexibility", "Hydration habits"],
  strengths: ["Speed", "Endurance", "Positive attitude"],
  favoriteExercises: ["Cone drills", "Passing practice", "Sprint intervals"],
  preferredCoachingStyle: "friendly",
  competitionHistory: [
    { event: "School Sports Day", date: "2026-08-12", result: "Upcoming" },
  ],
  achievements: ["First Steps", "Consistency King", "Hydration Hero"],
  conversationHistory: [],
  currentInjuries: "None",
  coachNotes: "Riya responds well to visual demonstrations. Loses focus after 45 min.",
  lastWeekPerformance: "Completed 85% of training sessions. Speed improved by 4%.",
  createdAt: "2026-06-25T10:00:00.000Z",
  updatedAt: "2026-06-28T12:00:00.000Z",
};

export class MemoryAgent extends BaseAgent {
  name = "Memory Agent";
  description = "Stores and retrieves athlete memory, history, and preferences";
  private memory: AthleteMemory = { ...defaultMemory };

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("remember") || query.includes("what do you know") || query.includes("about me")) {
      return {
        content: `I remember you, ${this.memory.name}! You're ${this.memory.age} years old and your favorite sport is ${this.memory.sport}. Your dream is to ${this.memory.goals[2]}. Your biggest strength is ${this.memory.strengths[0]} and we're working on improving your ${this.memory.weaknesses[0]}.`,
        data: this.memory,
        confidence: 95,
      };
    }

    return {
      content: `Athlete memory loaded. ${this.memory.name}, age ${this.memory.age}, sport: ${this.memory.sport}.`,
      data: this.memory,
      confidence: 95,
    };
  }

  storeMemory(key: string, value: any) {
    (this.memory as any)[key] = value;
    this.memory.updatedAt = new Date().toISOString();
  }

  retrieveMemory(): AthleteMemory {
    return { ...this.memory };
  }

  updateMemory(partial: Partial<AthleteMemory>) {
    Object.assign(this.memory, partial);
    this.memory.updatedAt = new Date().toISOString();
  }

  forgetMemory(key: string) {
    delete (this.memory as any)[key];
  }
}

export const memoryAgent = new MemoryAgent();
