import Image from "next/image";
import { cn } from "@/lib/utils";

type Variant = "wordmark" | "stacked" | "emblem" | "text";

const SOURCES: Record<Variant, { light: string; dark: string; w: number; h: number }> = {
  // Black artwork is shown in light mode, white artwork in dark mode.
  wordmark: { light: "/brand/logo-wordmark-black.png", dark: "/brand/logo-wordmark-white.png", w: 1400, h: 290 },
  stacked: { light: "/brand/logo-stacked-black.png", dark: "/brand/logo-stacked-white.png", w: 1000, h: 607 },
  emblem: { light: "/brand/emblem-black.png", dark: "/brand/emblem-white.png", w: 800, h: 432 },
  // Lettering only (cut from the stacked logo)
  text: { light: "/brand/wordmark-text-black.png", dark: "/brand/wordmark-text-white.png", w: 965, h: 145 },
};

interface LogoProps {
  variant?: Variant;
  className?: string;
  priority?: boolean;
  alt?: string;
  sizes?: string;
}

/** Theme-aware monochrome logo. Height is controlled via className (e.g. "h-7"). */
export default function Logo({
  variant = "wordmark",
  className,
  priority,
  alt = "Synapse Digital",
  sizes = "240px",
}: LogoProps) {
  const src = SOURCES[variant];
  const shared = "h-full w-auto select-none";
  return (
    <span className={cn("relative inline-flex", className)}>
      <Image
        src={src.light}
        alt={alt}
        width={src.w}
        height={src.h}
        priority={priority}
        sizes={sizes}
        draggable={false}
        className={cn(shared, "dark:hidden")}
      />
      <Image
        src={src.dark}
        alt={alt}
        width={src.w}
        height={src.h}
        priority={priority}
        sizes={sizes}
        draggable={false}
        className={cn(shared, "hidden dark:block")}
      />
    </span>
  );
}
