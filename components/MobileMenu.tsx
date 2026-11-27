"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "./Button";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/services";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-menu"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="fixed inset-0 z-[45] flex flex-col bg-bg lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
          <nav className="container-x relative flex flex-1 flex-col justify-center pt-24">
            <ul className="space-y-1">
              {MENU_ITEMS.map((item, i) => {
                const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "100%" }}
                      transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="group flex items-baseline gap-4 border-b border-line py-4"
                      >
                        <span className="eyebrow w-6 text-accent-text">{String(i + 1).padStart(2, "0")}</span>
                        <span
                          className={cn(
                            "text-[1.9rem] font-medium leading-tight tracking-[-0.03em] transition-colors sm:text-4xl",
                            active ? "text-fg" : "text-muted group-hover:text-fg"
                          )}
                        >
                          {item.label}
                        </span>
                        {active && <span className="ml-auto h-1.5 w-1.5 self-center rounded-full bg-brand-gradient" />}
                      </Link>
                    </motion.div>
                  </li>
                );
              })}
            </ul>

            {/* Services: compact two-column group */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
              className="mt-8"
            >
              <p className="eyebrow mb-3">Services</p>
              <ul className="grid grid-cols-2 gap-2">
                {SERVICES.map((sv) => (
                  <li key={sv.key}>
                    <Link
                      href={sv.path}
                      onClick={onClose}
                      className={cn(
                        "block rounded-xl border px-3 py-2.5 text-sm transition-colors",
                        pathname === sv.path ? "border-transparent bg-accent-soft text-fg" : "border-line text-muted hover:text-fg"
                      )}
                    >
                      {sv.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
            className="container-x relative space-y-6 pb-10 pt-8"
          >
            <Button href="/contact" size="lg" className="w-full" onClick={onClose} arrow>
              Get Started
            </Button>
            <div className="flex items-center justify-between text-sm text-muted">
              <span>Transform your digital presence</span>
              <a href="mailto:synapsedigitaldev@gmail.com" className="inline-flex items-center gap-1 text-fg">
                Email <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
