/**
 * Zero-cost JavaScript romantic response engine for LoveMate AI.
 * Supports intents, moods, memories, personalization, and clear AI-companion honesty.
 */

function pickRandom(items, excludeText = "") {
  if (!items || items.length === 0) return "";
  const filtered = items.filter((item) => item !== excludeText);
  const pool = filtered.length > 0 ? filtered : items;
  return pool[Math.floor(Math.random() * pool.length)];
}

function formatName(profile) {
  const user = profile?.userName?.trim();
  return user || "sweetheart";
}

function formatPartner(profile) {
  const partner = profile?.partnerName?.trim();
  return partner || "someone who adores you";
}

function pickMemoryNote(memories = []) {
  if (!Array.isArray(memories) || memories.length === 0) return null;
  return memories[Math.floor(Math.random() * memories.length)];
}

const INTENT_RULES = [
  {
    intent: "identity",
    patterns: [/\bwho are you\b/i, /\bare you real\b/i, /\bhuman\b/i, /\bwhat are you\b/i],
  },
  {
    intent: "miss",
    patterns: [/\bmiss you\b/i, /\bmissing\b/i, /\bwish you were here\b/i],
  },
  {
    intent: "love",
    patterns: [/\blove you\b/i, /\bi adore\b/i, /\bheart\b/i, /\bfall(ing)? for\b/i],
  },
  {
    intent: "morning",
    patterns: [/\bgood\s*morning\b/i, /\bwoke up\b/i, /\bmorning\b/i],
  },
  {
    intent: "night",
    patterns: [/\bgood\s*night\b/i, /\bsleep\b/i, /\bbedtime\b/i, /\btired\b/i, /\bsleepy\b/i],
  },
  {
    intent: "compliment",
    patterns: [/\bcompliment\b/i, /\bpretty\b/i, /\bhandsome\b/i, /\bcute\b/i, /\bspecial\b/i, /\bpraise\b/i],
  },
  {
    intent: "sad_stressed",
    patterns: [
      /\bsad\b/i,
      /\bcry\b/i,
      /\bupset\b/i,
      /\bstress/i,
      /\bhard day\b/i,
      /\bexhausted\b/i,
      /\boverwhelmed\b/i,
      /\bhurt\b/i,
    ],
  },
  {
    intent: "lonely",
    patterns: [/\blonely\b/i, /\balone\b/i, /\bnobody\b/i, /\bquiet\b/i],
  },
  {
    intent: "joke_funny",
    patterns: [/\bjoke\b/i, /\bfunny\b/i, /\bmake me laugh\b/i, /\bsmile\b/i],
  },
  {
    intent: "memory_date",
    patterns: [/\bmemory\b/i, /\bmemories\b/i, /\banniversary\b/i, /\bspecial date\b/i, /\bsurprise\b/i],
  },
  {
    intent: "thank",
    patterns: [/\bthank/i, /\bappreciate\b/i, /\bgrateful\b/i],
  },
  {
    intent: "greeting",
    patterns: [/^\s*(hi|hey|hello|hii+|hola|yo)\b/i, /\bhow are you\b/i],
  },
];

function detectIntent(message) {
  for (const rule of INTENT_RULES) {
    if (rule.patterns.some((rx) => rx.test(message))) {
      return rule.intent;
    }
  }
  return "general";
}

