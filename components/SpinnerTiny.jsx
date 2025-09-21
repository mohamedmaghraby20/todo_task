import React from "react";
import { Loader } from "lucide-react";

/**
 * TinySpinner
 * A tiny, modern loading spinner using lucide-react's Loader icon.
 * - Tailwind friendly (uses `animate-spin` class)
 * - Accessible (role="status" + sr-only label)
 * - Small footprint and customizable (size, strokeWidth, variant)
 *
 * Props:
 * - size: number (px) default 14
 * - stroke: number (icon strokeWidth) default 2
 * - variant: "default" | "accent" | "muted" (controls color)
 * - className: additional class names (optional)
 * - ariaLabel: screen-reader label (default "Loading")
 */

export default function SpinnerTiny({
  size = 14,
  stroke = 2,
  variant = "muted",
  className = "",
  ariaLabel = "Loading",
}) {
  const colorClass =
    variant === "accent" ? "text-blue-500" : variant === "muted" ? "text-todo-border" : "";

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center justify-center ${className}`}
    >
      <Loader
        size={size}
        strokeWidth={stroke}
        className={`animate-spin ${colorClass}`}
        aria-hidden="true"
      />
      <span className="sr-only">{ariaLabel}</span>
    </span>
  );
}