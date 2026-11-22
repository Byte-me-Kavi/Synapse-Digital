import { cn } from "@/lib/utils";

/** Brand slogan: change.digitaly. — both dots set in the brand pink. */
export default function Slogan({ className }: { className?: string }) {
  return (
    <span className={cn("whitespace-nowrap", className)}>
      change<span className="text-accent">.</span>digitaly<span className="text-accent">.</span>
    </span>
  );
}
