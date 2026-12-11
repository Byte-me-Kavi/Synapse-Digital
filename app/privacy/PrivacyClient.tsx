"use client";

import LegalShell, { LegalSection } from "@/components/legal/LegalShell";
import { ADDRESS, COMPANY_REG } from "@/lib/seo";

export default function PrivacyPolicyPage() {
  const lastUpdated = "November 27, 2026";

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
            <li>Understand how our website is used, so we can improve it (see Website Analytics below)</li>
            <li>Comply with legal obligations</li>
          </ul>
        </LegalSection>

        <LegalSection>
          <h2>3. Website Analytics</h2>
          <p>
            We use Google Analytics to understand how visitors use our website. Where you have allowed analytics
            cookies, Google Analytics collects:
          </p>
          <ul className="bullets mt-4">
            <li>Pages you visit and how long you stay</li>
            <li>How you arrived at our website (for example, from a search engine or social media)</li>
            <li>Device, browser and approximate location (country or city level)</li>
            <li>
              Actions such as clicking our WhatsApp, email or phone links and successfully sending the contact form
              (we do not send the contents of your message to Google Analytics)
            </li>
          </ul>
          <p>
            Google processes this data as our service provider. You can read how Google uses data at{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
              policies.google.com
            </a>
            , and you can opt out of Google Analytics on all websites with the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics opt-out browser add-on
            </a>
            . Analytics data is kept only for the retention period set in our Google Analytics account and is used
            solely to improve our website and services. We do not use advertising cookies.
          </p>
          <p>
            We may also use Navlens, our own analytics platform, to understand how visitors interact with our website.
            Where it is enabled, Navlens may collect session recordings and heatmaps, page views and navigation
            patterns, device and browser information, and anonymized IP addresses. This data is used solely to improve
            the user experience, and we do not sell or share it with third parties.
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
            We use trusted third-party service providers to run our website and business, including Vercel (website
            hosting), Google (Google Analytics, and email, which receives the messages you send
            through our contact form), and payment providers for invoices. These providers have access to your
            information only to perform specific tasks on our behalf and are obligated to protect your information.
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
            When you first visit our website, a banner asks whether you accept analytics cookies. You can choose{" "}
            <strong>Accept</strong> or <strong>Decline</strong>, and change your choice at any time using the{" "}
            <strong>Cookie settings</strong> link at the bottom of every page. Visitors in the United Kingdom and the
            European Economic Area have analytics cookies switched off unless they accept them.
          </p>
          <p>We use:</p>
          <ul className="bullets mt-4">
            <li>
              <strong>Analytics cookies</strong> (Google Analytics, such as <code>_ga</code> and <code>_ga_*</code>), only
              where you have allowed them, to measure how our website is used
            </li>
            <li>
              <strong>Your browser&apos;s local storage</strong> to remember your cookie choice and your light or dark theme
              preference. This stays on your device and is not used to track you.
            </li>
          </ul>
          <p>
            We do not use advertising cookies. You can also block or delete cookies through your browser settings.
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
              Phone: <a href="tel:+94769082192" className="text-accent-text hover:underline">+94 76 908 2192</a>
            </p>
            <p className="text-muted">Synapse Digital (Pvt) Ltd, Company No. {COMPANY_REG.number}</p>
            <p className="text-muted">{ADDRESS.full}, Sri Lanka</p>
          </div>
        </LegalSection>
    </LegalShell>
  );
}
