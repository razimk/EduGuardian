const sportFocus: Record<string, string[]> = {
  football: ["Ball control", "Acceleration", "Passing accuracy", "Dribbling", "Shooting technique"],
  running: ["Explosive starts", "Running form", "Breathing rhythm", "Stride length", "Cadence"],
  cricket: ["Batting stance", "Bowling action", "Footwork", "Concentration", "Shot selection"],
  basketball: ["Dribbling", "Shooting form", "Defensive stance", "Passing", "Court awareness"],
  badminton: ["Footwork", "Net play", "Smash technique", "Court coverage", "Wrist work"],
  swimming: ["Breathing technique", "Stroke efficiency", "Flip turns", "Dive starts", "Body position"],
  athletics: ["Running technique", "Explosive power", "Flexibility", "Pacing strategy", "Form"],
  volleyball: ["Serving", "Setting", "Spiking technique", "Blocking", "Court positioning"],
  martial_arts: ["Stance", "Striking", "Footwork", "Balance", "Breathing"],
  cycling: ["Pedaling technique", "Cornering", "Gear management", "Aerodynamics", "Endurance"],
  gymnastics: ["Body tension", "Flexibility", "Balance", "Landing technique", "Core strength"],
};

const defaultFocus = ["Technique", "Form", "Consistency", "Strength", "Flexibility"];

function getFocus(sport: string): string {
  const focuses = sportFocus[sport] ?? defaultFocus;
  return focuses[Math.floor(Math.random() * focuses.length)];
}

export function generateCoachResponse(sport: string, message: string): string {
  const lower = message.toLowerCase();
  const focus = getFocus(sport);

  if (lower.includes("today") || lower.includes("focus")) {
    return `Today's focus is ${focus}. Let's work on improving this area with targeted drills. Remember, small improvements every day lead to big results!`;
  }
  if (lower.includes("technique") || lower.includes("form")) {
    return `Great question about technique! The key is to start slow and focus on proper form before adding speed. For ${sport}, the most important thing is to keep your body relaxed and focused. Practice the movement slowly 10 times, then gradually increase speed.`;
  }
  if (lower.includes("motivate") || lower.includes("tired") || lower.includes("hard")) {
    return `I know it's tough, champion! Remember why you started. Every champion has days when they don't feel like training — but champions are the ones who show up anyway. You've got this! Take a deep breath, drink some water, and let's do this together! 💪`;
  }
  if (lower.includes("eat") || lower.includes("diet") || lower.includes("nutrition") || lower.includes("food")) {
    return `Nutrition is just as important as training! For ${sport}, focus on: lean proteins for muscle repair, complex carbs for energy, and lots of fruits and vegetables for recovery. And don't forget to stay hydrated!`;
  }
  if (lower.includes("sleep") || lower.includes("rest") || lower.includes("recovery")) {
    return `Recovery is when your body gets stronger! Aim for 8-10 hours of quality sleep. During sleep, your body repairs muscles and consolidates learning. Never skip rest days — they're part of the training!`;
  }
  if (lower.includes("injury") || lower.includes("pain") || lower.includes("hurt")) {
    return `Safety first! If you're feeling pain, please stop immediately and tell your parents or guardian. Never train through sharp pain. Rest, ice, and gentle stretching are important. Always warm up properly before training to prevent injuries.`;
  }
  if (lower.includes("confidence") || lower.includes("nervous") || lower.includes("pressure")) {
    return `Feeling nervous means you care, and that's a good thing! Take 5 deep breaths. Visualize yourself succeeding. Remember all the hard work you've put in. You've prepared for this moment — trust your training!`;
  }
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
    return `Hey there, champion! 🔥 Ready to work on your ${sport} skills today? I'm here to help you become the best athlete you can be! What shall we focus on?`;
  }
  return `Great thinking! For ${sport}, consistency is key. Let's focus on ${focus} today. Remember: "Hard work beats talent when talent doesn't work hard." Keep pushing, champion! 🏆`;
}
