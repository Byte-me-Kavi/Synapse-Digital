"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiAmazonwebservices,
  SiAuth0,
  SiClerk,
  SiDocker,
  SiFigma,
  SiFirebase,
  SiFramer,
  SiGraphql,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import SectionHeading from "./ui/SectionHeading";

const techStack: { name: string; icon: IconType; color: string; category: string }[] = [
  { name: "React", icon: SiReact, color: "#61DAFB", category: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, color: "currentColor", category: "Framework" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: "Language" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4", category: "Styling" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933", category: "Backend" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E", category: "Database" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28", category: "Backend" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248", category: "Database" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", category: "Database" },
  { name: "Clerk", icon: SiClerk, color: "#6C47FF", category: "Auth" },
  { name: "Auth0", icon: SiAuth0, color: "#EB5424", category: "Auth" },
  { name: "Stripe", icon: SiStripe, color: "#635BFF", category: "Payments" },
  { name: "Vercel", icon: SiVercel, color: "currentColor", category: "Deploy" },
  { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900", category: "Cloud" },
  { name: "Docker", icon: SiDocker, color: "#2496ED", category: "DevOps" },
  { name: "GraphQL", icon: SiGraphql, color: "#E10098", category: "API" },
  { name: "Prisma", icon: SiPrisma, color: "currentColor", category: "ORM" },
  { name: "Redis", icon: SiRedis, color: "#DC382D", category: "Cache" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E", category: "Design" },
  { name: "Framer", icon: SiFramer, color: "#0055FF", category: "Animation" },
];

export default function TechStackGrid({ index = "02" }: { index?: string }) {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 grid gap-8 md:mb-16 lg:grid-cols-2 lg:items-end">
          <SectionHeading index={index} eyebrow="Stack" lead="Our" accent="Tech Stack" />
          <p className="max-w-md text-base leading-relaxed text-muted md:text-lg lg:justify-self-end">
            We use cutting-edge technologies to build fast, scalable, and beautiful digital products
          </p>
        </div>

        {/* Hairline grid: 1px gaps over a line-coloured backdrop */}
        <motion.ul
          className="grid grid-cols-4 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-5 lg:grid-cols-10"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.025 } } }}
        >
          {techStack.map(({ name, icon: Icon, color, category }) => (
            <motion.li
              key={name}
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
              }}
              className="group relative flex aspect-square flex-col items-center justify-center gap-3 bg-bg transition-colors duration-500 hover:bg-surface"
              style={{ ["--brand" as string]: color }}
            >
              <Icon
                aria-hidden
                className="h-6 w-6 text-muted transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:text-[color:var(--brand)] md:h-7 md:w-7"
              />
              <span className="text-[0.7rem] font-medium text-subtle transition-colors duration-300 group-hover:text-fg">
                {name}
              </span>
              <span className="eyebrow absolute bottom-2.5 text-[0.55rem] opacity-0 transition-all duration-500 group-hover:opacity-100">
                {category}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
