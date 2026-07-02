export interface AgentContext {
  childName: string;
  sport: string;
  profile: Record<string, any>;
  stats: Record<string, any>;
  memory: Record<string, any>;
  chatHistory: Record<string, any>[];
}

export interface AgentDecision {
  action: string;
  reason: string;
  confidence: number;
  priority: "high" | "medium" | "low";
}

export interface AgentModule {
  name: string;
  observe(ctx: AgentContext): Promise<any>;
  decide(ctx: AgentContext): Promise<AgentDecision[]>;
  reflect(result: any): Promise<void>;
}
