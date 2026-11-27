"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLoveMate } from "@/components/LoveMateProvider";

const PARTICLES = [
  { id: 1, top: "12%", left: "14%", size: 120, color: "rgba(243, 107, 145, 0.14)", duration: 11 },
  { id: 2, top: "68%", left: "78%", size: 160, color: "rgba(184, 161, 255, 0.14)", duration: 14 },
  { id: 3, top: "38%", left: "82%", size: 90, color: "rgba(245, 214, 160, 0.10)", duration: 12 },
  { id: 4, top: "76%", left: "16%", size: 110, color: "rgba(243, 107, 145, 0.10)", duration: 15 },
];

/**
 * Subtle ambient light particles respecting reduced-motion preferences.
 */
export default function FloatingParticles({ hearts = false }) {
  const { state } = useLoveMate();
  const enabled = state.settings.animationsEnabled !== false;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {PARTICLES.map((p, index) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full blur-3xl"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
          animate={
            enabled
              ? {
                  y: [0, index % 2 === 0 ? -24 : 24, 0],
                  x: [0, index % 2 === 0 ? 16 : -16, 0],
                  scale: [1, 1.08, 1],
                }
              : {}
          }
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {hearts &&
        enabled &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <motion.span
            key={`petal-${i}`}
            className="absolute text-roseAccent/35 select-none text-sm sm:text-base"
            style={{
              left: `${12 + i * 15}%`,
              bottom: "-6%",
            }}
            animate={{
              y: ["0vh", "-108vh"],
              x: [0, i % 2 === 0 ? 28 : -28, 0],
              opacity: [0, 0.65, 0],
            }}
            transition={{
              duration: 12 + i * 1.8,
              delay: i * 1.4,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {i % 2 === 0 ? "♥" : "✦"}
          </motion.span>
        ))}
    </div>
  );
}
