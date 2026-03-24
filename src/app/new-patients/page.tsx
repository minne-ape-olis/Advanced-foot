import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Clock, CreditCard, ClipboardList, Phone, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "New Patients | What to Expect at Your First Visit",
  description:
    "New patient information for Advanced Foot & Ankle Center. Learn what to bring, download patient forms, and prepare for your first podiatry appointment in McKinney or Prosper, TX.",
  alternates: { canonical: `${SITE_CONFIG.url}/new-patients` },
};

export default function NewPatientsPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "New Patients", url: "/new-patients" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Welcome</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">New Patient Information</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            We&apos;re glad you chose Advanced Foot & Ankle Center. Here&apos;s everything you need to know to prepare for your first visit.
          </p>
        </div>
      </section>

      {/* What to Expect */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Your First Visit</span>
            <h2 className="section-title">What to Expect</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "1", icon: ClipboardList, title: "Complete Paperwork", description: "Fill out your new patient forms online before your visit to save time. It takes about 5-10 minutes." },
              { step: "2", icon: FileText, title: "Bring Documents", description: "Bring your driver's license, insurance card, and a list of current medications." },
              { step: "3", icon: Clock, title: "Arrive Early", description: "Please arrive 15 minutes early to complete any remaining paperwork and check in." },
              { step: "4", icon: CheckCircle2, title: "Meet Your Doctor", description: "Your podiatrist will conduct a thorough examination, discuss your concerns, and develop a personalized treatment plan." },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary-50 mb-4 relative">
                  <item.icon className="h-8 w-8 text-primary-600" />
                  <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-primary-600 text-white text-sm font-bold flex items-center justify-center">{item.step}</span>
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-2">{item.title}</h3>
                <p className="text-sm text-navy-900/60 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Bring */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <span className="section-label">Checklist</span>
              <h2 className="text-2xl font-bold text-navy-950 mb-6">What to Bring</h2>
              <div className="space-y-3">
                {[
                  "Valid driver's license or photo ID",
                  "Current insurance card",
                  "List of current medications and dosages",
                  "Referral from your PCP (HMO patients only)",
                  "Previous X-rays or medical records (if applicable)",
                  "The shoes you most commonly wear",
                  "Any orthotics or braces you currently use",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-navy-100/50">
                    <CheckCircle2 className="h-5 w-5 text-accent-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-navy-900/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <span className="section-label">Important Notes</span>
              <h2 className="text-2xl font-bold text-navy-950 mb-6">Good to Know</h2>
              <div className="space-y-3">
                {[
                  "HMO patients must have a referral from their primary care physician before being seen.",
                  "Copayments, co-insurance, and deductibles are due at the time of service.",
                  "New patient paperwork can be completed online in 5-10 minutes to save time at the office.",
                  "We offer in-office X-ray for immediate diagnosis when needed.",
                  "Most patients are seen within 48 hours of scheduling.",
                ].map((note) => (
                  <div key={note} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-warm-100">
                    <AlertCircle className="h-5 w-5 text-warm-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-navy-900/80">{note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Types */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Patient Resources</span>
            <h2 className="section-title">Insurance & Payment Information</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Link href="/insurance" className="card group p-8">
              <div className="h-14 w-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-5">
                <CreditCard className="h-7 w-7 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-950 mb-3 group-hover:text-primary-600 transition-colors">Insurance Information</h3>
              <p className="text-navy-900/60 mb-4">
                We accept most major insurance plans. Learn about accepted plans, Medicare coverage, and payment options.
              </p>
              <span className="text-sm font-semibold text-primary-600 flex items-center gap-1">
                View Details <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <div className="card p-8">
              <div className="h-14 w-14 rounded-2xl bg-accent-50 flex items-center justify-center mb-5">
                <FileText className="h-7 w-7 text-accent-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-950 mb-3">Patient Paperwork</h3>
              <p className="text-navy-900/60 mb-4">
                Complete your new patient forms online before your visit. It takes just 5-10 minutes and helps us prepare for your appointment.
              </p>
              <p className="text-sm text-navy-900/60 italic">
                Digital forms available — contact our office or ask at check-in.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-950 to-navy-950">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Schedule Your First Visit?</h2>
          <p className="text-lg text-primary-200/80 mb-8 max-w-xl mx-auto">
            We look forward to meeting you and providing the foot and ankle care you deserve.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-accent">Schedule Appointment <ArrowRight className="ml-2 h-4 w-4" /></Link>
            <a href={SITE_CONFIG.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 px-6 py-3 text-base font-semibold text-white hover:bg-white/10">
              <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
