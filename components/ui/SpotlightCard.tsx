"use client";

import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Gradient hairline appears on hover */
  ring?: boolean;
}

/** Hairline card with a soft light that follows the cursor. */
export default function SpotlightCard({ className, ring = true, children, onPointerMove, ...rest }: SpotlightCardProps) {
  return (
    <div
      {...rest}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
        onPointerMove?.(e);
      }}
      className={cn(
        "spotlight rounded-2xl border border-line bg-surface shadow-[var(--shadow-card)] transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-line-strong",
        ring && "ring-gradient",
        className
      )}
    >
      {children}
    </div>
  );
}
