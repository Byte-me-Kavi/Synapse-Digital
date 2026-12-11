"use client";

import LegalShell, { LegalSection } from "@/components/legal/LegalShell";
import { ADDRESS, COMPANY_REG } from "@/lib/seo";

export default function TermsPage() {
  const lastUpdated = "December 24, 2024";

  return (
    <LegalShell
      lead="Terms of"
      accent="Service"
      lastUpdated={lastUpdated}
    >
        <LegalSection>
          <h2>1. Agreement to Terms</h2>
          <p>
            These Terms are between you and Synapse Digital (Pvt) Ltd (&quot;Synapse Digital&quot;, &quot;we&quot;), a private limited company registered in Sri Lanka (Company No. {COMPANY_REG.number}). By accessing or using Synapse Digital&apos;s services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>2. Custom Quotes and Project Acceptance</h2>
          <p>
            <strong className="text-accent-text">IMPORTANT:</strong> By acknowledging and accepting a custom quote provided by Synapse Digital, you are:
          </p>
          <ul className="bullets mt-4">
            <li>Agreeing to all terms and conditions outlined in this Terms of Service</li>
            <li>Accepting the pricing, scope, and timeline specified in the quote</li>
            <li>Acknowledging our Refund Policy (see section 6)</li>
            <li>Committing to the payment terms outlined in the quote</li>
          </ul>
          <p>
            Once a quote is acknowledged, we will allocate resources and begin work on your project.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>3. Services Provided</h2>
          <p>
            Synapse Digital provides:
          </p>
          <ul className="bullets mt-4">
            <li>Web development and design services</li>
            <li>Social media management and marketing</li>
            <li>SEO and digital marketing services</li>
            <li>Navlens Analytics integration and reporting</li>
            <li>Custom software development</li>
            <li>Ongoing maintenance and support (as specified in quotes)</li>
          </ul>
          <p>
            All services are customized based on client requirements and detailed in individual project quotes.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>4. Payment Terms</h2>
          <p>
            Unless otherwise specified in your custom quote:
          </p>
          <ul className="bullets mt-4">
            <li>A 20% deposit is required before work begins</li>
            <li>The remaining 80% is due upon project completion</li>
            <li>Payments must be made via methods specified in the quote</li>
            <li>Late payments may result in project delays or suspension of services</li>
            <li>All quotes are valid for 30 days from the date of issue</li>
          </ul>
        </LegalSection>

        <LegalSection>
          <h2>5. Project Scope and Revisions</h2>
          <p>
            <strong>Scope:</strong> The project scope is defined in your custom quote. Any changes to scope may result in additional charges.
          </p>
          <p>
            <strong>Revisions:</strong> The number of revision rounds will be specified in your quote. Additional revisions beyond the agreed amount will incur extra charges.
          </p>
          <p>
            <strong>Timeline:</strong> Project timelines are estimates and may be affected by client feedback delays, scope changes, or unforeseen circumstances.
          </p>
        </LegalSection>

        <LegalSection>
          <div className="rounded-2xl border border-accent/30 bg-accent-soft p-6 md:p-8">
            <h2>6. Refund Policy</h2>
            <p className="mb-4 font-semibold text-fg">⚠️ IMPORTANT: NO REFUNDS AFTER QUOTE ACCEPTANCE</p>
            <p>
              Once you acknowledge and accept a custom quote from Synapse Digital,{" "}
              <strong className="text-fg">refunds are not available</strong>. This policy is in place because:
            </p>
            <ul className="bullets mt-4">
              <li>We immediately allocate team resources to your project</li>
              <li>We begin research, planning, and initial development work</li>
              <li>We reserve time in our schedule specifically for your project</li>
              <li>Projects are customized to your specific requirements</li>
            </ul>
            <p>
              <strong className="text-fg">By acknowledging the quote, you confirm that you:</strong>
            </p>
            <ul className="bullets mt-4">
              <li>Have reviewed all project details, pricing, and deliverables</li>
              <li>Understand and accept this no-refund policy</li>
              <li>Are committed to proceeding with the project</li>
            </ul>
            <p>
              We ensure complete transparency in our quotes. If you have any questions or concerns, please address them
              before accepting the quote.
            </p>
          </div>
        </LegalSection>

        <LegalSection>
          <h2>7. Intellectual Property</h2>
          <p>
            <strong>Client Content:</strong> You retain all rights to content you provide (text, images, etc.).
          </p>
          <p>
            <strong>Final Deliverables:</strong> Upon full payment, you own all rights to the final deliverables created specifically for your project.
          </p>
          <p>
            <strong>Source Code & Tools:</strong> Any proprietary tools, frameworks, or reusable code components remain the property of Synapse Digital.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>8. Confidentiality</h2>
          <p>
            We agree to keep all client information confidential and will not disclose any sensitive business information to third parties without your written consent, except as required by law.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>9. Limitation of Liability</h2>
          <p>
            Synapse Digital shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services. Our total liability shall not exceed the amount paid for the specific project or service.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>10. Termination</h2>
          <p>
            Either party may terminate a project with written notice. In case of termination, the client is responsible for payment of all work completed up to the termination date. No refunds will be provided for deposits or completed work.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>11. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Updated terms will be posted on this page with a new &quot;Last Updated&quot; date. Your continued use of our services constitutes acceptance of the modified terms.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>12. Contact Information</h2>
          <p>
            For questions about these Terms of Service, please contact us:
          </p>
          <div className="space-y-2">
            <p className="text-accent-text">
              <a href="mailto:synapsedigitaldev@gmail.com" className="hover:underline">
                synapsedigitaldev@gmail.com
              </a>
            </p>
            <p className="text-muted">
              Phone: <a href="tel:+94769082192" className="text-accent-text hover:underline">+94 76 908 2192</a>
            </p>
            <p className="text-muted">Synapse Digital (Pvt) Ltd, Company No. {COMPANY_REG.number}</p>
            <p className="text-muted">{ADDRESS.full}, Sri Lanka</p>
          </div>
        </LegalSection>
    </LegalShell>
  );
}
