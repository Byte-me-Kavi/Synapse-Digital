"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Building,
  Check,
  ChevronDown,
  Clock,
  Code,
  Cpu,
  Hammer,
  HelpCircle,
  Mail,
  MapPin,
  MessageSquare,
  Palette,
  Phone,
  Plus,
  Rocket,
  Search,
  Send,
  Settings,
  Share2,
  ShoppingBag,
  TrendingUp,
  User,
  Sparkles,
  Wifi,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import EmblemWatermark from "@/components/ui/EmblemWatermark";
import { Magnetic, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const EASE = [0.16, 1, 0.3, 1] as const;

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    content: "synapsedigitaldev@gmail.com",
    link: "mailto:synapsedigitaldev@gmail.com",
  },
  { icon: Phone, title: "Call Us", content: "+94 70 273 5724", link: "tel:+94702735724" },
  {
    icon: MapPin,
    title: "Visit Us",
    content: "Colombo, Sri Lanka",
    link: "https://maps.google.com/?q=Colombo+Sri+Lanka",
  },
  { icon: Clock, title: "Business Hours", content: "24/7 - All Days" },
];

/* Light → slightly deeper tints of the brand pink (#FF3489) for the 4 contact cards */
const CARD_TINTS = [
  "bg-[#FFF5F9] dark:bg-[rgb(255_52_137/0.05)]",
  "bg-[#FFEBF3] dark:bg-[rgb(255_52_137/0.08)]",
  "bg-[#FFE0ED] dark:bg-[rgb(255_52_137/0.11)]",
  "bg-[#FFD4E6] dark:bg-[rgb(255_52_137/0.14)]",
];

const services = [
  { name: "Web Development", icon: Code },
  { name: "Social Media Marketing", icon: Share2 },
  { name: "SEO & Growth", icon: TrendingUp },
  { name: "E-commerce Solutions", icon: ShoppingBag },
  { name: "Custom Software", icon: Cpu },
  { name: "AI Solutions", icon: Sparkles },
  { name: "Network Infrastructure", icon: Wifi },
  { name: "Other", icon: HelpCircle },
];

const perks = [
  {
    icon: MessageSquare,
    title: "2 Hour Response Time",
    text: "We reply to every inquiry within 2 business hours, guaranteed",
  },
  {
    icon: User,
    title: "In-Depth Business Analysis",
    text: "We'll analyze your business to uncover hidden growth opportunities",
  },
  { icon: Building, title: "Payment Plans Available", text: "Tailored to your project requirements." },
];

const steps = [
  {
    icon: Search,
    title: "Discovery",
    description:
      "We learn about your business, customers and competitors.",
    duration: "Week 1",
  },
  {
    icon: Palette,
    title: "Design",
    description:
      "You see and approve the design before we build anything.",
    duration: "Week 2",
  },
  {
    icon: Hammer,
    title: "Build",
    description:
      "We build it fast and mobile-friendly, with weekly updates.",
    duration: "Week 3-4",
  },
  {
    icon: Rocket,
    title: "Launch",
    description:
      "We test, launch and train you to manage it.",
    duration: "Week 5",
  },
  {
    icon: Settings,
    title: "Optimize",
    description:
      "We keep improving it based on real visitor data.",
    duration: "Ongoing",
  },
];

const faqs = [
  {
    q: "How much do your services cost?",
    a: "Every project is unique, so we provide custom quotes based on your specific requirements. Share your project details with us, and we'll provide a detailed, transparent quote within 24-48 hours. This ensures you pay a fair price for exactly what you need.",
  },
  {
    q: "How long does it take to build a website?",
    a: "Timeline depends on your project scope and complexity. Simple business websites: 2-4 weeks. E-commerce stores: 4-6 weeks. Custom applications: 6-12 weeks. We'll provide an exact timeline in your custom quote.",
  },
  {
    q: "Do you work with startups and small businesses?",
    a: "Absolutely! We customize our services to fit businesses of all sizes. Whether you're a startup, small business, or enterprise, we'll create a solution and pricing structure that works for your budget and goals.",
  },
  {
    q: "What if I need changes after the project is complete?",
    a: "All projects include a support period (duration specified in your quote). After that, we offer flexible maintenance options - either monthly retainer packages or hourly rates for one-off changes. We'll discuss this in your custom quote.",
  },
  {
    q: "What happens after I receive my quote?",
    a: "Once you receive and acknowledge our quote, you're agreeing to our terms of service. We'll then proceed with a 20% deposit to begin work. The remaining 80% is due upon project completion. By acknowledging the quote, you also agree to our refund policy.",
  },
  {
    q: "What is your refund policy?",
    a: "Once you acknowledge and accept our custom quote, refunds are not available as we allocate resources and begin work on your project. All terms are clearly outlined in the quote you receive. We ensure complete transparency before you commit.",
  },
];

