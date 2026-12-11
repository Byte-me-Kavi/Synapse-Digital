"use client";

import LegalShell, { LegalSection } from "@/components/legal/LegalShell";
import { ADDRESS, COMPANY_REG } from "@/lib/seo";
import Button from "@/components/Button";
import { CheckCircle2 } from "lucide-react";

export default function RefundPolicyPage() {
  const lastUpdated = "December 24, 2024";

  return (
    <LegalShell
      lead="Refund"
      accent="Policy"
      lastUpdated={lastUpdated}
      callout={{
        title: "Important: No Refunds After Quote Acceptance",
        body: (
          <>
            Once you acknowledge and accept a custom quote from Synapse Digital, refunds are <strong>not available</strong>.
            Please read this policy carefully before accepting any quote.
          </>
        ),
      }}
    >
        <LegalSection>
          <h2>1. No Refund Policy</h2>
          <p>
            Synapse Digital operates on a <strong className="text-fg">strict no-refund policy</strong> for all accepted custom quotes. This policy takes effect immediately upon your acknowledgment and acceptance of a quote.
          </p>
          <p>
            <strong className="text-accent-text">By acknowledging a quote, you confirm that:</strong>
          </p>
          <ul className="bullets mt-4">
            <li>You have reviewed all project details, deliverables, and pricing</li>
            <li>You understand the project scope and timeline</li>
            <li>You accept this no-refund policy</li>
            <li>You are committed to proceeding with the project</li>
            <li>You agree to the payment terms outlined in the quote</li>
          </ul>
        </LegalSection>

        <LegalSection>
          <h2>2. Why We Have This Policy</h2>
          <p>
            Our no-refund policy exists for the following reasons:
          </p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-text shrink-0 mt-0.5" />
              <div>
                <p className="text-fg font-semibold mb-1">Immediate Resource Allocation</p>
                <p className="text-muted text-sm">
                  Once you accept a quote, we immediately assign team members and allocate dedicated resources to your project.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-text shrink-0 mt-0.5" />
              <div>
                <p className="text-fg font-semibold mb-1">Work Begins Immediately</p>
                <p className="text-muted text-sm">
                  We start research, planning, and development work right away to ensure timely delivery.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-text shrink-0 mt-0.5" />
              <div>
                <p className="text-fg font-semibold mb-1">Custom Solutions</p>
                <p className="text-muted text-sm">
                  Every project is customized to your specific requirements and cannot be reused for other clients.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-accent-text shrink-0 mt-0.5" />
              <div>
                <p className="text-fg font-semibold mb-1">Schedule Commitment</p>
                <p className="text-muted text-sm">
                  We reserve specific time slots in our schedule exclusively for your project, potentially turning down other opportunities.
                </p>
              </div>
            </div>
          </div>
        </LegalSection>

        <LegalSection>
          <h2>3. Payment Terms</h2>
          <p>
            Our standard payment structure is:
          </p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-accent-text font-bold">20%</span>
              <span className="text-muted">Deposit required before work begins (non-refundable)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-text font-bold">80%</span>
              <span className="text-muted">Due upon project completion and delivery</span>
            </li>
          </ul>
          <p>
            The initial 20% deposit is <strong className="text-fg">non-refundable</strong> as it covers our immediate allocation of resources and commencement of work.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>4. Project Cancellation</h2>
          <p>
            If you decide to cancel the project after accepting the quote:
          </p>
          <ul className="bullets mt-4">
            <li>The 20% deposit is non-refundable</li>
            <li>You are responsible for payment of any additional work completed beyond the deposit amount</li>
            <li>We will provide you with all work completed up to the cancellation date</li>
            <li>No refunds will be issued for any portion of the project</li>
          </ul>
        </LegalSection>

        <LegalSection>
          <h2>5. Our Commitment to You</h2>
          <p>
            While we maintain a strict no-refund policy, we are committed to:
          </p>
          <ul className="bullets mt-4">
            <li>Providing detailed, transparent quotes with clear deliverables</li>
            <li>Maintaining open communication throughout the project</li>
            <li>Delivering high-quality work that meets the agreed specifications</li>
            <li>Offering revision rounds as outlined in your quote</li>
            <li>Working with you to resolve any concerns during the project</li>
            <li>Completing projects within the agreed timeline</li>
          </ul>
        </LegalSection>

        <LegalSection>
          <h2>6. Before Accepting a Quote</h2>
          <p>
            We encourage you to:
          </p>
          <ul className="bullets mt-4">
            <li>Carefully review all aspects of the quote</li>
            <li>Ask questions about anything that&apos;s unclear</li>
            <li>Ensure you understand the project scope and deliverables</li>
            <li>Verify the timeline works for your needs</li>
            <li>Confirm the pricing fits your budget</li>
            <li>Read and understand this refund policy</li>
          </ul>
          <p className="text-accent-text font-semibold">
            Only accept the quote when you are 100% ready to proceed with the project.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>7. Questions or Concerns</h2>
          <p>
            If you have any questions about this Refund Policy or need clarification on any aspect of your quote, please contact us before accepting:
          </p>
          <div className="space-y-2 mb-6">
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
            <p className="text-muted text-sm mt-2">Available 24/7 - All Days</p>
          </div>
          <Button href="/contact" size="lg" className="mt-2" arrow>
            Contact Us for Clarification
          </Button>
        </LegalSection>
    </LegalShell>
  );
}
