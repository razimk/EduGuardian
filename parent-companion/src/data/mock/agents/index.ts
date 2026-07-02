export const mockAgentRegistrations = [
  { name: "Memory Agent", keywords: ["remember", "what do you know", "about me", "who am i"], priority: 9 },
  { name: "Planner Agent", keywords: ["plan", "schedule", "today", "routine", "today's", "week"], priority: 8 },
  { name: "Training Agent", keywords: ["drill", "practice", "exercise", "train", "technique", "form", "workout"], priority: 8 },
  { name: "Nutrition Agent", keywords: ["eat", "food", "meal", "nutrition", "diet", "hydrate", "water", "drink", "protein"], priority: 7 },
  { name: "Recovery Agent", keywords: ["recover", "rest", "sore", "tired", "sleep", "stretch"], priority: 7 },
  { name: "Competition Agent", keywords: ["competition", "event", "tournament", "match", "game", "sports day"], priority: 6 },
  { name: "Motivation Agent", keywords: ["motivate", "encourage", "feeling", "sad", "hard", "proud", "achievement"], priority: 6 },
  { name: "Reflection Agent", keywords: ["reflect", "review", "summary", "how was", "yesterday", "today was"], priority: 5 },
  { name: "Knowledge Agent", keywords: ["fact", "know", "interesting", "tell me", "why", "how does", "explain"], priority: 4 },
  { name: "Scheduler Agent", keywords: ["schedule", "remind", "timeline", "next", "upcoming", "what's next"], priority: 5 },
  { name: "Tools Agent", keywords: ["calculate", "calc", "convert", "tool"], priority: 3 },
];

export const mockAgentPriorities = {
  high: ["Memory Agent", "Planner Agent", "Training Agent"],
  medium: ["Nutrition Agent", "Recovery Agent", "Competition Agent", "Motivation Agent", "Reflection Agent", "Scheduler Agent"],
  low: ["Knowledge Agent", "Tools Agent"],
};
