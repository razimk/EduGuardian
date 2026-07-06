# Parent Companion Project Documentation

Welcome to the **Parent Companion** developer and system documentation index. This folder contains comprehensive details explaining every part of the application, including its architecture, design principles, interfaces, components, and data flows.

## Documentation Index

Please click on the links below to view details of each section:

1. 📂 **[Architecture & Layouts](file:///c:/Users/hp/Edu/Task/parent-companion/readme/architecture.md)**
   * Routing & Access Guards (`RequireRole.tsx`, session management).
   * App Shell and Navigation structures.
   * Theme configuration (Tailwind and vanilla CSS unification).
2. 📂 **[Parent Dashboard & Core Features](file:///c:/Users/hp/Edu/Task/parent-companion/readme/parent_dashboard.md)**
   * Dashboard widgets, timeline rhythm, and activity feeds.
   * Reminder CRUD system.
   * Study assignment engine.
   * Parent AI Copilot/Assistant logic.
3. 📂 **[Child Interface, Games & AI Coach](file:///c:/Users/hp/Edu/Task/parent-companion/readme/child_dashboard.md)**
   * Playful UI & Claymorphism style system.
   * Gamified task management (stars & status cards).
   * Interactive Games: Chess, Sudoku, and Memory Match.
   * Coco the children's virtual assistant.
   * The "Champion Coach" dashboard widgets (Daily briefings, goals, smart missions, plans, reviews).
4. 📂 **[Data, Mock APIs & Services](file:///c:/Users/hp/Edu/Task/parent-companion/readme/data_and_services.md)**
   * Types and database schemas.
   * Mock data stores and simulated API layer (`mockApi.ts`).
   * LLM API handlers (`/api/coco`, `/api/coach`).
   * Agentic Services (`planning.service.ts`, `memory.service.ts`, etc.).

---

## Technical Stack Overview

* **Framework:** Next.js 14 (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS + Vanilla CSS (unified design system tokens defined in `/globals.css`)
* **Icons:** Lucide React
* **State Management:** React Context (session contexts, theme contexts)
* **Auth & Data Simulators:** In-memory client-side storage synced across Parent/Child panels.

## Quick Start & Credentials

To spin up the local development server:

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

### Accessing the Roles:
1. **Parent Interface:**
   * Go to `/login` and select the **Parent** tab.
   * Sign in using any email and password combination (mock auth accepts all values).
2. **Child Interface:**
   * Go to `/login` and select the **Child** tab.
   * Sign in using **Riya** with PIN **1234**.
