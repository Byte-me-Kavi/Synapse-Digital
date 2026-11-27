"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import Button from "./Button";
import ThemeToggle from "./theme/ThemeToggle";
import MobileMenu from "./MobileMenu";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/lib/services";
import { ChevronDown } from "lucide-react";

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "#services-menu" }, // dropdown (see SERVICES)
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Navbar stays visible; it only condenses into a floating pill once scrolled
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
  });

  // Close the mobile menu whenever the route changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4"
      >
        <nav
          aria-label="Primary"
          className={cn(
            "relative mx-auto flex items-center justify-between gap-6 rounded-full border transition-[max-width,background-color,border-color,padding,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            scrolled
              ? "max-w-[1120px] border-line bg-bg/70 py-2 pl-5 pr-2 shadow-[0_8px_32px_-12px_rgb(0_0_0/0.18)] backdrop-blur-xl backdrop-saturate-150"
              : "max-w-[1240px] border-transparent bg-transparent py-3 pl-4 pr-3 md:pl-6"
          )}
        >
          <Link href="/" aria-label="Synapse Digital — home" className="shrink-0">
            <Logo
              priority
              sizes="280px"
              className={cn(
                "transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                scrolled ? "h-8 md:h-9" : "h-9 md:h-11"
              )}
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
            {NAV_LINKS.map((link) => {
              if (link.name === "Services") {
                const activeService = SERVICES.some((sv) => pathname === sv.path);
                return (
                  <li
                    key="services"
                    className="relative"
                    onMouseEnter={() => {
                      setHovered("services");
                      setServicesOpen(true);
                    }}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-menu"
                      onClick={() => setServicesOpen((o) => !o)}
                      className={cn(
                        "relative z-10 flex items-center gap-1 whitespace-nowrap px-3 py-2 text-base font-medium transition-colors duration-300 xl:px-4",
                        activeService ? "text-fg" : "text-muted hover:text-fg"
                      )}
                    >
                      Services
                      <ChevronDown className={cn("h-4 w-4 transition-transform duration-300", servicesOpen && "rotate-180")} />
                      {activeService && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand-gradient"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                    <AnimatePresence>
                      {hovered === "services" && (
                        <motion.span
                          layoutId="nav-hover"
                          className="absolute inset-0 rounded-full bg-fg/[0.05]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ type: "spring", stiffness: 400, damping: 34 }}
                        />
                      )}
                    </AnimatePresence>
                    {/* Always in the DOM (crawlable links); shown on hover/focus */}
                    <div
                      id="services-menu"
                      className={cn(
                        "absolute left-1/2 top-full z-20 w-[34rem] -translate-x-1/2 pt-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        servicesOpen
                          ? "visible translate-y-0 opacity-100"
                          : "invisible -translate-y-1 opacity-0 focus-within:visible focus-within:translate-y-0 focus-within:opacity-100"
                      )}
                    >
                      <ul className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-bg/95 p-2 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)] backdrop-blur-xl">
                        {SERVICES.map((sv) => (
                          <li key={sv.key}>
                            <Link
                              href={sv.path}
                              onClick={() => setServicesOpen(false)}
                              className={cn(
                                "block rounded-xl px-4 py-3 transition-colors hover:bg-fg/[0.05]",
                                pathname === sv.path && "bg-accent-soft"
                              )}
                            >
                              <span className="block text-[0.95rem] font-medium text-fg">{sv.name}</span>
                              <span className="mt-0.5 block text-xs text-muted">{sv.blurb}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }
              const active = link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    onMouseEnter={() => setHovered(link.href)}
                    className={cn(
                      "relative z-10 block whitespace-nowrap px-3 py-2 text-base font-medium transition-colors duration-300 xl:px-4",
                      active ? "text-fg" : "text-muted hover:text-fg"
                    )}
                  >
                    {link.name}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand-gradient"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                  <AnimatePresence>
                    {hovered === link.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-0 rounded-full bg-fg/[0.05]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button href="/contact" size="md" className="hidden sm:inline-flex">
              Start Project
            </Button>
            {/* Mobile trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-fg lg:hidden"
            >
              <span
                className={cn(
                  "absolute h-px w-4 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  menuOpen ? "rotate-45" : "-translate-y-[3px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-4 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  menuOpen ? "-rotate-45" : "translate-y-[3px]"
                )}
              />
            </button>
          </div>

          {/* Scroll progress hairline */}
          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className={cn(
              "absolute inset-x-6 -bottom-px h-px origin-left bg-brand-gradient transition-opacity duration-500",
              scrolled ? "opacity-100" : "opacity-0"
            )}
          />
        </nav>
      </motion.header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
