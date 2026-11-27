"use client";

import React from "react";
import Link from "next/link";

/**
 * Primary rose-to-lavender gradient button and secondary glass button.
 */
export default function GradientButton({
  children,
  href,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary:
      "primary-btn-gradient text-white shadow-[0_10px_30px_rgba(243,107,145,0.32)] hover:shadow-[0_14px_34px_rgba(184,161,255,0.38)] hover:brightness-105",
    secondary:
      "glass-surface text-[var(--text-primary)] hover:border-roseAccent/50 hover:bg-white/10",
    ghost:
      "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5",
  };

  const classes = `${base} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
