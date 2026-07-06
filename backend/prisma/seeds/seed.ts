import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // ─── Passions ────────────────────────────────────────────
  const passions = [
    // games
    { id: "football", name: "Football", emoji: "⚽", category: "games" },
    { id: "cricket", name: "Cricket", emoji: "🏏", category: "games" },
    { id: "basketball", name: "Basketball", emoji: "🏀", category: "games" },
    { id: "volleyball", name: "Volleyball", emoji: "🏐", category: "games" },
    { id: "badminton", name: "Badminton", emoji: "🏸", category: "games" },
    { id: "table_tennis", name: "Table Tennis", emoji: "🏓", category: "games" },
    { id: "chess", name: "Chess", emoji: "♟️", category: "games" },
    // athletics
    { id: "running", name: "Running", emoji: "🏃", category: "athletics" },
    { id: "swimming", name: "Swimming", emoji: "🏊", category: "athletics" },
    { id: "gymnastics", name: "Gymnastics", emoji: "🤸", category: "athletics" },
    { id: "javelin", name: "Javelin Throw", emoji: "🔱", category: "athletics" },
    { id: "discus", name: "Discus Throw", emoji: "⭕", category: "athletics" },
    { id: "shot_put", name: "Shot Put", emoji: "🏋️", category: "athletics" },
    { id: "high_jump", name: "High Jump", emoji: "⬆️", category: "athletics" },
    { id: "long_jump", name: "Long Jump", emoji: "📏", category: "athletics" },
    { id: "pole_vault", name: "Pole Vault", emoji: "🎯", category: "athletics" },
    { id: "hurdles", name: "Hurdles", emoji: "🏃‍♂️", category: "athletics" },
    { id: "marathon", name: "Marathon", emoji: "🎽", category: "athletics" },
    // arts
    { id: "drawing", name: "Drawing", emoji: "🎨", category: "arts" },
    { id: "painting", name: "Painting", emoji: "🖌️", category: "arts" },
    { id: "music", name: "Music", emoji: "🎵", category: "arts" },
    { id: "dance", name: "Dance", emoji: "💃", category: "arts" },
    { id: "photography", name: "Photography", emoji: "📷", category: "arts" },
    { id: "writing", name: "Writing", emoji: "✍️", category: "arts" },
    // stem
    { id: "coding", name: "Coding", emoji: "💻", category: "stem" },
    { id: "robotics", name: "Robotics", emoji: "🤖", category: "stem" },
  ];

  for (const p of passions) {
    await prisma.passion.upsert({
      where: { id: p.id },
      update: p,
      create: p,
    });
  }
  console.log(`Seeded ${passions.length} passions`);

  // ─── Achievements ────────────────────────────────────────
  const achievements = [
    { id: "ach1", title: "First Steps", description: "Complete your first training session", emoji: "🏃", xp: 100 },
    { id: "ach2", title: "Consistency King", description: "Train 7 days in a row", emoji: "🔥", xp: 250 },
    { id: "ach3", title: "Hydration Hero", description: "Meet water goals for 7 days", emoji: "💧", xp: 200 },
    { id: "ach4", title: "Early Bird", description: "Complete 5 morning workouts", emoji: "☀️", xp: 150 },
    { id: "ach5", title: "Strength Builder", description: "Complete 50 pushups total", emoji: "💪", xp: 300 },
    { id: "ach6", title: "Legend in Training", description: "Reach athlete level", emoji: "🏆", xp: 500 },
    { id: "ach7", title: "Perfect Week", description: "Complete all missions for a week", emoji: "🌟", xp: 400 },
    { id: "ach8", title: "Sleep Champion", description: "Get 8+ hours sleep for 10 days", emoji: "😴", xp: 250 },
  ];

  for (const a of achievements) {
    await prisma.achievement.upsert({
      where: { id: a.id },
      update: a,
      create: a,
    });
  }
  console.log(`Seeded ${achievements.length} achievements`);

  // ─── Legend Athletes ────────────────────────────────────
  const legends = [
    {
      id: "ronaldo",
      name: "Cristiano Ronaldo",
      sport: "Football",
      emoji: "\u{1F534}",
      biography: "Cristiano Ronaldo is one of the greatest footballers of all time. Born in Madeira, Portugal, he went from a small island to conquering the football world with hard work and dedication.",
      dailyRoutine: "Wakes up at 6 AM, starts with stretching and swimming. Trains twice a day with precise nutrition timing. Goes to bed by 10 PM.",
      diet: "Eats 6 small meals a day — lean proteins, whole grains, vegetables. Avoids sugar and processed foods. Drinks 3+ liters of water daily.",
      training: "Combines technical drills, strength training, sprint work, and recovery. Never skips a workout and trains even on holidays.",
      sleepAndRecovery: "Sleeps 8 hours every night. Uses ice baths, compression gear, and regular physiotherapy for recovery.",
      challenges: ["Grew up in a small island with limited resources", "Had heart condition as a child", "Faced criticism for his playing style early on", "Dealt with injuries throughout his career"],
      failures: ["Lost the Euro 2004 final with Portugal", "Was sent off in a World Cup match", "Faced many Champions League eliminations", "Critics said he relied only on athleticism"],
      achievements: ["5 Ballon d'Or awards", "Champions League winner (5x)", "European Champion with Portugal", "All-time top scorer in football history", "Multiple league titles in England, Spain, Italy"],
      mindset: ["Hard work beats talent when talent doesn't work hard", "Always look to improve, even when you're the best", "Discipline is doing what needs to be done every single day", "Your body is your temple — treat it with respect"],
      lessons: ["Hard work and discipline matter more than natural talent", "Take care of your body through nutrition and sleep", "Never let failure stop you — keep working harder", "Believe in yourself even when others doubt you"],
    },
    {
      id: "messi",
      name: "Lionel Messi",
      sport: "Football",
      emoji: "\u{1F535}",
      biography: "Lionel Messi's journey from a boy with a growth hormone deficiency in Rosario, Argentina, to the World Cup winner and one of the greatest players ever is a story of perseverance and pure love for the game.",
      dailyRoutine: "Wakes up naturally, has mate tea, does light morning training. Afternoon technical sessions. Family time in evenings.",
      diet: "Follows a nutritionist-designed Mediterranean diet. Lots of fish, vegetables, fruits, and whole grains. Avoids fried foods and sodas.",
      training: "Focuses on ball control, dribbling in tight spaces, and precision shooting. Low body fat percentage through consistent training and diet.",
      sleepAndRecovery: "Prioritizes sleep and rest. Uses cryotherapy and massage therapy regularly. Takes naps when needed.",
      challenges: ["Diagnosed with growth hormone deficiency at age 11", "Family struggled to afford treatment", "Moved to a new country at age 13", "Faced early criticism about his size"],
      failures: ["Lost multiple Copa America finals with Argentina", "Retired from national team in 2016 (then returned)", "Faced Champions League disappointments", "Critics said he couldn't win without Barcelona"],
      achievements: ["8 Ballon d'Or awards (most ever)", "FIFA World Cup winner 2022", "Copa America winner", "4 Champions League titles", "Olympic gold medalist", "All-time top scorer for Barcelona"],
      mindset: ["Talent without humility is wasted", "Football is a team sport — make your teammates better", "Never give up, even when things seem impossible", "Let your game speak for itself"],
      lessons: ["Your challenges don't define your future — hard work does", "Stay humble no matter how successful you become", "Teamwork makes individual success possible", "Perseverance through failure leads to the greatest victories"],
    },
    {
      id: "bolt",
      name: "Usain Bolt",
      sport: "Running (Sprint)",
      emoji: "\u{1F3C3}",
      biography: "Usain Bolt, the fastest man in history, transformed sprinting with his charisma and unmatched speed. From a small town in Jamaica, he became a global icon through natural talent and relentless training.",
      dailyRoutine: "Wakes up at 7 AM, has a light breakfast. Morning track sessions focusing on technique. Afternoon strength work. Early nights with 9+ hours sleep.",
      diet: "High carbohydrate diet for explosive energy. Jamaican dishes like yam, plantain, rice and peas. Chicken and fish for protein. Avoids junk food during training.",
      training: "Focuses on explosive starts, top-speed mechanics, and endurance. Does extensive stretching and mobility work. Believes in perfect technique.",
      sleepAndRecovery: "Sleeps 9-10 hours every night. Takes afternoon naps. Uses massage therapy and ice baths regularly.",
      challenges: ["Grew up in a small rural village in Jamaica", "Had scoliosis (curved spine) as a teenager", "Struggled with focus and discipline early in his career", "Faced immense pressure at every Olympics"],
      failures: ["Was disqualified from the 2011 World Championship 100m final (false start)", "Underperformed in his early Olympics (2004)", "Lost races to Asafa Powell and Tyson Gay early in career", "Struggled with injuries in later years"],
      achievements: ["8 Olympic gold medals", "11 World Championship golds", "World Records in 100m (9.58s) and 200m (19.19s)", "First man to win Olympic 100m and 200m double three times", "Only sprinter to win both sprints at three consecutive Olympics"],
      mindset: ["I am not worried about the competition — I'm focused on being my best", "Hard work and consistency creates champions", "Have fun while you work — joy fuels performance", "Records are meant to be broken"],
      lessons: ["Natural talent is just the beginning — hard work makes champions", "Have confidence in your abilities but stay grounded", "Enjoy what you do — passion leads to excellence", "Overcome your physical limitations through determination"],
    },
    {
      id: "phelps",
      name: "Michael Phelps",
      sport: "Swimming",
      emoji: "\u{1F3CA}",
      biography: "Michael Phelps is the most decorated Olympian of all time with 28 medals. Diagnosed with ADHD as a child, he found focus and purpose in the pool, proving that your challenges can become your greatest strengths.",
      dailyRoutine: "Wakes at 6 AM for morning swim practice (2 hours). Breakfast, rest, then afternoon practice (2 hours). Strength training in the evening. Early bedtime.",
      diet: "Ate 8,000-10,000 calories daily during peak training. High protein, complex carbs, and healthy fats. Fueled by pasta, sandwiches, energy drinks, and protein shakes.",
      training: "Swims 80,000+ meters per week (50 miles!). Trains 5 hours a day, 6 days a week. Focuses on perfect technique, turns, and underwater work.",
      sleepAndRecovery: "Sleeps 8-9 hours nightly with afternoon naps. Uses ice baths, massage, and compression. Practices yoga for flexibility and mental focus.",
      challenges: ["Diagnosed with ADHD at age 9", "Was bullied in school for his large ears and long arms", "Struggled with focus and sitting still in class", "Dealt with depression and mental health challenges"],
      failures: ["Didn't medal in his first Olympics (2000 Sydney)", "Lost races to Ian Crocker and Milorad Cavic", "Struggled with motivation after 2008", "Faced DUI arrest and personal struggles"],
      achievements: ["28 Olympic medals (23 gold) — most ever", "8 gold medals at a single Olympics (2008 Beijing)", "39 world records (29 individual)", "Olympian at 5 different Games", "FINA Swimmer of the Year multiple times"],
      mindset: ["There will be obstacles. There will be doubters. There will be mistakes. But with hard work, there are no limits.", "Dream big, work hard, stay focused", "Your biggest competitor is yourself", "It's okay to struggle — it's not okay to give up"],
      lessons: ["Your challenges (ADHD, bullying) don't limit your potential", "Consistent daily effort creates extraordinary results", "Mental health matters — reach out when you struggle", "Dreams require sacrifice and relentless work"],
    },
    {
      id: "sindhu",
      name: "PV Sindhu",
      sport: "Badminton",
      emoji: "\u{1F3F8}",
      biography: "PV Sindhu is India's most successful badminton player. From Hyderabad, she rose to become a world champion and Olympic medalist through her aggressive playing style and never-give-up attitude.",
      dailyRoutine: "6 AM wake-up, morning fitness training. On-court practice sessions (3-4 hours). Afternoon rest and recovery. Evening practice or gym work.",
      diet: "High protein South Indian diet — idli, dosa, eggs, chicken. Hydrates with coconut water and electrolytes. Avoids oily and spicy foods before tournaments.",
      training: "Focuses on net play, smashes, and court coverage. Does extensive footwork drills. Strength training for explosive movements. Yoga for flexibility.",
      sleepAndRecovery: "Ensures 8-9 hours of sleep. Uses physiotherapy and massage. Takes rest days seriously for muscle recovery.",
      challenges: ["Had to travel long distances for training as a child", "Faced financial constraints early in her career", "Dealt with injuries during crucial tournaments", "Handled immense expectations from a billion people"],
      failures: ["Lost Olympic gold by a narrow margin (2016, 2020)", "Lost World Championship finals twice before winning", "Faced early tournament exits during form slumps", "Struggled with consistency after becoming world champion"],
      achievements: ["Olympic silver medalist (2016)", "Olympic bronze medalist (2020)", "World Champion (2019)", "Multiple World Championship medals", "Rajiv Gandhi Khel Ratna award"],
      mindset: ["Success is not final, failure is not fatal", "Every loss teaches you something valuable", "Stay calm under pressure — focus on one point at a time", "Hard work and patience always pay off"],
      lessons: ["Dream big even when resources are limited", "Losses are lessons that make you stronger", "Consistency matters more than occasional brilliance", "Representing your country is the greatest honor"],
    },
    {
      id: "kohli",
      name: "Virat Kohli",
      sport: "Cricket",
      emoji: "\u{1F3CF}",
      biography: "Virat Kohli's journey from a Delhi boy who lost his father at a young age to one of cricket's greatest batters is a story of passion, fitness revolution, and relentless pursuit of excellence.",
      dailyRoutine: "Wakes at 6:30 AM, starts with fitness training and cardio. Batting practice in the morning. Team sessions in afternoon. Recovery work in evening. Sleeps by 10 PM.",
      diet: "Strict vegetarian diet — high protein plant-based meals. Avoids gluten and dairy. Eats clean with precise meal timing. Hydrates constantly.",
      training: "Revolutionized Indian cricket fitness standards. Focuses on strength, agility, and endurance training. Hours of batting practice against all types of bowling.",
      sleepAndRecovery: "8 hours sleep without fail. Uses cryotherapy and compression. Practices meditation for mental clarity. Takes recovery days seriously.",
      challenges: ["Lost his father at age 18 during a crucial match", "Faced intense pressure as a young player in Mumbai", "Dealt with form slumps and criticism", "Managed the weight of captaincy expectations"],
      failures: ["Was dropped from the team early in his career", "Failed in crucial knockout matches", "Faced multiple dismissals in similar ways (the 'fourth stump' problem)", "Struggled in England tours initially"],
      achievements: ["Highest run-scorer in international cricket for a decade", "Multiple ICC Player of the Year awards", "Led India to historic Test series win in Australia", "World Cup winner (2011)", "Fastest to 8,000, 9,000, 10,000, 11,000 ODI runs"],
      mindset: ["Fitness is not just about how you look — it's about how you perform", "Self-belief and hard work will always defeat talent alone", "Pressure is a privilege", "Never be satisfied — always raise the bar"],
      lessons: ["Grief and loss can fuel greatness if channeled right", "Fitness and discipline are foundations of success", "Self-belief can overcome any obstacle", "Never settle — keep raising your standards"],
    },
    {
      id: "chopra",
      name: "Neeraj Chopra",
      sport: "Athletics (Javelin)",
      emoji: "\u{1F3C6}",
      biography: "Neeraj Chopra put India on the Olympic athletics map with his historic gold medal in Tokyo 2020. From a village in Haryana with limited facilities, he used determination to become a world champion.",
      dailyRoutine: "Wakes at 6 AM, light stretching and mobility. Technical javelin sessions in morning. Strength and conditioning in afternoon. Recovery and physio in evening.",
      diet: "High protein North Indian diet — paneer, eggs, chicken, lentils. Focuses on muscle recovery nutrition. Plenty of fruits and vegetables. Avoids junk food.",
      training: "Focuses on technique refinement — run-up, crossovers, release angle. Strength training for explosive power. Core work for rotational strength. Flexibility exercises.",
      sleepAndRecovery: "8-9 hours of sleep daily. Regular physiotherapy sessions. Ice baths after heavy training. Believes in active recovery.",
      challenges: ["Grew up in a village with no proper training facilities", "Had to travel long distances for coaching", "Dealt with elbow injury that required surgery", "Managed pressure of being India's Olympic medal hope"],
      failures: ["Missed the 2018 Commonwealth Games due to injury", "Faced technical inconsistencies early in career", "Struggled with elbow injury that sidelined him for months", "Had disappointing performances in some Diamond League meets"],
      achievements: ["Olympic gold medalist (Tokyo 2020)", "World Champion (2023)", "Asian Games gold medalist", "Diamond League champion", "India's first Olympic gold in athletics"],
      mindset: ["I never think about the pressure. I focus on my technique and my performance.", "When you love what you do, hard work doesn't feel like work", "Injuries are setbacks, not the end of your journey", "Representing your country is the biggest motivation"],
      lessons: ["World-class success can come from humble beginnings", "Injuries are temporary — perseverance is permanent", "Focus on your own journey, not the competition", "Technique and dedication matter more than facilities"],
    },
  ];

  for (const l of legends) {
    await prisma.legendAthlete.upsert({
      where: { id: l.id },
      update: l,
      create: l,
    });
  }
  console.log(`Seeded ${legends.length} legend athletes`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
