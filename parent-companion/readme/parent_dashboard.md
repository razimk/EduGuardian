# Parent Dashboard & Core Features

This document explains the parent's control center, its components, widgets, the task manager (Reminders), and the conversational AI assistant.

---

## 1. Parent Dashboard Overview

The Parent Dashboard (/dashboard) displays status updates about the child's daily routines.

### Key Visual Components
* **Summary Cards:**
  * File: [SummaryCards.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/SummaryCards.tsx)
  * Displays quick stats: Meal plan updates, supplement status, assigned studies completion, time until the next appointment, and pending cognitive assessments.
* **Today's Rhythm (Timeline):**
  * File: [DayRhythm.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/DayRhythm.tsx)
  * A structured vertical chronological feed detailing the child's daily schedule (e.g. morning breakfast, afternoon studies, medication timings, sleep schedules) with status badges.
* **Attention Panel:**
  * File: [AttentionPanel.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/AttentionPanel.tsx)
  * A list highlighting critical or overdue tasks (e.g., missed meals, unfinished study subjects, late medications) requiring parental action or review.
* **Recent Activity Feed:**
  * File: [ActivityFeed.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/ActivityFeed.tsx)
  * Logs recent occurrences (e.g. *"Riya completed math quiz"* or *"Parent updated breakfast schedule"*) with precise time stamps.

---

## 2. Reminders & Task CRUD

The Reminders Manager (/reminders) handles task configurations.

* **List and Filtering:**
  * File: [ReminderCard.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/ReminderCard.tsx)
  * Categorizes tasks into **Today**, **Upcoming**, **Overdue**, and **Completed** buckets.
* **Reminder Forms:**
  * File: [ReminderForm.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/ReminderForm.tsx)
  * Custom modal to create, edit, or configure tasks.
  * Supported Types: `meal`, `supplement`, `appointment`, `assessment`, `study`.
  * Configures properties: title, time, schedule, quantity (for supplements/water), doctor name/location (for appointments), or educational subjects/topics.

---

## 3. Study Assignment Engine

The Assign Studies interface (/assign) allows parents to set specific topics.

* Parents select a subject from a curated set (Math, Science, English, Social Studies, Computer Science).
* Parents provide specific topics and instructions, scheduling due times.
* Any active assignments populate a list where parents can track completion status, delete active study modules, or review historical metrics.

---

## 4. Parent AI Copilot/Assistant

The parent view embeds a smart assistant to help interpret progress, suggest modifications, or query active lists.

* **Front-End Component:**
  * File: [AIAssistant.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/AIAssistant.tsx)
  * Opens as a floating sidebar or bottom sheet. Features quick prompt suggestion chips (e.g., *"What is overdue?"*, *"Analyze studies progress"*).
* **Intent Engine:**
  * File: [aiAgent.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/aiAgent.ts)
  * Processes natural language queries locally via keyword and regex rule routing.
  * Supported Intents:
    * `greeting` - Snapshot of overall daily completion status.
    * `overdue` - Lists tasks needing immediate attention.
    * `study` - Analyzes child learning paths and study plans.
    * `health` - Synthesizes nutrition, water, and exercise compliance.
    * `medication` - Summarizes supplement dosage logs.
    * `recommend` - Suggests personalized recipes, study pacing, or breaks.
    * `app_guide` - Triggers an interactive system walkthrough using metadata mapping in [appGuide.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/appGuide.ts).
