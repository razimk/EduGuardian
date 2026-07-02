import { GoalNode } from "@/types";

export const mockGoalTree: GoalNode = {
  id: "root",
  title: "Olympic Dream",
  description: "Represent India in Football at the Olympic Games",
  type: "dream",
  emoji: "🏅",
  completed: false,
  children: [
    {
      id: "national",
      title: "National Team",
      description: "Play for the Indian National Football Team",
      type: "national",
      emoji: "🇮🇳",
      completed: false,
      children: [
        {
          id: "state",
          title: "State Selection",
          description: "Get selected for the State-level Football Team",
          type: "state",
          emoji: "🏆",
          completed: false,
          children: [
            {
              id: "district",
              title: "District Champion",
              description: "Win the District-level Football Championship",
              type: "district",
              emoji: "🥇",
              completed: false,
              children: [
                {
                  id: "current",
                  title: "School Sports Day Winner",
                  description: "Win 100m sprint and football skills at School Sports Day",
                  type: "current",
                  emoji: "🎯",
                  completed: false,
                  children: [
                    {
                      id: "daily",
                      title: "Complete Today's Training",
                      description: "Sprint drills + ball control + recovery",
                      type: "daily",
                      emoji: "✅",
                      completed: false,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
