import { BaseAgent } from "../base";
import { AgentContext, AgentOutput } from "../types";

export class ToolsAgent extends BaseAgent {
  name = "Tools Agent";
  description = "Provides utility tools: calculations, conversions, timers, and reminders";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("calculate") || query.includes("calc")) {
      const match = query.match(/(\d+)\s*([+\-*/])\s*(\d+)/);
      if (match) {
        const a = parseFloat(match[1]);
        const op = match[2];
        const b = parseFloat(match[3]);
        let result: number;
        switch (op) {
          case "+": result = a + b; break;
          case "-": result = a - b; break;
          case "*": result = a * b; break;
          case "/": result = b !== 0 ? a / b : NaN; break;
          default: result = NaN;
        }
        if (!isNaN(result)) {
          return { content: `${a} ${op} ${b} = ${result}`, confidence: 100 };
        }
      }
      return { content: "I couldn't parse that calculation. Try something like '3 + 5'.", confidence: 60 };
    }

    if (query.includes("convert")) {
      return { content: "I can help with conversions! What would you like to convert?", confidence: 75 };
    }

    if (query.includes("help") && (query.includes("tool") || query.includes("command"))) {
      return {
        content: "Available tools:\n• Calculate: try '2 + 2'\n• Remind me: 'remind me to stretch at 4pm'\n• Schedule: 'what's next in my schedule'",
        confidence: 90,
      };
    }

    return {
      content: "Tools ready. I can help with calculations and simple tasks.",
      confidence: 80,
    };
  }
}

export const toolsAgent = new ToolsAgent();
