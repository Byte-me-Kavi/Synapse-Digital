import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  /** Shows a small arrow that slides on hover */
  arrow?: boolean;
}

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & { href?: undefined };
type ButtonAsLink = BaseProps & { href: string; external?: boolean; onClick?: () => void };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 overflow-hidden";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-on-accent shadow-[0_1px_0_0_rgb(255_255_255/0.15)_inset,0_8px_24px_-8px_rgb(117_66_216/0.55)] hover:shadow-[0_1px_0_0_rgb(255_255_255/0.15)_inset,0_12px_32px_-8px_rgb(230_91_186/0.55)]",
  secondary: "border border-line-strong text-fg hover:border-fg/40 hover:bg-fg/[0.03]",
  ghost: "text-fg hover:bg-fg/[0.05]",
  inverse: "bg-fg text-bg hover:opacity-90",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

function Inner({ children, arrow, variant }: { children: React.ReactNode; arrow?: boolean; variant: Variant }) {
  return (
    <>
      {variant === "primary" && (
        // Pink sheen sweeps in on hover
        <span
          aria-hidden
          className="absolute inset-0 -z-0 bg-brand-gradient opacity-0 transition-opacity duration-500 group-hover/btn:opacity-100"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {arrow && (
          <span className="relative inline-flex h-4 w-4 overflow-hidden">
            <ArrowUpRight className="absolute h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-4 group-hover/btn:-translate-y-4" />
            <ArrowUpRight className="absolute h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
          </span>
        )}
      </span>
    </>
  );
}

export default function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children, arrow } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href !== undefined) {
    const { href, external, onClick } = props;
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          onClick={onClick}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <Inner arrow={arrow} variant={variant}>
            {children}
          </Inner>
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        <Inner arrow={arrow} variant={variant}>
          {children}
        </Inner>
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, arrow: _a, ...rest } = props as ButtonAsButton;
  void _v;
  void _s;
  void _c;
  void _ch;
  void _a;
  return (
    <button className={classes} {...rest}>
      <Inner arrow={arrow} variant={variant}>
        {children}
      </Inner>
    </button>
  );
}
