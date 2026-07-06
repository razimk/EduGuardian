# Architecture & Layouts

This document explains the core routing, layouts, session management, and styling architecture of the **Parent Companion** web application.

---

## 1. Routing & Access Guards

The application is built using Next.js App Router. It supports two user roles—**Parent** and **Child**—sharing a single application deployment.

### Route Structures
* **Public Route:**
  * `/login` - Interactive login page containing a toggle to switch between Parent login (Email + Password) and Child login (Name + 4-digit PIN).
* **Parent Protected Routes:**
  * `/dashboard` - Summary of daily routines, notifications, overview widgets, and active lists.
  * `/reminders` - CRUD manager for daily tasks (meals, supplements, medical, assessments, studies) sorted by today/upcoming/overdue/completed.
  * `/assign` - Panel to assign customized subjects and topics to the child's calendar.
  * `/medicine` - Health/medication logging and tracking.
  * `/performance` - Child performance forecasting and progress reviews.
  * `/profile` & `/settings` - Profile configuration and toggle switches for parent notifications.
* **Child Protected Routes:**
  * `/child` - Main child landing page. It displays gamified daily tasks, star counts, and sidebar navigation to other panels.

### Access Guards (`RequireRole.tsx`)
Routes are guarded client-side using the `RequireRole` component:
* Location: [RequireRole.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/RequireRole.tsx)
* It reads the current authenticated user's role from the session context.
* If no session exists or if the role does not match the required route role, it redirects the browser to `/login`.

### Session Context (`session.tsx`)
Session data is maintained dynamically in browser `sessionStorage` (clearing upon tab close) to ensure parent and child views remain secure and isolated:
* Context file: [session.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/session.tsx)
* Exports `SessionProvider`, `useSession`, and helpers `loginParent`, `loginChild`, and `logout`.

---

## 2. Navigation Layout Shells

The application implements separate UI layouts (Shells) for parent and child interfaces:

### Parent Shell (`AppShell.tsx`)
* File: [AppShell.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/AppShell.tsx)
* Features a professional sidebar layout for desktop displays and a collapsible header drawer menu for mobile screens.
* Integrates the parent's **AI Copilot** chatbot sidebar widget at the right edge, allowing parents to query status, ask advice, or run app guides.

### Child Shell (`ChildShell.tsx` & `ChildSidebar.tsx`)
* Layout: [ChildShell.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/ChildShell.tsx)
* Sidebar: [ChildSidebar.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/components/child/ChildSidebar.tsx)
* Built with a playful, rounded sidebar tailored for children.
* Features a header bar indicating current star tallies and a quick logout button.

---

## 3. Theme & Styling Systems

The application has a unified design system that bridges Tailwind CSS configurations with bespoke CSS features.

### CSS Variables
* File: [globals.css](file:///c:/Users/hp/Edu/Task/parent-companion/src/app/globals.css)
* Defines custom CSS variables for light and dark modes (primary, secondary, accent, borders, card styles, and claymorphic tokens).
* Incorporates a dedicated child theme section containing classes for claymorphism, pastel gradients, and playful font styling.

### Theme Provider (`theme.tsx`)
* File: [theme.tsx](file:///c:/Users/hp/Edu/Task/parent-companion/src/lib/theme.tsx)
* Controls dark/light mode switches, applying or removing the `.dark` class on the `<html>` document root to sync all Tailwind styles dynamically.
