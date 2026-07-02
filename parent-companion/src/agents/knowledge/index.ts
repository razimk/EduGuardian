import { BaseAgent } from "../base";
import { AgentContext, AgentOutput } from "../types";

const facts: Record<string, string[]> = {
  football: [
    "Football is played by 250 million players in over 200 countries!",
    "The modern football was invented in England in 1863.",
    "A football match has 11 players per team on the field.",
    "The fastest recorded shot in football was 130 km/h!",
    "Professional footballers run about 10-12 km per match.",
  ],
  training: [
    "Consistency matters more than intensity for young athletes.",
    "Your muscles grow during rest, not during exercise.",
    "Dynamic stretching before activity reduces injury risk by 30%.",
    "It takes about 10,000 hours of practice to master a sport.",
    "Visualization practice activates the same brain areas as real practice.",
  ],
  nutrition: [
    "Water makes up about 60% of your body weight.",
    "Athletes need more protein than non-athletes for muscle repair.",
    "Complex carbs provide sustained energy for training.",
    "Calcium and Vitamin D are crucial for growing bones.",
    "Eating within 30 minutes after training helps recovery.",
  ],
};

const defaultFacts = facts.football.concat(facts.training);

export class KnowledgeAgent extends BaseAgent {
  name = "Knowledge Agent";
  description = "Answers questions with fun facts and educational content";

  async execute(context: AgentContext): Promise<AgentOutput> {
    const query = context.query.toLowerCase();

    if (query.includes("fact") || query.includes("know") || query.includes("interesting") || query.includes("tell me")) {
      const pool = facts[context.sport?.toLowerCase()] || defaultFacts;
      const fact = pool[Math.floor(Math.random() * pool.length)];
      return {
        content: `Did you know? ${fact}`,
        confidence: 94,
      };
    }

    if (query.includes("why") || query.includes("how does") || query.includes("explain")) {
      return {
        content: `Great question! Here's what I know: ${facts.training[Math.floor(Math.random() * facts.training.length)]}`,
        confidence: 82,
      };
    }

    return {
      content: defaultFacts[Math.floor(Math.random() * defaultFacts.length)],
      confidence: 88,
    };
  }
}

export const knowledgeAgent = new KnowledgeAgent();
