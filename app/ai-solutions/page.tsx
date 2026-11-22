import { Metadata } from "next";
import AIClient from "./AIClient";

export const metadata: Metadata = {
  title: "AI Solutions — Chatbots & Workflow Automation",
  description:
    "AI chatbots that answer your website visitors 24/7 and workflow automations that take repetitive work off your team. Built and trained for your business in Sri Lanka.",
};

export default function AISolutionsPage() {
  return <AIClient />;
}
