import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { SiFacebook, SiTiktok, SiWhatsapp } from "react-icons/si";
import Logo from "./Logo";
import Slogan from "./Slogan";
import { CookieSettingsLink } from "./CookieBanner";
import { TRACKING_ENABLED } from "@/lib/tracking";
import { getPublishedPosts } from "@/lib/blog";
import { SERVICES } from "@/lib/services";
import { ADDRESS, COMPANY_REG } from "@/lib/seo";
import { Reveal } from "./motion/Reveal";
import EmblemWatermark from "@/components/ui/EmblemWatermark";

const LINKS = {
  services: SERVICES.map((sv) => ({ name: sv.name, href: sv.path })),
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Work", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Refund Policy", href: "/refund-policy" },
  ],
};

const SOCIALS = [
  { icon: SiFacebook, href: "https://www.facebook.com/profile.php?id=61585913559432", label: "Facebook" },
  { icon: SiTiktok, href: "https://www.tiktok.com/@synapse_digital_dev", label: "TikTok" },
  { icon: SiWhatsapp, href: "https://wa.me/94769082192", label: "WhatsApp" },
  { icon: Mail, href: "mailto:synapsedigitaldev@gmail.com", label: "Email" },
];

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  const cls = "link-underline text-[0.95rem] text-muted hover:text-fg";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow mb-5">{title}</h3>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const hasBlog = getPublishedPosts().length > 0;

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-soft">
      <div className="container-x pb-10 pt-20 md:pt-28">
        {/* Statement */}
        <Reveal>
          <div className="flex flex-col justify-between gap-10 border-b border-line pb-16 md:flex-row md:items-end">
            <p className="font-mono text-4xl tracking-[-0.02em] text-fg md:text-6xl">
              <Slogan />
            </p>
            <a
              href="mailto:synapsedigitaldev@gmail.com"
              className="group inline-flex items-center gap-3 text-lg text-fg md:text-xl"
            >
              <span className="link-underline">synapsedigitaldev@gmail.com</span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-accent group-hover:text-on-accent">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 pt-16 md:grid-cols-4 lg:grid-cols-[1.5fr_1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Logo className="h-7" />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-muted">
              Connecting Vision to Digital Reality. Bold web solutions, analytics, and growth strategies for the
              modern digital age.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:text-fg"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <Column title="Contact">
            <li>
              <a href="mailto:synapsedigitaldev@gmail.com" className="link-underline text-[0.95rem] text-muted [overflow-wrap:anywhere] hover:text-fg">
                synapsedigitaldev@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+94769082192" className="link-underline text-[0.95rem] text-muted hover:text-fg">
                +94 76 908 2192
              </a>
            </li>
            <li>
              <a href={ADDRESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-[0.95rem] text-muted hover:text-fg">
                {ADDRESS.full}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-[0.95rem] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-dot" />
              24/7 - All Days
            </li>
          </Column>

          <Column title="Services">
            {LINKS.services.map((l) => (
              <li key={l.name}>
                <FooterLink href={l.href}>{l.name}</FooterLink>
              </li>
            ))}
          </Column>

          <Column title="Company">
            {LINKS.company.map((l) => (
              <li key={l.name}>
                <FooterLink href={l.href}>{l.name}</FooterLink>
              </li>
            ))}
            {hasBlog && (
              <li>
                <FooterLink href="/blog">Blog</FooterLink>
              </li>
            )}
          </Column>

          <Column title="Legal">
            {LINKS.legal.map((l) => (
              <li key={l.name}>
                <FooterLink href={l.href}>{l.name}</FooterLink>
              </li>
            ))}
            {TRACKING_ENABLED && (
              <li>
                <CookieSettingsLink />
              </li>
            )}
          </Column>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-line pt-8 text-sm text-subtle md:flex-row md:items-center md:justify-between">
          <p>© {year} Synapse Digital (Pvt) Ltd. Company No. {COMPANY_REG.number}. All rights reserved.</p>
          <p>Powered by Synapse Digital</p>
        </div>
      </div>

      {/* Oversized emblem watermark */}
      <EmblemWatermark className="-bottom-24 -right-16" drift={40} />
    </footer>
  );
}
