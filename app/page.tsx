import JsonLd from "@/components/seo/JsonLd";
import type { FAQ } from "@/components/services/FAQSection";
import { faqSchema, graph, pageMetadata, websiteSchema } from "@/lib/seo";
import HomeClient from "./HomeClient";

export const metadata = pageMetadata("home");

// Shown on the page and used for FAQ structured data, so the two always match
const faqs: FAQ[] = [
  {
    q: "What does Synapse Digital do?",
    a: "We are a Colombo-based agency for web design and development, digital marketing, SEO, AI chatbots and automation, and IT solutions such as business network and Wi-Fi installation. Businesses come to us for one or several of these, handled by one team.",
  },
  {
    q: "Where is Synapse Digital based?",
    a: "Our office is at the UCSC Building Complex, 35 Reid Avenue, Colombo 7. We work with businesses across Sri Lanka and with clients in the UK, the US and Australia.",
  },
  {
    q: "How much does a website cost in Sri Lanka?",
    a: "It depends on what the site needs to do: a landing page, a multi-page business website, an online store or a custom web application. We give you a custom quote, usually within 24-48 hours, so you only pay for what you need.",
  },
  {
    q: "Can you help my business get more customers from Google and social media?",
    a: "Yes. Our SEO service helps you show up on Google when people search for what you sell, and our digital marketing team runs your social media and ads on Facebook, Instagram, TikTok and Google, with monthly reports on the results.",
  },
  {
    q: "Do you build AI chatbots for businesses?",
    a: "Yes. We build AI chatbots trained on your business that answer customers 24/7 and capture leads, and automations that take repetitive work off your team.",
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={graph(websiteSchema(), faqSchema("home", faqs))} />
      <HomeClient faqs={faqs} />
    </>
  );
}
