# LoveMate AI ❤️

> **A little love, anytime.**  
> Romantic AI Companion & Progressive Web App crafted with the **Midnight Romance** visual identity.

LoveMate AI is a responsive, cross-platform romantic companion built to work seamlessly across Android, iPhone, tablets, laptops, and desktop browsers—with zero paid AI APIs or backend database costs.

---

## ✨ Key Features

- **Midnight Romance UI & Dual Themes**: Deep Midnight Navy (`#090B1A`) & Deep Plum (`#21112F`) dark mode by default, plus an Warm Ivory (`#FFF9F5`) light mode toggle.
- **Signature Love Aura**: Glowing animated orb that shifts color and emotional tone across 7 moods (*Romantic, Happy, Calm, Lonely, Playful, Sleepy, Sad*).
- **Zero-Cost Romantic Chatbot**: JavaScript-based response engine (`lib/chatbot.js`) supporting affectionate replies, morning/night notes, compliments, humor, emotional support, and personalized names without repeating itself.
- **Cross-Platform Voice Interaction**: Browser Web Speech API voice input and SpeechSynthesis spoken replies (`lib/speech.js`), including Male/Female preference filters, voice preview, and automatic fallback to text-only mode.
- **Memories & Special Dates**: Save favorite memories, milestones, and personalized love notes locally in `localStorage`.
- **Romantic Surprise Experience**: Dedicated `/surprise` screen with floating hearts/particles, `Open Your Surprise ❤️` reveal animation, custom letter, and optional Web Audio ambient melody.
- **Installable PWA**: Includes Web App Manifest (`app/manifest.js`), Service Worker (`public/sw.js`), and app icons (`192x192`, `512x512`).
- **Privacy & Accessibility**: Data stays on your device with one-click **Clear Chat History** and **Delete All Personal Data**, reduced-motion support, keyboard navigation, and transparent AI companion notice.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) & React 19 |
| Styling | Tailwind CSS + Midnight Romance CSS tokens |
| Animations | Framer Motion (with reduced-motion support) |
| Icons | Lucide React |
| Voice | Browser Web Speech API & SpeechSynthesis API |
| Persistence | Browser `localStorage` |
| Typography | `Playfair Display`, `Inter`, `Cormorant Garamond` |

---

## 📁 Project Structure

```text
lovemate-ai/
├── app/
│   ├── page.jsx              # Home screen
│   ├── chat/page.jsx         # Romantic chat & voice mode
│   ├── memories/page.jsx     # Memories & special dates
│   ├── surprise/page.jsx     # Animated romantic surprise reveal
│   ├── settings/page.jsx     # Personalization, voice, theme & privacy
│   ├── manifest.js           # PWA manifest
│   ├── layout.jsx            # Fonts, metadata & provider
│   └── globals.css           # Midnight Romance theme & tokens
├── components/               # Reusable UI components (LoveAura, VoiceOrb, etc.)
├── lib/                      # Chatbot engine, speech helpers, storage, moods
├── public/
│   ├── icons/                # PWA icons (192x192, 512x512)
│   └── sw.js                 # Service worker
├── package.json
└── README.md
```

---

## 🚀 Getting Started Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To build for production:

```bash
npm run build
npm run start
```

---

## ☁️ Deploying on Vercel

1. Import **`Dhanush-kumar-m/Lovemate-ai`** at [vercel.com/new](https://vercel.com/new).
2. Keep the default **Next.js** build settings (no environment variables required).
3. Click **Deploy**.

---

## 🔒 Privacy & Transparency

- LoveMate AI is an affectionate JavaScript/AI companion—not a real person.
- Conversations, names, memories, and preferences are stored only in your browser's `localStorage` on your device.
