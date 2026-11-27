"use client";

import { Check, Link2 } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiWhatsapp, SiX } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";

/** Share an article: WhatsApp, LinkedIn, Facebook, X, or copy the link. */
export default function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "Share on WhatsApp", icon: SiWhatsapp, href: `https://wa.me/?text=${t}%20${u}` },
    { label: "Share on LinkedIn", icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: "Share on Facebook", icon: SiFacebook, href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { label: "Share on X", icon: SiX, href: `https://x.com/intent/post?url=${u}&text=${t}` },
  ];
  const btn =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-transparent hover:bg-accent hover:text-on-accent";
  return (
    <div className="flex flex-wrap gap-2">
      {links.map(({ label, icon: Icon, href }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={btn}>
          <Icon className="h-4 w-4" />
        </a>
      ))}
      <button
        type="button"
        aria-label="Copy link"
        className={btn}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {}
        }}
      >
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
