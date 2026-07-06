# Data, Mock APIs & Services

This document details the data structures, mock API layers, server endpoint implementations, and the core services driving the Parent Companion.

---

## 1. Type Declarations

All core TypeScript schemas are centralized in:
* File: [index.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/types/index.ts)

### Core Interfaces:
* `Reminder`: Represents a task. Fields: `id`, `title`, `type` (`meal` | `supplement` | `appointment` | `assessment` | `study`), `dueAt`, `status` (`pending` | `completed`), `details` (key-value properties like medication name, dosage count, study topic, subject, etc.).
* `ChildSummary`: Aggregates active status summaries: tasks done, overdue count, star balance, focus level, and next milestone.
* `WeeklyPlan`: Map of scheduled subjects and lessons for each day of the current week.
* `ActivityItem`: Log entry indicating state changes or completed activities.
* `Parent` / `Child`: Profiles detailing credentials, names, and preferences.

---

## 2. In-Memory Mock Database

Since this is a frontend-first architecture, the application maintains state locally to simulate live sync:
* Source File: [mockData.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/data/mockData.ts)
* Contains default data: lists of reminders, weekly schedule structures, child records (Riya, PIN 1234), activity logs, and list options.
* Additional Mock Files:
  * Location: [mock directory](file:///c:/Users/hp/Edu/Task/parent-companion/src/data/mock)
  * Modules: `adaptivePlan.ts`, `coachDecision.ts`, `goalTree.ts`, `insights.ts`, `memory.ts`, `smartMissions.ts`, etc.

---

## 3. Mock API Layer

State synchronization is handled by:
* File: [mockApi.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/mockApi.ts)
* Simulates standard network latency (default 500ms delay) to mimic server roundtrips.
* Implements standard CRUD operations for reminders, activity logs, plans, and profiles.
* Synchronizes changes to keeping local data active during the session.

---

## 4. LLM API Endpoints

The system exposes Next.js route handlers to integrate virtual coach interactions:

### Coco Assistant API Route (`/api/coco`)
* File: [route.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/app/api/coco/route.ts)
* Processes messages from the child's chat widget.
* Simulates or calls natural language engines to provide conversational, child-friendly feedback.

### Champion Coach API Route (`/api/coach`)
* File: [route.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/app/api/coach/route.ts)
* Processes parent or student data to generate personalized recommendations, reviews, or predictions.

---

## 5. Business Services

A modular suite of services is configured inside `src/lib/services/`:
* **Planning Service:** [planning.service.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/services/planning.service.ts) — Adapts study schedules and structures weekly goals.
* **Decision Service:** [decision.service.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/services/decision.service.ts) — Resolves priority tasks and schedule conflicts.
* **Insight Service:** [insight.service.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/services/insight.service.ts) — Synthesizes focus graphs, star velocity, and activity trends.
* **Memory Service:** [memory.service.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/services/memory.service.ts) — Persists context and conversational histories.
* **Living Coach Service:** [livingCoach.service.ts](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/services/livingCoach.service.ts) — Orchestrates predictions, briefings, and notifications.
