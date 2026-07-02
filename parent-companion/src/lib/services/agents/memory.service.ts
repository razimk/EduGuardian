import { AthleteMemory, AgentContext } from "../../../agents/types";
import { memoryAgent } from "../../../agents/memory";

export class MemoryService {
  getMemory(context?: AgentContext): AthleteMemory | null {
    return memoryAgent.retrieveMemory();
  }

  updateMemory(partial: Partial<AthleteMemory>): void {
    memoryAgent.updateMemory(partial);
  }

  storeMemory(key: string, value: any): void {
    memoryAgent.storeMemory(key, value);
  }

  createContext(partial: Partial<AgentContext>): AgentContext {
    return {
      childName: partial.childName || "Riya",
      sport: partial.sport || "football",
      query: partial.query || "",
      history: partial.history || [],
      profile: partial.profile || {},
      stats: partial.stats || {},
      missions: partial.missions || [],
      routine: partial.routine || [],
      nutrition: partial.nutrition || null,
      sleep: partial.sleep || null,
      achievements: partial.achievements || [],
      improvements: partial.improvements || [],
      insights: partial.insights || null,
      memory: partial.memory || this.getMemory(),
    };
  }
}

export const memoryService = new MemoryService();
