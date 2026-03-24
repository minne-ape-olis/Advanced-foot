import type { Metadata } from "next";
import { CheckCircle2, AlertCircle, ArrowRight, Shield, CreditCard } from "lucide-react";
import { SITE_CONFIG, INSURANCE_INFO } from "@/lib/data";
import { generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Insurance & Payment | Accepted Plans & Medicare",
  description:
    "Advanced Foot & Ankle Center accepts most major insurance plans including Aetna, BCBS, Cigna, Humana, Medicare, and United Healthcare. Learn about coverage and payment options.",
  alternates: { canonical: `${SITE_CONFIG.url}/insurance` },
};

const insuranceFaqs = [
  { question: "Do you accept Medicare?", answer: "Yes, we are Medicare providers. We have dedicated pages for both Medicare and non-Medicare patients with specific information about coverage, copays, and required documentation." },
  { question: "Do I need a referral?", answer: "If you have a PPO plan, no referral is needed. HMO patients must obtain a referral from their primary care physician before their appointment. Our insurance liaisons can help clarify your specific requirements." },
  { question: "What if my insurance isn't listed?", answer: "We accept most insurance plans. If you don't see your plan listed, please call our office at (972) 542-2155 and our insurance liaisons will verify your coverage." },
  { question: "What payment methods do you accept?", answer: "We accept all major credit cards, debit cards, checks, and cash. Copayments, co-insurance, and deductibles are due at the time of service." },
];

export default function InsurancePage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Insurance", url: "/insurance" },
  ]);
  const faqSchema = generateFAQSchema(insuranceFaqs);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Insurance</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Insurance & Payment Information</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            We accept most major insurance plans and work with our patients to make foot care accessible and affordable.
          </p>
        </div>
      </section>

      {/* Accepted Plans */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Coverage</span>
            <h2 className="section-title">Accepted Insurance Plans</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {INSURANCE_INFO.accepted.map((plan) => (
              <div key={plan} className="flex items-center gap-3 bg-accent-50 rounded-xl p-4 border border-accent-100">
                <CheckCircle2 className="h-5 w-5 text-accent-700 shrink-0" />
                <span className="text-sm font-medium text-navy-950">{plan}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-navy-900/60 mt-6">
            Don&apos;t see your insurance listed? Call us at{" "}
            <a href={SITE_CONFIG.phoneHref} className="text-primary-600 font-medium hover:underline">{SITE_CONFIG.phone}</a>
            {" "}— we accept many additional plans.
          </p>
        </div>
      </section>

      {/* Important Notes */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <span className="section-label">Payment Policies</span>
            <h2 className="section-title">Important Information</h2>
          </div>
          <div className="space-y-4">
            {INSURANCE_INFO.notes.map((note) => (
              <div key={note} className="flex items-start gap-4 bg-white rounded-xl p-5 border border-navy-100/50">
                <AlertCircle className="h-5 w-5 text-warm-600 shrink-0 mt-0.5" />
                <span className="text-navy-900/80">{note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medicare Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-8 border-primary-200">
              <div className="h-14 w-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-5">
                <Shield className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-950 mb-3">Medicare Patients</h3>
              <p className="text-navy-900/60 mb-4">
                We are proud Medicare providers. Medicare covers many podiatric services including diabetic foot exams, medically necessary nail care, and surgical procedures. Our team will help you understand your coverage.
              </p>
              <ul className="space-y-2 mb-6">
                {["Annual diabetic foot exams", "Medically necessary nail care", "Treatment of foot conditions", "Surgical procedures when needed"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-navy-900/70">
                    <CheckCircle2 className="h-4 w-4 text-accent-600" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-8 border-accent-200">
              <div className="h-14 w-14 rounded-2xl bg-accent-50 flex items-center justify-center mb-5">
                <CreditCard className="h-7 w-7 text-accent-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-950 mb-3">Non-Medicare Patients</h3>
              <p className="text-navy-900/60 mb-4">
                For patients with private insurance, we work directly with your provider to maximize your benefits. Our insurance liaisons will verify your coverage before your appointment.
              </p>
              <ul className="space-y-2 mb-6">
                {["Pre-appointment coverage verification", "Direct insurance billing", "Dedicated insurance liaisons", "Transparent pricing"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-navy-900/70">
                    <CheckCircle2 className="h-4 w-4 text-accent-600" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <span className="section-label">Questions</span>
            <h2 className="section-title">Insurance FAQs</h2>
          </div>
          <div className="space-y-4">
            {insuranceFaqs.map((faq, i) => (
              <details key={i} className="group rounded-2xl border border-navy-100/50 bg-white overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-6 py-5 text-left font-semibold text-navy-950 hover:text-primary-600 transition-colors list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-navy-400 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-6 pb-5 text-navy-900/70 text-sm leading-relaxed">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
