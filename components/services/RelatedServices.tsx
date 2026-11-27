import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceLink } from "@/lib/services";

/** Cross-links to the other service pages. */
export default function RelatedServices({ current }: { current: ServiceLink["key"] }) {
  const others = SERVICES.filter((s) => s.key !== current);
  return (
    <section className="border-t border-line py-20">
      <div className="container-x">
        <h2 className="mb-8 text-2xl font-medium tracking-[-0.025em] text-fg md:text-3xl">Other services</h2>
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s) => (
            <li key={s.key} className="bg-bg">
              <Link href={s.path} className="group flex h-full flex-col p-6 transition-colors hover:bg-surface">
                <span className="mb-6 flex items-center justify-between">
                  <span className="text-lg font-medium text-fg">{s.name}</span>
                  <ArrowUpRight className="h-4 w-4 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text" />
                </span>
                <span className="text-sm text-muted">{s.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
