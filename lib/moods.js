/**
 * Central configuration for LoveMate AI moods and Love Aura palette.
 * Avoids relying solely on color by pairing every mood with an icon name, label, and tone description.
 */
export const MOODS = [
  {
    id: "romantic",
    label: "Romantic",
    icon: "Heart",
    auraName: "Rose",
    primary: "#F36B91",
    secondary: "#B8A1FF",
    glow: "rgba(243, 107, 145, 0.45)",
    cardGradient: "from-[#F36B91]/25 via-[#7B315D]/20 to-[#B8A1FF]/20",
    tone: "Affectionate, tender, and deeply poetic",
  },
  {
    id: "happy",
    label: "Happy",
    icon: "Sparkles",
    auraName: "Champagne",
    primary: "#F5D6A0",
    secondary: "#F36B91",
    glow: "rgba(245, 214, 160, 0.45)",
    cardGradient: "from-[#F5D6A0]/25 via-[#F36B91]/15 to-[#B8A1FF]/15",
    tone: "Bright, celebratory, and joyful",
  },
  {
    id: "calm",
    label: "Calm",
    icon: "Feather",
    auraName: "Lavender",
    primary: "#B8A1FF",
    secondary: "#7B61FF",
    glow: "rgba(184, 161, 255, 0.45)",
    cardGradient: "from-[#B8A1FF]/25 via-[#21112F]/30 to-[#F36B91]/15",
    tone: "Serene, gentle, and grounding",
  },
  {
    id: "lonely",
    label: "Lonely",
    icon: "Flame",
    auraName: "Warm Rose-Gold",
    primary: "#E5989B",
    secondary: "#F5D6A0",
    glow: "rgba(229, 152, 155, 0.45)",
    cardGradient: "from-[#E5989B]/25 via-[#45203F]/25 to-[#F5D6A0]/15",
    tone: "Reassuring, close, and comforting",
  },
  {
    id: "playful",
    label: "Playful",
    icon: "Smile",
    auraName: "Coral",
    primary: "#FF8A7A",
    secondary: "#F36B91",
    glow: "rgba(255, 138, 122, 0.45)",
    cardGradient: "from-[#FF8A7A]/25 via-[#F36B91]/20 to-[#F5D6A0]/15",
    tone: "Teasing, lighthearted, and charming",
  },
  {
    id: "sleepy",
    label: "Sleepy",
    icon: "Moon",
    auraName: "Deep Violet",
    primary: "#7A5AF8",
    secondary: "#B8A1FF",
    glow: "rgba(122, 90, 248, 0.45)",
    cardGradient: "from-[#7A5AF8]/25 via-[#21112F]/35 to-[#B8A1FF]/15",
    tone: "Dreamy, soft-spoken, and soothing",
  },
  {
    id: "sad",
    label: "Sad",
    icon: "CloudRain",
    auraName: "Soft Blue",
    primary: "#7DA8FF",
    secondary: "#B8A1FF",
    glow: "rgba(125, 168, 255, 0.45)",
    cardGradient: "from-[#7DA8FF]/25 via-[#21112F]/30 to-[#B8A1FF]/15",
    tone: "Empathetic, patient, and deeply supportive",
  },
];

export function getMoodById(moodId) {
  return MOODS.find((m) => m.id === moodId) || MOODS[0];
}
