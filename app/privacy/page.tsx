"use client";

import LegalShell, { LegalSection } from "@/components/legal/LegalShell";

export default function PrivacyPolicyPage() {
  const lastUpdated = "December 24, 2024";

  return (
    <LegalShell
      lead="Privacy"
      accent="Policy"
      lastUpdated={lastUpdated}
    >
        <LegalSection>
          <h2>1. Information We Collect</h2>
          <p>
            We collect information that you provide directly to us, including:
          </p>
          <ul className="bullets mt-4">
            <li>Name and contact information (email, phone number)</li>
            <li>Company name and business details</li>
            <li>Project requirements and specifications</li>
            <li>Payment information (processed securely by third-party providers)</li>
            <li>Communications with our team</li>
          </ul>
        </LegalSection>

        <LegalSection>
          <h2>2. How We Use Your Information</h2>
          <p>
            We use the information we collect to:
          </p>
          <ul className="bullets mt-4">
            <li>Provide, maintain, and improve our services</li>
            <li>Process your custom quote requests</li>
            <li>Communicate with you about projects and services</li>
            <li>Send you updates, invoices, and project-related information</li>
            <li>Analyze and improve our website using Navlens Analytics</li>
            <li>Comply with legal obligations</li>
          </ul>
        </LegalSection>

        <LegalSection>
          <h2>3. Navlens Analytics</h2>
          <p>
            We use Navlens, our proprietary analytics platform, to understand how visitors interact with our website. Navlens collects:
          </p>
          <ul className="bullets mt-4">
            <li>Session recordings and heatmaps</li>
            <li>Page views and navigation patterns</li>
            <li>Device and browser information</li>
            <li>IP addresses (anonymized)</li>
          </ul>
          <p>
            All data collected is anonymized and used solely to improve user experience. We do not sell or share this data with third parties.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>5. Third-Party Services</h2>
          <p>
            We may use third-party service providers to process payments, send emails, or provide other services. These providers have access to your information only to perform specific tasks on our behalf and are obligated to protect your information.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>6. Your Rights</h2>
          <p>
            You have the right to:
          </p>
          <ul className="bullets mt-4">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Request deletion of your information</li>
            <li>Object to processing of your information</li>
            <li>Withdraw consent at any time</li>
          </ul>
        </LegalSection>

        <LegalSection>
          <h2>7. Cookies</h2>
          <p>
            We use cookies and similar tracking technologies to improve your browsing experience, analyze site traffic, and understand where our visitors are coming from. You can control cookies through your browser settings.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>8. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date.
          </p>
        </LegalSection>

        <LegalSection>
          <h2>9. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <div className="mt-4 space-y-2">
            <p className="text-accent-text">
              <a href="mailto:synapsedigitaldev@gmail.com" className="hover:underline">
                synapsedigitaldev@gmail.com
              </a>
            </p>
            <p className="text-muted">
              Phone: <a href="tel:+94702735724" className="text-accent-text hover:underline">+94 70 273 5724</a>
            </p>
            <p className="text-muted">Kirulapone, Colombo 5, Sri Lanka</p>
          </div>
        </LegalSection>
    </LegalShell>
  );
}
