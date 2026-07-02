import { useQuery } from "@tanstack/react-query";
import { CoachDecision } from "../agents/types";

async function fetchAgentDecisions(): Promise<CoachDecision[]> {
  const { headCoachService } = await import("../lib/services/agents/headCoach.service");
  return headCoachService.processQuery({
    childName: "Riya",
    sport: "football",
    query: "coach decisions",
    history: [],
    profile: {},
    stats: {},
    missions: [],
    routine: [],
    nutrition: null,
    sleep: null,
    achievements: [],
    improvements: [],
    insights: null,
    memory: null,
  }).then(r => r.decisions);
}

export function useCoachDecisions() {
  return useQuery({
    queryKey: ["coach-decisions"],
    queryFn: fetchAgentDecisions,
    staleTime: 60_000,
  });
}

async function fetchConsultedAgents(): Promise<string[]> {
  const { headCoachService } = await import("../lib/services/agents/headCoach.service");
  return headCoachService.getConsultedAgents();
}

export function useConsultedAgents() {
  return useQuery({
    queryKey: ["consulted-agents"],
    queryFn: fetchConsultedAgents,
    staleTime: 60_000,
  });
}

async function fetchAgentMemory() {
  const { memoryService } = await import("../lib/services/agents/memory.service");
  const { memoryAgent } = await import("../agents/memory");
  return memoryAgent.retrieveMemory();
}

export function useAgentMemory() {
  return useQuery({
    queryKey: ["agent-memory"],
    queryFn: fetchAgentMemory,
    staleTime: 60_000,
  });
}
