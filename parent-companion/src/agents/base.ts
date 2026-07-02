import { AgentModule, AgentContext, AgentOutput } from "./types";

export abstract class BaseAgent implements AgentModule {
  abstract name: string;
  abstract description: string;

  async initialize(): Promise<void> {
    console.log(`[${this.name}] initialized`);
  }

  abstract execute(context: AgentContext): Promise<AgentOutput>;

  async reflect(result: any): Promise<void> {
    console.log(`[${this.name}] reflected on:`, result);
  }

  async update(data: any): Promise<void> {
    console.log(`[${this.name}] updated with:`, data);
  }

  async shutdown(): Promise<void> {
    console.log(`[${this.name}] shut down`);
  }
}
