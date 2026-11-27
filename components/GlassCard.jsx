"use client";

import React from "react";

/**
 * Reusable Midnight Romance glassmorphism surface card.
 */
export default function GlassCard({ children, className = "", ...props }) {
  return (
    <div
      className={`glass-surface rounded-2xl shadow-glass transition-colors duration-200 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
