import { CoachMemory } from "@/types";
import { mockCoachMemory } from "@/data/mock/memory";

export class MemoryService {
  async getMemory(): Promise<CoachMemory> {
    return mockCoachMemory;
  }

  async updateMemory(update: Partial<CoachMemory>): Promise<CoachMemory> {
    return { ...mockCoachMemory, ...update };
  }
}

export const memoryService = new MemoryService();