const inputCls =
  "w-full rounded-xl border border-line bg-bg-soft px-4 py-3.5 text-fg placeholder:text-subtle transition-[border-color,box-shadow,background-color] duration-300 hover:border-line-strong focus:border-accent focus:bg-bg focus:outline-none focus:ring-4 focus:ring-accent/15";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="ml-1 mt-1.5 text-xs text-red-500"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const formStartedAt = useRef(Date.now());

  useEffect(() => {
    if (!isDropdownOpen) return;
    const onDown = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setIsDropdownOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsDropdownOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [isDropdownOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.service) newErrors.service = "Please select a service";
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 5) {
      newErrors.message = "Message must be at least 5 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitStatus("idle");
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Honeypot: real visitors never see or fill this field
    const honeypot = (new FormData(e.currentTarget).get("website") as string) ?? "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website: honeypot, elapsedMs: Date.now() - formStartedAt.current }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      // Only a confirmed send counts as a lead
      trackEvent("generate_lead", { lead_source: "contact_form", service: formData.service });
      setSubmitStatus("success");
      setFormData({ name: "", email: "", company: "", phone: "", service: "", message: "" });
      formStartedAt.current = Date.now();
      setTimeout(() => setSubmitStatus("idle"), 6000);
    } catch (error) {
      console.error("Contact form error:", error);
      setSubmitStatus("error"); // keep what the visitor typed so they can retry
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const selected = services.find((s) => s.name === formData.service);
  const SelectedIcon = selected?.icon ?? HelpCircle;

  return (
    <>

      <PageHero
        eyebrow="Contact"
        lead="Let's Talk"
        accent="Business"
        description="Tell us about your project. We'll reply within 2 business hours with a plan to grow your business."
      />


      {/* Contact info */}
      <section className="py-16">
        <div className="container-x">
          <h2 className="sr-only">Contact Information</h2>
          <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map(({ icon: Icon, title, content, link }, i) => {
              const inner = (
                <>
                  <div className="mb-10 flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-accent-text dark:bg-white/[0.06]">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </span>
                    {link && (
                      <ArrowUpRight className="h-4 w-4 text-subtle transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                    )}
                  </div>
                  <h3 className="eyebrow mb-2">{title}</h3>
                  <p className="break-words text-[0.98rem] text-fg">{content}</p>
                </>
              );
              return (
                <StaggerItem key={title} className={cn("h-full", CARD_TINTS[i % CARD_TINTS.length])}>
                  {link ? (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block h-full p-7 transition-shadow duration-500 hover:shadow-[inset_0_0_0_999px_rgb(255_52_137/0.06)]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="h-full p-7">{inner}</div>
                  )}
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 md:py-24">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-32">
            <SectionHeading index="01" eyebrow="Enquiry" lead="What You" accent="Get" />
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Fill out the form and get a custom plan for your business within 24 hours.
              </p>
            </Reveal>
            <Stagger className="mt-10 border-t border-line" delay={0.15}>
              {perks.map(({ icon: Icon, title, text }) => (
                <StaggerItem key={title}>
                  <div className="flex items-start gap-4 border-b border-line py-5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="mb-1 font-medium text-fg">{title}</h3>
                      <p className="text-sm text-muted">{text}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <Reveal y={32}>
            <div className="rounded-[2rem] border border-line bg-surface p-6 shadow-[var(--shadow-card)] sm:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Honeypot for bots: hidden from people and assistive tech */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="name" label="Your Name *" error={errors.name}>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="Sarah Johnson"
                    />
                  </Field>
                  <Field id="email" label="Email Address *" error={errors.email}>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="sarah@company.com"
                    />
                  </Field>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="company" label="Company Name">
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="Your Company Ltd."
                    />
                  </Field>
                  <Field id="phone" label="Phone Number">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="+94 77 123 4567"
                    />
                  </Field>
                </div>

                <Field id="service" label="Service Interested In *" error={errors.service}>
                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      id="service"
                      aria-haspopup="listbox"
                      aria-expanded={isDropdownOpen}
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className={cn(inputCls, "flex items-center justify-between text-left")}
                    >
                      <span className="flex items-center gap-2.5">
                        {formData.service ? (
                          <>
                            <SelectedIcon className="h-4 w-4 text-accent-text" />
                            {formData.service}
                          </>
                        ) : (
                          <span className="text-subtle">Select a service</span>
                        )}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-muted transition-transform duration-300",
                          isDropdownOpen && "rotate-180"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.ul
                          role="listbox"
                          initial={{ opacity: 0, y: -6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.98 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="absolute z-30 mt-2 w-full origin-top overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.3)]"
                        >
                          {services.map(({ name, icon: Icon }) => {
                            const isSelected = formData.service === name;
                            return (
                              <li key={name} role="option" aria-selected={isSelected}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setFormData({ ...formData, service: name });
                                    setErrors({ ...errors, service: "" });
                                    setIsDropdownOpen(false);
                                  }}
                                  className={cn(
                                    "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
                                    isSelected ? "bg-accent-soft text-fg" : "text-muted hover:bg-fg/[0.04] hover:text-fg"
                                  )}
                                >
                                  <span className="flex items-center gap-3">
                                    <Icon className={cn("h-4 w-4", isSelected && "text-accent-text")} />
                                    {name}
                                  </span>
                                  {isSelected && <Check className="h-4 w-4 text-accent-text" />}
                                </button>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </Field>

                <Field id="message" label="Your Message *" error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={cn(inputCls, "resize-none")}
                    placeholder="Tell us about your project..."
                  />
                </Field>

                <AnimatePresence>
                  {submitStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-400"
                    >
                      <Check className="h-4 w-4 shrink-0" />
                      Message sent successfully! We&apos;ll get back to you soon.
                    </motion.div>
                  )}
                  {submitStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
                    >
                      ⚠ Something went wrong. Please try again or email us directly.
                    </motion.div>
                  )}
                </AnimatePresence>

                <Magnetic className="w-full" strength={0.12}>
                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send className="h-4 w-4 transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                  </Button>
                </Magnetic>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <ProcessTimeline />

      {/* FAQ */}
      <section className="relative overflow-hidden border-t border-line bg-bg-soft py-24 md:py-32">
        <EmblemWatermark className="-bottom-24 -left-24" size="h-[26rem]" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <SectionHeading
            index="03"
            eyebrow="FAQ"
            lead="Common"
            accent="Questions"
            className="lg:sticky lg:top-32 lg:self-start"
          />
          <FAQList />
        </div>
      </section>
    </>
  );
}

/* ───────────── Process timeline: line fills as you scroll ───────────── */
function ProcessTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Process"
          lead="How We"
          accent="Work"
          description="From initial discovery to ongoing optimization — here's our proven process"
          align="center"
          className="mb-16 md:mb-20"
        />

        <ol ref={ref} className="relative mx-auto max-w-4xl">
          {/* track + animated fill */}
          <span aria-hidden className="absolute bottom-0 left-[1.375rem] top-0 w-px bg-line md:left-1/2" />
          <motion.span
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute bottom-0 left-[1.375rem] top-0 w-px origin-top bg-gradient-to-b from-pink to-blush md:left-1/2"
          />

          {steps.map(({ icon: Icon, title, description, duration }, i) => {
            const right = i % 2 === 1;
            return (
              <li key={title} className="relative mb-12 grid grid-cols-[2.75rem_1fr] gap-6 last:mb-0 md:grid-cols-2 md:gap-16">
                {/* node */}
                <motion.span
                  initial={{ scale: 0.4, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 1 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-bg text-accent-text md:absolute md:left-1/2 md:top-2 md:-translate-x-1/2"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className={cn("pt-1 md:pt-0", right ? "md:col-start-2" : "md:col-start-1 md:row-start-1 md:text-right")}
                >
                  <div className="rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-card)] transition-colors duration-500 hover:border-line-strong md:p-7">
                    <span className="eyebrow text-accent-text">{duration}</span>
                    <h3 className="mb-2 mt-3 text-xl font-medium tracking-[-0.02em] text-fg md:text-2xl">{title}</h3>
                    <p className="text-[0.95rem] leading-relaxed text-muted">{description}</p>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ───────────── FAQ accordion ───────────── */
function FAQList() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Stagger className="border-t border-line">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <StaggerItem key={f.q}>
            <div className="border-b border-line">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg font-medium tracking-[-0.015em] text-fg md:text-xl">{f.q}</span>
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isOpen
                        ? "rotate-45 border-transparent bg-accent text-on-accent"
                        : "border-line text-muted group-hover:border-line-strong group-hover:text-fg"
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
              </h3>
              {/* Always rendered (crawlable); collapsed answers just have zero height */}
              <motion.div
                id={`faq-${i}`}
                role="region"
                aria-hidden={!isOpen}
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="max-w-2xl pb-7 leading-relaxed text-muted">{f.a}</p>
              </motion.div>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
