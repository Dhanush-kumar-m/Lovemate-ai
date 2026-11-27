/**
 * Cross-platform browser speech helper wrapping Web Speech API & SpeechSynthesis API.
 * Gracefully degrades when unsupported on a device or browser.
 */

const FEMALE_HINTS = [
  "female",
  "woman",
  "girl",
  "samantha",
  "victoria",
  "karen",
  "moira",
  "tessa",
  "fiona",
  "veena",
  "raveena",
  "aditi",
  "kanya",
  "zira",
  "hazel",
  "susan",
  "libby",
  "sonia",
  "aria",
  "jenny",
  "emma",
  "ava",
  "serena",
  "amelie",
  "heera",
  "swara",
  "neerja",
];

const MALE_HINTS = [
  "male",
  "man",
  "boy",
  "daniel",
  "alex",
  "oliver",
  "george",
  "arthur",
  "ryan",
  "david",
  "mark",
  "guy",
  "christopher",
  "rishi",
  "prabhat",
  "madhur",
  "thomas",
  "fred",
  "lee",
  "james",
  "aaron",
];

export function isSpeechRecognitionSupported() {
  if (typeof window === "undefined") return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isSpeechSynthesisSupported() {
  if (typeof window === "undefined") return false;
  return "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance !== "undefined";
}

export function inferVoiceGender(voice) {
  if (!voice?.name) return "unknown";
  const lower = voice.name.toLowerCase();
  if (FEMALE_HINTS.some((hint) => lower.includes(hint))) return "female";
  if (MALE_HINTS.some((hint) => lower.includes(hint))) return "male";
  return "unknown";
}

export function getAvailableVoices() {
  if (!isSpeechSynthesisSupported()) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  return voices.map((v) => ({
    voiceURI: v.voiceURI,
    name: v.name,
    lang: v.lang,
    localService: v.localService,
    inferredGender: inferVoiceGender(v),
    raw: v,
  }));
}

export function pickPreferredVoice(voices, { selectedVoiceURI, genderPref } = {}) {
  if (!voices || voices.length === 0) return null;

  if (selectedVoiceURI) {
    const exact = voices.find((v) => v.voiceURI === selectedVoiceURI);
    if (exact) return exact.raw || exact;
  }

  const englishVoices = voices.filter((v) => v.lang?.toLowerCase().startsWith("en"));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  if (genderPref === "female" || genderPref === "male") {
    const matched = pool.find((v) => v.inferredGender === genderPref);
    if (matched) return matched.raw || matched;
  }

  return pool[0]?.raw || pool[0] || null;
}

export function stopSpeaking() {
  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cancellation errors on certain mobile browsers
  }
}

export function speakText(
  text,
  { voiceURI = "", genderPref = "all", rate = 0.96, pitch = 1.02, onStart, onEnd, onError } = {}
) {
  if (!isSpeechSynthesisSupported() || !text?.trim()) {
    onError?.("Voice playback is unavailable on this browser.");
    return false;
  }

  try {
    stopSpeaking();
    const cleaned = text.replace(/[\u{1F300}-\u{1FAFF}]/gu, "").trim() || text;
    const utterance = new window.SpeechSynthesisUtterance(cleaned);
    const voices = getAvailableVoices();
    const chosen = pickPreferredVoice(voices, { selectedVoiceURI: voiceURI, genderPref });

    if (chosen) {
      utterance.voice = chosen;
      utterance.lang = chosen.lang;
    }

    utterance.rate = rate;
    utterance.pitch = pitch;

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = (event) => {
      onError?.(event?.error === "interrupted" ? null : "Could not play voice reply.");
      onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onError?.("Voice playback failed on this device.");
    return false;
  }
}

export function startListening({
  lang = "en-US",
  onStart,
  onInterim,
  onResult,
  onEnd,
  onError,
} = {}) {
  if (!isSpeechRecognitionSupported()) {
    onError?.("Voice input isn't supported in this browser. You can still type anytime.");
    return null;
  }

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new Recognition();
  recognition.lang = lang;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  let finalTranscript = "";

  recognition.onstart = () => {
    onStart?.();
  };

  recognition.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const piece = event.results[i][0]?.transcript || "";
      if (event.results[i].isFinal) {
        finalTranscript += piece;
      } else {
        interim += piece;
      }
    }
    if (interim) onInterim?.(interim.trim());
    if (finalTranscript.trim()) {
      onResult?.(finalTranscript.trim());
      finalTranscript = "";
    }
  };

  recognition.onerror = (event) => {
    const code = event?.error;
    if (code === "not-allowed" || code === "service-not-allowed") {
      onError?.("Microphone permission was denied. Please allow mic access in browser settings.");
    } else if (code === "no-speech") {
      onError?.("I didn't hear anything. Tap the mic and try speaking again.");
    } else if (code !== "aborted") {
      onError?.("Voice recognition had a hiccup. You can type or try again.");
    }
    onEnd?.();
  };

  recognition.onend = () => {
    onEnd?.();
  };

  try {
    recognition.start();
    return recognition;
  } catch {
    onError?.("Could not start microphone listening.");
    return null;
  }
}
