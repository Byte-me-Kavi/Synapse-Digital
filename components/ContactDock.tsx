"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp, FileText, Mail, MessageCircle, Phone, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { cn } from "@/lib/utils";

const ACTIONS = [
  { icon: Phone, label: "Call Us", href: "tel:+94769082192" },
  { icon: SiWhatsapp, label: "WhatsApp", href: "https://wa.me/94769082192" },
  { icon: Mail, label: "Email", href: "mailto:synapsedigitaldev@gmail.com" },
  { icon: FileText, label: "Contact Form", href: "/contact" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

/** Quick-contact dock + back-to-top, bottom-right. */
export default function ContactDock() {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setShowTop(y > 600));

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      <AnimatePresence>
        {open && (
          <motion.ul
            className="flex flex-col items-end gap-2"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{
              hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
              show: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
            }}
          >
            {ACTIONS.map(({ icon: Icon, label, href }) => {
              const internal = href.startsWith("/");
              const cls =
                "group flex items-center gap-3 rounded-full border border-line bg-bg/85 py-2 pl-4 pr-2 text-sm text-fg shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] backdrop-blur-xl transition-colors hover:border-line-strong";
              const inner = (
                <>
                  {label}
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-fg/[0.06] text-fg transition-colors group-hover:bg-accent group-hover:text-on-accent">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                </>
              );
              return (
                <motion.li
                  key={label}
                  variants={{
                    hidden: { opacity: 0, y: 12, scale: 0.96 },
                    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE } },
                  }}
                >
                  {internal ? (
                    <Link href={href} className={cls} onClick={() => setOpen(false)}>
                      {inner}
                    </Link>
                  ) : (
                    <a
                      href={href}
                      className={cls}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {inner}
                    </a>
                  )}
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <AnimatePresence>
          {showTop && !open && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-line bg-bg/85 text-muted backdrop-blur-xl transition-colors hover:text-fg md:inline-flex"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close quick contact" : "Open quick contact"}
          aria-expanded={open}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.6, ease: EASE }}
          whileTap={{ scale: 0.94 }}
          className={cn(
            "relative inline-flex h-13 w-13 items-center justify-center overflow-hidden rounded-full text-paper shadow-[0_12px_32px_-10px_rgb(117_66_216/0.6)]",
            "bg-accent"
          )}
        >
          <span aria-hidden className="absolute inset-0 bg-brand-gradient opacity-0 transition-opacity duration-500 hover:opacity-100" />
          <span className="relative">
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 45, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex"
                >
                  <Plus className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="flex"
                >
                  <MessageCircle className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </motion.button>
      </div>
    </div>
  );
}
