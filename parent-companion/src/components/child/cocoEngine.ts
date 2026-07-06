import {
  fetchChildren,
  fetchReminders,
  fetchWeeklyPlan,
  fetchPassions,
} from '@/lib/mockApi';
import { isOverdue } from '@/lib/utils';

interface CocoResponse {
  text: string;
  audioText?: string;
  action?: 'navigate' | 'none';
  href?: string;
}

function stripEmojis(text: string): string {
  return text
    .replace(/[\u{1F000}-\u{1FFFF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function cocoRespond(
  query: string,
  messageHistory?: { role: 'user' | 'coco'; text: string }[]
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

    const childName = children[0]?.name || 'there';
    const today = new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const pendingTasks = reminders.filter(r => r.status === 'pending');
    const completedTasks = reminders.filter(r => r.status === 'completed');
    const overdueTasks = pendingTasks.filter(r => isOverdue(r));

    let contextParts = `Today is ${today}.\nChild: ${childName}\n\n`;

    contextParts += `--- Tasks ---\n`;
    contextParts += `Pending: ${pendingTasks.length}\n`;
    contextParts += `Overdue: ${overdueTasks.length}\n`;
    contextParts += `Completed today: ${completedTasks.length}\n`;
    if (pendingTasks.length > 0) {
      contextParts += `Pending items:\n`;
      pendingTasks.forEach(r => {
        const time = new Date(r.dueAt).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        });
        contextParts += `- ${r.title} at ${time}${r.subject ? ` (${r.subject})` : ''}\n`;
      });
    }

    contextParts += `\n--- Weekly Plan (${weeklyPlan.weekLabel}) ---\n`;
    if (weeklyPlan.days.length > 0) {
      weeklyPlan.days.forEach(d => {
        const items = d.items
          .map(i => `${i.subject}${i.topic ? ` - ${i.topic}` : ''}`)
          .join(', ');
        contextParts += `${d.day}: ${items || 'Free day'}\n`;
      });
    }

    contextParts += `\n--- Health ---\n`;
    const healthTypes = [
      'meal',
      'supplement',
      'water',
      'exercise',
      'sleep',
    ] as const;
    const healthReminders = reminders.filter(r =>
      healthTypes.includes(r.type as any)
    );
    const pendingHealth = healthReminders.filter(r => r.status === 'pending');
    const completedHealth = healthReminders.filter(
      r => r.status === 'completed'
    );
    contextParts += `Pending health tasks: ${pendingHealth.length}\n`;
    contextParts += `Completed health tasks: ${completedHealth.length}\n`;

    contextParts += `\n--- Passions ---\n`;
    if (passions.length > 0) {
      contextParts += `Exploring: ${passions.map(p => p.name).join(', ')}\n`;
    } else {
      contextParts += `None yet\n`;
    }

    const systemPrompt = `You are Coco 🥥, the friendly voice assistant for the Parent Companion app. You help children with their daily tasks, study plan, health activities, and passions. You are enthusiastic, encouraging, and speak in a warm, playful tone suitable for kids. Keep responses brief (2-4 sentences) and child-friendly. Use emojis occasionally but not excessively. Never use markdown formatting. Speak naturally like a friend.

${contextParts}

Respond naturally to the child's question. Be helpful, encouraging, and fun! If the child asks about something outside your knowledge, gently redirect them to what you can help with.`;

    const messages: {
      role: 'system' | 'user' | 'assistant';
      content: string;
    }[] = [{ role: 'system', content: systemPrompt }];

    if (messageHistory && messageHistory.length > 0) {
      const recentHistory = messageHistory.slice(-6);
      for (const msg of recentHistory) {
        messages.push({
          role: msg.role === 'coco' ? 'assistant' : 'user',
          content: msg.text,
        });
      }
    }

    messages.push({ role: 'user', content: query });

    const res = await fetch('/api/coco', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    const data = await res.json();
    const reply =
      data.text || 'Oops! My brain is having a moment. Try again? 🤔';

    return {
      text: reply,
      audioText: stripEmojis(reply),
    };
  } catch (err) {
    console.error('Coco LLM error:', err);
    return {
      text: "Hi! I'm Coco 🥥 — your friendly voice assistant! I can help you with:\n\n📚 Your study tasks and weekly plan\n❤️ Your health reminders (meals, medicine, water, exercise, sleep)\n🏃 Your athletics and fitness goals\n🎨 Your passions and learning progress\n\nJust ask me anything! Try: 'What are my tasks today?' or 'Show my weekly plan'",
      audioText:
        "Hi! I'm Coco, your friendly voice assistant! I can help you with study tasks, health reminders, athletics, and passions. Just ask me anything!",
    };
  }

  // Overdue tasks
  if (matchKeyword(lower, OVERDUE_KEYWORDS)) {
    const reminders = await fetchReminders();
    return formatRemindersList(reminders, 'overdue');
  }

  // Pending tasks / tasks in general
  if (matchKeyword(lower, TASK_KEYWORDS)) {
    const reminders = await fetchReminders();
    if (
      lower.includes('complete') ||
      lower.includes('done') ||
      lower.includes('finished')
    ) {
      return formatRemindersList(reminders, 'all');
    }
    return formatRemindersList(reminders, 'pending');
  }

  // Weekly plan
  if (matchKeyword(lower, WEEKLY_PLAN_KEYWORDS)) {
    const plan = await fetchWeeklyPlan();
    // Check if a specific day is mentioned
    const day = DAY_KEYWORDS.find(d => lower.includes(d));
    return formatWeeklyPlan(plan, day);
  }

  // Specific day query (e.g. "what do I have on monday")
  if (DAY_KEYWORDS.some(d => lower.includes(d))) {
    const plan = await fetchWeeklyPlan();
    const day = DAY_KEYWORDS.find(d => lower.includes(d));
    return formatWeeklyPlan(plan, day);
  }

  // Health queries
  if (matchKeyword(lower, HEALTH_KEYWORDS)) {
    const reminders = await fetchReminders();
    return formatHealthSummary(reminders);
  }

  // Passions queries
  if (matchKeyword(lower, PASSION_KEYWORDS)) {
    const passions = await fetchPassions();
    // Check if a specific passion is mentioned
    const specificPassion = PASSION_NAMES.find(p => lower.includes(p));
    if (specificPassion) {
      const data = await fetchPassionData(specificPassion.replace(' ', '_'));
      if (data) {
        const quote = data.quote || "Keep going, you're doing great!";
        return {
          text: `You're learning ${data.passion.name} ${data.passion.emoji}!\nLevel: ${data.progress.level}\nProgress: ${data.progress.progress}%\nDays practiced: ${data.progress.daysPracticed}\nCurrent streak: ${data.progress.currentStreak} days\n\nDaily quote: "${quote}"`,
          audioText: `You're learning ${data.passion.name}. You're at ${data.progress.level} level with ${data.progress.progress} percent progress. You've practiced ${data.progress.daysPracticed} days with a ${data.progress.currentStreak} day streak. Keep going!`,
        };
      }
    }
    return formatPassionSummary(passions);
  }

  // Catch-all / unknown
  return {
    text: `I'm not sure I understand "${query}". 🤔\n\nTry asking me:\n• "What are my tasks today?"\n• "What's my weekly plan?"\n• "How's my health looking?"\n• "Tell me about my passions"\n• "Who are you?"`,
    audioText: `I'm not sure I understand. Try asking about your tasks, weekly plan, health, or passions!`,
  };
}
