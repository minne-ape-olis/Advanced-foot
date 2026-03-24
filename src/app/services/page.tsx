import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, Zap, CheckCircle2, ChevronRight } from "lucide-react";
import { SITE_CONFIG, SERVICES, SPECIALTY_THERAPIES } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Podiatry Services | Foot & Ankle Treatments",
  description:
    "Comprehensive foot and ankle services including heel pain treatment, bunion care, diabetic foot care, custom orthotics, laser therapy, and shockwave therapy in McKinney & Prosper, TX.",
  alternates: { canonical: `${SITE_CONFIG.url}/services` },
};

export default function ServicesPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Our Services</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Comprehensive Foot & Ankle Care</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            From common conditions to complex surgical procedures, our board-certified podiatrists provide expert care for every foot and ankle need.
          </p>
        </div>
      </section>

      {/* All Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Conditions We Treat</span>
            <h2 className="section-title">Foot & Ankle Conditions</h2>
            <p className="section-subtitle mx-auto">
              Click any condition below to learn about symptoms, treatment options, and frequently asked questions.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link key={service.id} href={`/services/${service.id}`} className="card group">
                <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
                  <Heart className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-2 group-hover:text-primary-600 transition-colors">{service.name}</h3>
                <p className="text-sm text-navy-900/60 mb-4 line-clamp-3">{service.description}</p>
                {service.treatments.length > 0 && (
                  <div className="mb-4">
                    {service.treatments.slice(0, 3).map((t) => (
                      <span key={t} className="inline-block text-xs bg-navy-50 text-navy-700 rounded-full px-2.5 py-1 mr-1.5 mb-1.5">{t}</span>
                    ))}
                  </div>
                )}
                <span className="text-sm font-semibold text-primary-600 flex items-center gap-1">
                  Learn More <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Also Available</span>
            <h2 className="section-title">Additional Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "In-Office X-Ray",
              "Minor Surgical Procedures",
              "Wound Care Management",
              "Sports Injury Treatment",
              "Pediatric Podiatry",
              "Geriatric Foot Care",
              "Pre-Operative Consultations",
              "Post-Surgical Rehabilitation",
            ].map((service) => (
              <div key={service} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-navy-100/50">
                <CheckCircle2 className="h-5 w-5 text-accent-600 shrink-0" />
                <span className="text-sm font-medium text-navy-950">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Therapies */}
      <section className="section-padding bg-white" id="advanced-therapies">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Advanced Therapies</span>
            <h2 className="section-title">Cutting-Edge Treatment Technology</h2>
            <p className="section-subtitle mx-auto">
              We offer specialty therapies that most podiatry practices in North Texas don&apos;t have.
            </p>
          </div>
          <div className="space-y-8">
            {SPECIALTY_THERAPIES.map((therapy) => (
              <div key={therapy.id} id={therapy.id} className="bg-navy-50/50 rounded-2xl p-8 md:p-10 border border-navy-100/50">
                <div className="grid md:grid-cols-2 gap-8 items-start">
                  <div>
                    <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-600 text-white mb-5 shadow-lg shadow-primary-600/20">
                      <Zap className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-navy-950 mb-3">{therapy.name}</h3>
                    <p className="text-navy-900/70 leading-relaxed mb-6">{therapy.description}</p>
                    <Link href="/contact" className="btn-primary">
                      Ask About This Treatment <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-navy-950 mb-3">Benefits</h4>
                      <ul className="space-y-2">
                        {therapy.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2 text-sm text-navy-900/70">
                            <CheckCircle2 className="h-4 w-4 text-accent-600 shrink-0 mt-0.5" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy-950 mb-3">Conditions Treated</h4>
                      <div className="flex flex-wrap gap-2">
                        {therapy.conditions.map((condition) => (
                          <span key={condition} className="text-xs bg-white text-navy-700 rounded-full px-3 py-1.5 border border-navy-100/50">{condition}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-950 to-navy-950">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Not Sure Which Treatment You Need?</h2>
          <p className="text-lg text-primary-200/80 mb-8 max-w-xl mx-auto">
            Schedule a consultation and our podiatrists will evaluate your condition and recommend the best treatment plan for you.
          </p>
          <Link href="/contact" className="btn-accent">
            Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
