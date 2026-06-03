"use client";

import { Snowflake, Droplet } from "lucide-react";
import { useTheme } from "@/contexts/theme-context";

/**
 * Floating control to preview the Christmas theme and revert to the classic
 * blue theme. Intended as a demo affordance.
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isChristmas = theme === "christmas";

  return (
    <button
      onClick={toggleTheme}
      aria-pressed={isChristmas}
      title={
        isChristmas
          ? "Switch to the classic blue theme"
          : "Preview the Christmas theme"
      }
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-sm font-semibold uppercase tracking-wide shadow-lg backdrop-blur-sm transition-all hover:shadow-xl"
      style={{ color: isChristmas ? "#b1122a" : "#0b5a7f" }}
    >
      {isChristmas ? (
        <Snowflake className="h-5 w-5" />
      ) : (
        <Droplet className="h-5 w-5" />
      )}
      <span className="hidden sm:inline">
        {isChristmas ? "Christmas" : "Classic Blue"}
      </span>
    </button>
  );
}
