"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className }: { className?: string }) {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label="Toggle colour theme"
      className={cn(
        "group relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-line text-muted transition-colors duration-300 hover:border-line-strong hover:text-fg",
        className
      )}
    >
      {/* Icons are swapped by CSS so the correct one shows before hydration */}
      <Sun
        className="absolute h-4 w-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] dark:-rotate-90 dark:scale-50 dark:opacity-0"
        strokeWidth={1.75}
      />
      <Moon
        className="absolute h-4 w-4 rotate-90 scale-50 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] dark:rotate-0 dark:scale-100 dark:opacity-100"
        strokeWidth={1.75}
      />
    </button>
  );
}
