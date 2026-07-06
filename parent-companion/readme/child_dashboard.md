# Child Interface, Games & AI Coach

This document explains the child-facing experience, the gamified task dashboard, integrated mini-games, and the AI Champion Coach system.

---

## 1. Playful Gamified Task Dashboard

The child interface (/child) is designed to be engaging, encouraging daily task completion without feeling punitive.

* **Task Progression:**
  * File: [ChildTaskPage.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/ChildTaskPage.tsx)
  * Simple, clear interface displaying tasks split into two sections: **To do** and **Done**.
  * Shows a progress bar and a star counter to reward children for completing their tasks.
* **Child Task Cards:**
  * File: [ChildTaskCard.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/ChildTaskCard.tsx)
  * Large, kid-friendly cards featuring subject/category icons.
  * Interactive "Tap to Complete" triggers that update state dynamically across both the parent and child panels.

---

## 2. Claymorphic Design & Playful Styling

The interface features an engaging visual design specifically optimized for children:

* **Claymorphic Cards:**
  * File: [ClayCard.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/ClayCard.tsx)
  * Implements 3D card borders, soft inner shadows, and dynamic hover offsets.
* **Layout Blocks:**
  * Uses rounded corners, playful typography, and soft pastel backgrounds (greens, pinks, purples, oranges) unified with the parent application's theme colors.

---

## 3. Educational & Focus Games

To promote cognitive development and focus, the child dashboard integrates three mini-games:

* **Chess:**
  * File: [Chess.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/Chess.tsx)
  * A fully functional chessboard supporting standard moves, player vs. local computer AI modes, turn tracking, move validation, and victory notifications.
* **Sudoku:**
  * File: [Sudoku.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/Sudoku.tsx)
  * Classic number puzzle featuring automatic cell checking, dynamic difficulty selectors (Easy, Medium, Hard), mistake tracking, and visual completion effects.
* **Memory Match:**
  * File: [MemoryMatch.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/MemoryMatch.tsx)
  * Card-flipping match game with grid options (4x4 or 6x6), click-tracking counters, timer trackers, and performance reviews.

---

## 4. Coco Assistant

* **Frontend Component:**
  * File: [CocoAssistant.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/CocoAssistant.tsx)
  * An animated avatar representing Coco the Coconut.
  * Supports speech-to-text input (using the Web Speech API) and text-to-speech feedback (using SpeechSynthesis).
* **AI Engine:**
  * File: [cocoEngine.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/cocoEngine.ts)
  * Extracts child context (completed tasks, study plan, goals, passions) to build the prompt.
  * Sends requests to `/api/coco` to generate responses.

---

## 5. The Champion Coach Widgets

The child dashboard features coach widgets to help children stay motivated and organized:

* **Morning Briefing:**
  * File: [MorningBriefing.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/MorningBriefing.tsx)
  * A welcoming daily overview detailing goals, weather (mocked), reminders, and a positive quote.
* **Smart Missions:**
  * File: [SmartMissions.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/SmartMissions.tsx)
  * Context-specific challenges (e.g. *"Drink 3 cups of water before noon"*) with progress bars and star rewards.
* **Goal Tree & Adaptive Plans:**
  * Files: [GoalTree.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/GoalTree.tsx) & [AdaptivePlan.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/AdaptivePlan.tsx)
  * Visualizes achievements and outlines daily study paths.
* **Coach Timeline & Decisions:**
  * Files: [CoachTimeline.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/CoachTimeline.tsx) & [DecisionCard.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/DecisionCard.tsx)
  * Recommends focus sessions or breaks based on progress.
* **Weekly & Monthly Reviews:**
  * Files: [WeeklyReview.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/WeeklyReview.tsx) & [MonthlyReview.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/MonthlyReview.tsx)
  * Summarizes stats, stars earned, subjects mastered, and areas for improvement.
* **Performance Prediction:**
  * File: [PerformancePrediction.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/PerformancePrediction.tsx)
  * Visualizes focus trends and predicts weekly goals.
* **Proactive Notifications:**
  * File: [ProactiveNotifications.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/champion/ProactiveNotifications.tsx)
  * Display messages from the virtual coach (e.g., reminding the child to take a screen break).
