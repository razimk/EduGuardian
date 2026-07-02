import { MonthlyReview } from "@/types";

export const mockMonthlyReview: MonthlyReview = {
  monthLabel: "June 2026",
  narrative:
    "This month showed excellent progress in overall athletic development. Your endurance improved significantly thanks to consistent running drills. Strength training is showing early results. However, sleep quality declined slightly during exam week, which affected recovery scores. Your dedication to morning training has been impressive — you've only missed 2 sessions all month!",
  improvements: [
    "Endurance improved by 12% — best improvement this month",
    "Strength up by 10% — pushups and core work paying off",
    "Agility improved by 8% — cone drills are working",
    "Training consistency reached 78% — up from 65% last month",
  ],
  declines: [
    "Sleep quality dropped during exam week (avg 6.5h vs target 8.5h)",
    "Hydration inconsistent on weekends",
    "Flexibility progress plateaued at 48%",
  ],
  nextMonthFocus: [
    "Recovery — prioritize sleep schedule post-exams",
    "Flexibility — daily 15-min stretching routine",
    "Hydration — set phone reminders for water intake",
    "Competition prep — specific drills for School Sports Day",
  ],
};
