import { fetchChildren, fetchReminders, fetchWeeklyPlan, fetchPassions } from "@/lib/mockApi";
import { isOverdue } from "@/lib/utils";

interface CocoResponse {
  text: string;
  audioText?: string;
  action?: "navigate" | "none";
  href?: string;
}

function stripEmojis(text: string): string {
  return text.replace(/[\u{1F000}-\u{1FFFF}]/gu, "").replace(/\s+/g, " ").trim();
}

export async function cocoRespond(
  query: string,
  messageHistory?: { role: "user" | "coco"; text: string }[]
): Promise<CocoResponse> {
  const lower = query.trim().toLowerCase();
  if (!lower) {
    return { text: "Say something! I'm listening 👂" };
  }

  try {
    const [children, reminders, weeklyPlan, passions] = await Promise.all([
      fetchChildren(),
      fetchReminders(),
      fetchWeeklyPlan(),
      fetchPassions(),
    ]);

    const childName = children[0]?.name || "there";
    const today = new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const pendingTasks = reminders.filter((r) => r.status === "pending");
    const completedTasks = reminders.filter((r) => r.status === "completed");
    const overdueTasks = pendingTasks.filter((r) => isOverdue(r));

    let contextParts = `Today is ${today}.\nChild: ${childName}\n\n`;

    contextParts += `--- Tasks ---\n`;
    contextParts += `Pending: ${pendingTasks.length}\n`;
    contextParts += `Overdue: ${overdueTasks.length}\n`;
    contextParts += `Completed today: ${completedTasks.length}\n`;
    if (pendingTasks.length > 0) {
      contextParts += `Pending items:\n`;
      pendingTasks.forEach((r) => {
        const time = new Date(r.dueAt).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        });
        contextParts += `- ${r.title} at ${time}${r.subject ? ` (${r.subject})` : ""}\n`;
      });
    }

    contextParts += `\n--- Weekly Plan (${weeklyPlan.weekLabel}) ---\n`;
    if (weeklyPlan.days.length > 0) {
      weeklyPlan.days.forEach((d) => {
        const items = d.items.map((i) => `${i.subject}${i.topic ? ` - ${i.topic}` : ""}`).join(", ");
        contextParts += `${d.day}: ${items || "Free day"}\n`;
      });
    }

    contextParts += `\n--- Health ---\n`;
    const healthTypes = ["meal", "supplement", "water", "exercise", "sleep"] as const;
    const healthReminders = reminders.filter((r) => healthTypes.includes(r.type as any));
    const pendingHealth = healthReminders.filter((r) => r.status === "pending");
    const completedHealth = healthReminders.filter((r) => r.status === "completed");
    contextParts += `Pending health tasks: ${pendingHealth.length}\n`;
    contextParts += `Completed health tasks: ${completedHealth.length}\n`;

    contextParts += `\n--- Passions ---\n`;
    if (passions.length > 0) {
      contextParts += `Exploring: ${passions.map((p) => p.name).join(", ")}\n`;
    } else {
      contextParts += `None yet\n`;
    }

    const systemPrompt = `You are Coco 🥥, the friendly voice assistant for the Parent Companion app. You help children with their daily tasks, study plan, health activities, and passions. You are enthusiastic, encouraging, and speak in a warm, playful tone suitable for kids. Keep responses brief (2-4 sentences) and child-friendly. Use emojis occasionally but not excessively. Never use markdown formatting. Speak naturally like a friend.

${contextParts}

Respond naturally to the child's question. Be helpful, encouraging, and fun! If the child asks about something outside your knowledge, gently redirect them to what you can help with.`;

    const messages: { role: "system" | "user" | "assistant"; content: string }[] = [
      { role: "system", content: systemPrompt },
    ];

    if (messageHistory && messageHistory.length > 0) {
      const recentHistory = messageHistory.slice(-6);
      for (const msg of recentHistory) {
        messages.push({
          role: msg.role === "coco" ? "assistant" : "user",
          content: msg.text,
        });
      }
    }

    messages.push({ role: "user", content: query });

    const res = await fetch("/api/coco", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    const data = await res.json();
    const reply = data.text || "Oops! My brain is having a moment. Try again? 🤔";

    return {
      text: reply,
      audioText: stripEmojis(reply),
    };
  } catch (err) {
    console.error("Coco LLM error:", err);
    return {
      text: "Oops! My brain is having a moment. Can you try asking again? 🤔",
      audioText: "Oops! My brain is having a moment. Can you try asking again?",
    };
  }
}