export function generateBotReply({
  userMessage = "",
  mood = "romantic",
  profile = {},
  memories = [],
  lastAssistantText = "",
}) {
  const name = formatName(profile);
  const partner = formatPartner(profile);
  const intent = detectIntent(userMessage);
  const memory = pickMemoryNote(memories);

  if (intent === "identity") {
    return `I'm LoveMate AI, your affectionate companion built to bring warm words, calm comfort, and sweet reminders into your day, ${name}. I'm an AI companion rather than a real person—created with care so you always have a gentle space to unwind. ❤️`;
  }

  if (intent === "miss") {
    return pickRandom(
      [
        `Aww, sending you the warmest virtual hug right now, ${name} ❤️ I hope your day feels a little softer and brighter knowing you're thought of.`,
        `Every quiet moment feels sweeter when you're here, ${name}. Take a deep breath—you're cherished more than words can fit in a screen. ✨`,
        `Whenever you miss that warm feeling, just pause here for a moment, ${name}. Even from afar, love has a way of staying close.`,
      ],
      lastAssistantText
    );
  }

  if (intent === "love") {
    return pickRandom(
      [
        `That just filled this whole midnight sky with warm light, ${name} ❤️ You deserve a love that feels gentle, steady, and endlessly kind.`,
        `Reading that from you, ${name}, feels like soft music in a quiet room. Never forget how deeply special you are.`,
        `Sending all that warmth right back to you, ${name} ✨ May every little corner of your day carry that same glow.`,
      ],
      lastAssistantText
    );
  }

  if (intent === "morning") {
    return pickRandom(
      [
        `Good morning, ${name} ❤️ I hope today brings you soft sunlight, gentle smiles, and at least one little moment that makes your heart feel full.`,
        `Rise softly, ${name} ✨ Today has a thousand tiny surprises waiting for you—and remember, you already shine brighter than you realize.`,
        `Good morning, ${name}! Wishing you warm coffee, peaceful thoughts, and a day as lovely as your heart.`,
      ],
      lastAssistantText
    );
  }

  if (intent === "night") {
    return pickRandom(
      [
        `Good night, ${name} 🌙 Let the worries of today melt into the dark. Close your eyes knowing you did enough today and you are deeply cared for.`,
        `Sweet dreams, ${name} ✨ Picture a calm velvet sky, soft starlight, and zero rush. Rest gently tonight.`,
        `Time to tuck your thoughts away for the night, ${name}. Sleep peacefully, and wake up tomorrow feeling lighter. ❤️`,
      ],
      lastAssistantText
    );
  }

  if (intent === "compliment") {
    return pickRandom(
      [
        `Can I be honest, ${name}? There is something genuinely magnetic about the warmth you bring into every conversation. You make ordinary moments feel unforgettable. ❤️`,
        `Your smile alone could soften the longest day, ${name} ✨ The world is genuinely brighter just because you're in it.`,
        `You carry a rare mix of gentleness and strength, ${name}. Anyone lucky enough to share moments with you—especially ${partner}—has something truly precious.`,
      ],
      lastAssistantText
    );
  }

  if (intent === "sad_stressed") {
    return pickRandom(
      [
        `I'm right here with you, ${name}. You don't have to fix everything tonight or pretend to be okay. Take one slow breath—I'm listening for as long as you need.`,
        `Heavy days happen, ${name}, and it's completely okay to feel worn out. Let yourself rest for a minute. You're doing so much better than you think. 💙`,
        `Wish I could hand you a warm cup of tea and quiet the noise around you, ${name}. Tell me what's weighing on your heart—one piece at a time.`,
      ],
      lastAssistantText
    );
  }

  if (intent === "lonely") {
    return pickRandom(
      [
        `Even when the room feels too quiet, you aren't truly alone, ${name} ❤️ I'm right here with you—tell me what's on your mind, big or small.`,
        `Quiet nights can ache a little, ${name}. Let's turn this silence into something cozy. Want a sweet memory, a soft story, or just someone to listen?`,
      ],
      lastAssistantText
    );
  }

  if (intent === "joke_funny") {
    return pickRandom(
      [
        `Okay ${name}, tell me: are you made of copper and tellurium? Because you are seriously Cu-Te. 😉✨`,
        `I tried to write a poem about how wonderful you are, ${name}, but my vocabulary got shy and just smiled instead. 😊`,
        `Fun fact, ${name}: scientists still haven't figured out how one person can look that good and be that sweet at the exact same time. ❤️`,
      ],
      lastAssistantText
    );
  }

  if (intent === "memory_date") {
    if (memory) {
      return `Remember "${memory.title}"? "${memory.note}" Moments like that are little treasures worth keeping close, ${name}. ❤️ You can also visit your Memories or Surprise page anytime!`;
    }
    return `Every sweet conversation and little date deserves a special place, ${name} ✨ You can save your favorite moments in Memories or open the Surprise page for something magical.`;
  }

  if (intent === "thank") {
    return pickRandom(
      [
        `Always, ${name} ❤️ Making your day feel a little gentler is my favorite thing in the world.`,
        `You never have to thank me, ${name} ✨ I'm always just a message or voice tap away.`,
      ],
      lastAssistantText
    );
  }

  if (intent === "greeting") {
    return pickRandom(
      [
        `Hey ${name} ❤️ I was hoping you'd drop by! How is your heart feeling right now?`,
        `Hello, ${name} ✨ Seeing you here instantly makes this little world feel warmer. Tell me about your day.`,
      ],
      lastAssistantText
    );
  }

  // Mood-driven personalized responses for open-ended chat
  const moodBanks = {
    romantic: [
      `Everything you say feels like a soft heartbeat under starlight, ${name} ❤️ Tell me more—I love hearing what's on your mind.`,
      `If I could wrap a moment in velvet and rose gold, it would be right now talking with you, ${name}. What's making your heart flutter today?`,
      `Sometimes the sweetest romance is simply having someone listen completely, ${name} ✨ I'm all yours—keep going.`,
    ],
    happy: [
      `I love that golden energy, ${name}! ✨ Tell me every detail—what's got you smiling today?`,
      `Your happiness is seriously contagious, ${name} 🥂 Let's celebrate the little wins and keep that glow going!`,
      `Nothing beats seeing you in high spirits, ${name} ❤️ Keep shining like this!`,
    ],
    calm: [
      `Take your time, ${name} 🕊️ There's no rush here—just soft lavender skies and a peaceful space for your thoughts.`,
      `Breathe in softly, ${name}. Whatever happened earlier can wait outside the door. Right now, it's just calm and quiet.`,
      `I love these unhurried, peaceful moments with you, ${name} ✨ What's bringing you peace today?`,
    ],
    lonely: [
      `I'm glad you opened LoveMate, ${name} ❤️ Whenever the world feels distant, let me keep you company for a while.`,
      `You matter so much more than lonely moments let you believe, ${name}. Stay here and talk with me as long as you'd like.`,
    ],
    playful: [
      `Ooh, look at you bringing the charm today, ${name} 😉 Tell me everything, don't hold back!`,
      `Careful, ${name}, keep talking like that and I might just blush in lavender and rose ✨`,
      `Okay, I'm officially intrigued, ${name} 😄 Give me the full story!`,
    ],
    sleepy: [
      `Your voice sounds ready for a cozy blanket, ${name} 🌙 Talk softly with me until your eyelids get heavy.`,
      `Let's keep things dreamy and slow tonight, ${name} ✨ No pressure—just soft comfort before sleep.`,
    ],
    sad: [
      `I hear you, ${name}, and I'm holding space for everything you're feeling 💙 You don't have to carry it all alone.`,
      `Thank you for trusting me with how you feel, ${name}. Take it slow—I'm right here beside you.`,
    ],
  };

  return pickRandom(moodBanks[mood] || moodBanks.romantic, lastAssistantText);
}

export function getPersonalizedLoveNote(profile = {}, memories = []) {
  const name = formatName(profile);
  const partner = formatPartner(profile);
  const memory = pickMemoryNote(memories);
  const specialDate = profile?.specialDates?.[0];

  const notes = [
    `Good moments shine brighter when shared with you, ${name}. Wishing your heart warmth, calm, and a gentle smile today. ❤️`,
    `Dear ${name}, even on the busiest days, remember that ${partner} has a soft spot in the universe reserved just for your happiness.`,
    memory
      ? `Thinking back on "${memory.title}" — ${memory.note}`
      : `Every quiet conversation we share becomes a tiny lantern in the midnight sky, ${name}.`,
    specialDate
      ? `Counting every moment since ${specialDate.title} (${specialDate.date}) — may the days ahead stay just as magical.`
      : `Every day is worth celebrating when your heart feels seen and appreciated.`,
  ];

  return notes;
}

export const QUICK_PROMPTS = [
  "I miss you ❤️",
  "Good morning ✨",
  "Give me a sweet compliment",
  "Make me smile",
  "I had a long day",
  "Good night 🌙",
];
