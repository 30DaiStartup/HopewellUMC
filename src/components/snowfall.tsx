"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/contexts/theme-context";

interface Flake {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

function createFlakes(count: number): Flake[] {
  return Array.from({ length: count }, () => ({
    left: Math.random() * 100,
    size: 4 + Math.random() * 10,
    duration: 6 + Math.random() * 8,
    delay: -Math.random() * 12,
    drift: (Math.random() - 0.5) * 80,
    opacity: 0.5 + Math.random() * 0.5,
  }));
}

/**
 * White snow that falls across whatever section it's placed in and fades away
 * toward the bottom. Only renders in the Christmas theme. Generates flakes on
 * the client to avoid SSR/hydration mismatches from Math.random().
 */
export function Snowfall({ count = 45 }: { count?: number }) {
  const { theme } = useTheme();
  const [flakes, setFlakes] = useState<Flake[]>([]);

  useEffect(() => {
    setFlakes(createFlakes(count));
  }, [count]);

  if (theme !== "christmas" || flakes.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {flakes.map((flake, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--snow-drift": `${flake.drift}px`,
              "--snow-opacity": flake.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
