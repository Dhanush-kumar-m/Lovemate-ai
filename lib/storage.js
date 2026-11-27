const STORAGE_KEY = "lovemate_ai_state_v1";

export const DEFAULT_PROFILE = {
  userName: "Dhana",
  partnerName: "My Love",
  companionName: "LoveMate AI",
  relationshipPreference: "Sweet & Poetic",
  surpriseTitle: "Someone made this little world just for you.",
  surpriseMessage:
    "No matter how busy the day gets, I wanted you to have a quiet little corner filled with warm words, gentle smiles, and reminders of how deeply appreciated you are.",
  specialDates: [
    {
      id: "date-1",
      title: "First Special Day",
      date: "2026-02-14",
      note: "A reminder to celebrate all the little moments that mean the world.",
    },
  ],
};

export const DEFAULT_MEMORIES = [
  {
    id: "mem-1",
    title: "Late Night Talks",
    date: "2026-11-10",
    mood: "romantic",
    note: "Staying up talking about everything and nothing, wishing the night wouldn't end.",
  },
  {
    id: "mem-2",
    title: "A Quiet Smile",
    date: "2026-11-18",
    mood: "calm",
    note: "Sometimes just knowing someone is thinking of you makes the whole day feel lighter.",
  },
];

export const DEFAULT_SETTINGS = {
  theme: "dark",
  mood: "romantic",
  voiceMode: "voice", // "voice" | "text-only"
  voiceGenderPref: "all", // "all" | "female" | "male"
  selectedVoiceURI: "",
  autoSpeakReplies: false,
  animationsEnabled: true,
};

export function createInitialConversation(profile = DEFAULT_PROFILE) {
  const name = profile.userName?.trim() || "love";
  const now = new Date().toISOString();
  return {
    id: `conv-${Date.now()}`,
    title: "Midnight Whispers",
    createdAt: now,
    updatedAt: now,
    messages: [
      {
        id: `msg-${Date.now()}`,
        role: "assistant",
        mood: "romantic",
        text: `Hey ${name} ❤️ Welcome to your little corner of calm and affection. Tell me how your heart feels right now, or tap the mic whenever you want to talk.`,
        createdAt: now,
      },
    ],
  };
}

export function getDefaultState() {
  const initialConv = createInitialConversation(DEFAULT_PROFILE);
  return {
    profile: DEFAULT_PROFILE,
    memories: DEFAULT_MEMORIES,
    settings: DEFAULT_SETTINGS,
    conversations: [initialConv],
    activeConversationId: initialConv.id,
  };
}

export function loadAppState() {
  if (typeof window === "undefined") {
    return getDefaultState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getDefaultState();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    const defaults = getDefaultState();
    const conversations =
      Array.isArray(parsed.conversations) && parsed.conversations.length > 0
        ? parsed.conversations
        : defaults.conversations;
    const activeId =
      conversations.find((c) => c.id === parsed.activeConversationId)?.id ||
      conversations[0].id;

    return {
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
      memories: Array.isArray(parsed.memories) ? parsed.memories : DEFAULT_MEMORIES,
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      conversations,
      activeConversationId: activeId,
    };
  } catch {
    return getDefaultState();
  }
}

export function saveAppState(state) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function clearChatHistoryOnly(state) {
  const freshConv = createInitialConversation(state.profile);
  const next = {
    ...state,
    conversations: [freshConv],
    activeConversationId: freshConv.id,
  };
  saveAppState(next);
  return next;
}

export function deleteAllPersonalData() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return getDefaultState();
}
