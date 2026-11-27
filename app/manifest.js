export default function manifest() {
  return {
    name: "LoveMate AI — A little love, anytime.",
    short_name: "LoveMate AI",
    description:
      "A romantic AI companion Progressive Web App for affectionate conversations, voice interaction, and special surprises.",
    start_url: "/",
    display: "standalone",
    background_color: "#090B1A",
    theme_color: "#090B1A",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };
}
