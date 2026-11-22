import { cn } from "@/lib/utils";

/** Two slow-drifting, heavily blurred brand-colour glows. Decorative only. */
export default function Aurora({ className, intensity = "md" }: { className?: string; intensity?: "sm" | "md" }) {
  const o = intensity === "sm" ? "opacity-[0.12] dark:opacity-[0.18]" : "opacity-[0.18] dark:opacity-[0.28]";
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className={cn(
          "animate-drift-a absolute -left-[10%] top-[5%] h-[38rem] w-[38rem] rounded-full blur-[120px] will-change-transform",
          o
        )}
        style={{ background: "radial-gradient(circle, #FF3489 0%, transparent 65%)" }}
      />
      <div
        className={cn(
          "animate-drift-b absolute -right-[8%] top-[-10%] h-[32rem] w-[32rem] rounded-full blur-[120px] will-change-transform",
          o
        )}
        style={{ background: "radial-gradient(circle, #FF7DB4 0%, transparent 65%)" }}
      />
    </div>
  );
}
