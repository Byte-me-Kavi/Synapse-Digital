import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/Button";
import Logo from "@/components/Logo";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/website-development-sri-lanka", label: "Website Development" },
  { href: "/digital-marketing-sri-lanka", label: "Digital Marketing" },
  { href: "/seo-services-sri-lanka", label: "SEO Services" },
  { href: "/ai-automation-services", label: "AI Automation" },
  { href: "/projects", label: "Our Projects" },
  { href: "/contact", label: "Contact Us" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div className="container-x relative flex min-h-[80vh] flex-col items-center justify-center py-36 text-center">
        <Logo variant="emblem" className="mb-10 h-10 opacity-80" sizes="120px" />
        <p className="eyebrow mb-5 text-accent-text">Error 404</p>
        <h1 className="text-4xl font-medium tracking-[-0.035em] text-fg sm:text-5xl md:text-6xl">
          This page doesn&apos;t exist
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
          The link may be broken or the page may have moved. Here are some places to start instead.
        </p>
        <ul className="mt-10 flex max-w-2xl flex-wrap justify-center gap-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-flex rounded-full border border-line px-4 py-2 text-sm text-fg transition-colors hover:border-line-strong hover:bg-fg/[0.04]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Button href="/" size="lg" className="mt-10" arrow>
          Back to Home
        </Button>
      </div>
    </section>
  );
}
