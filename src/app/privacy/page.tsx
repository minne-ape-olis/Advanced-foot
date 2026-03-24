import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Advanced Foot & Ankle Center. Learn how we collect, use, and protect your personal and health information.",
  alternates: { canonical: `${SITE_CONFIG.url}/privacy` },
};

export default function PrivacyPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Privacy Policy", url: "/privacy" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-primary-200/80">Last updated: January 2024</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <div className="prose prose-lg max-w-none prose-headings:text-navy-950 prose-p:text-navy-900/70 prose-li:text-navy-900/70">
            <h2>Your Privacy Is Important to Us</h2>
            <p>
              Advanced Foot & Ankle Center is committed to protecting the privacy and confidentiality of your personal and health information. This privacy policy describes how we collect, use, and safeguard your information when you visit our website or receive care at our offices.
            </p>

            <h2>Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <ul>
              <li><strong>Personal Information:</strong> Name, address, phone number, email, date of birth, and insurance information provided when scheduling appointments or completing patient forms.</li>
              <li><strong>Health Information:</strong> Medical history, symptoms, diagnoses, treatment plans, and other health-related information shared during your care.</li>
              <li><strong>Website Usage:</strong> Information about how you interact with our website, including pages visited, time spent, and referring websites.</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <ul>
              <li>To provide and coordinate your medical care</li>
              <li>To process insurance claims and billing</li>
              <li>To communicate with you about appointments and treatment</li>
              <li>To improve our website and patient experience</li>
              <li>To comply with legal and regulatory requirements</li>
            </ul>

            <h2>HIPAA Compliance</h2>
            <p>
              As a healthcare provider, we comply with the Health Insurance Portability and Accountability Act (HIPAA). Your protected health information (PHI) is handled in accordance with federal privacy regulations. You have the right to request a copy of our Notice of Privacy Practices at any time.
            </p>

            <h2>Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access your personal and health information</li>
              <li>Request corrections to your information</li>
              <li>Request restrictions on certain uses of your information</li>
              <li>Receive a copy of your medical records</li>
              <li>File a complaint if you believe your privacy rights have been violated</li>
            </ul>

            <h2>Contact Us</h2>
            <p>
              If you have questions about our privacy practices or wish to exercise your rights, please contact our office:
            </p>
            <p>
              <strong>{SITE_CONFIG.name}</strong><br />
              Phone: {SITE_CONFIG.phone}<br />
              Email: {SITE_CONFIG.email}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
