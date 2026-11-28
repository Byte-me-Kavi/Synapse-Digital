import JsonLd from "@/components/seo/JsonLd";
import type { FAQ } from "@/components/services/FAQSection";
import { breadcrumbSchema, faqSchema, graph, pageMetadata, serviceSchema } from "@/lib/seo";
import ITClient from "./ITClient";

export const metadata = pageMetadata("it");

// Shown on the page and used for FAQ structured data, so the two always match
const faqs: FAQ[] = [
  {
    q: "What IT solutions do you provide in Sri Lanka?",
    a: "We install business networks and Wi-Fi (site survey, access points, cabling, routers and firewalls, separate staff and guest Wi-Fi), and we build the software side too: websites, online stores, custom web applications, AI chatbots and automations.",
  },
  {
    q: "Do you install Wi-Fi and networks for offices in Colombo?",
    a: "Yes. We work with offices, shops and venues in Colombo and around Sri Lanka. We start with a site survey so the Wi-Fi covers every area you need, then plan and install the network.",
  },
  {
    q: "Can you set up separate Wi-Fi for staff and guests?",
    a: "Yes. Keeping guest Wi-Fi separate from your staff network means customers get internet access without reaching your business devices and files.",
  },
  {
    q: "Can one company handle our network, website and software?",
    a: "Yes. That is the reason we offer IT solutions alongside web development and AI: one team plans the network your office runs on and the websites, web apps and automations your business runs on.",
  },
  {
    q: "How do we get a quote?",
    a: "Contact us with your location, the size of the space and what you need. We will arrange a site survey where needed and send a clear quote.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema("it"),
          serviceSchema("it", "IT solutions", [
            "Business network installation",
            "Business Wi-Fi installation",
            "Network cabling",
            "Router and firewall setup",
            "Guest Wi-Fi setup",
            "Custom software and web application development",
          ]),
          faqSchema("it", faqs)
        )}
      />
      <ITClient faqs={faqs} />
    </>
  );
}
