import { CASE_STUDIES } from "@/lib/projects";
import { SERVICES } from "@/lib/services";
import { ADDRESS, CONTACT_EMAIL, CONTACT_PHONE, LEGAL_NAME, PAGES, SITE_NAME, SITE_URL } from "@/lib/seo";

/**
 * /llms.txt — a plain-text summary for AI assistants and LLM-based search
 * (proposed convention, see llmstxt.org). Generated from the site's own data so
 * it stays in sync. Google does not require it; it is a low-cost extra.
 */
export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE_NAME}

> ${PAGES.home.description}

${SITE_NAME} (${LEGAL_NAME}) is a web development, digital marketing, AI and IT solutions company based at ${ADDRESS.full}, Sri Lanka, working with businesses in Sri Lanka and internationally.

## Services

${SERVICES.map((s) => `- [${s.name}](${SITE_URL}${s.path}): ${s.blurb}`).join("\n")}

## Case studies

${CASE_STUDIES.map((p) => `- [${p.name}](${SITE_URL}/projects/${p.slug}): ${p.summary}`).join("\n")}

## Company

- [About us and leadership](${SITE_URL}/about)
- [All projects](${SITE_URL}/projects)
- [Contact](${SITE_URL}/contact): ${CONTACT_EMAIL}, ${CONTACT_PHONE}, WhatsApp available

## Policies

- [Privacy Policy](${SITE_URL}/privacy)
- [Terms of Service](${SITE_URL}/terms)
- [Refund Policy](${SITE_URL}/refund-policy)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
