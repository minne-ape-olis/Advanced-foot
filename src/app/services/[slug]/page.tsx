import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, ChevronRight, Phone } from "lucide-react";
import { SITE_CONFIG, SERVICES } from "@/lib/data";
import { generateBreadcrumbSchema, generateFAQSchema, generateMedicalServiceSchema } from "@/lib/schema";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = SERVICES.find((s) => s.id === params.slug);
  if (!service) return {};
  return {
    title: `${service.name} Treatment | McKinney & Prosper, TX`,
    description: service.description,
    alternates: { canonical: `${SITE_CONFIG.url}/services/${service.id}` },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = SERVICES.find((s) => s.id === params.slug);
  if (!service) notFound();

  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.name, url: `/services/${service.id}` },
  ]);
  const faqSchema = generateFAQSchema(service.faq);
  const serviceSchema = generateMedicalServiceSchema(service);

  const otherServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 4);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-20">
        <div className="container-custom">
          <Link href="/services" className="inline-flex items-center gap-1 text-sm text-primary-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" /> All Services
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{service.name}</h1>
          <p className="text-lg text-primary-200/80 max-w-3xl">{service.description}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Symptoms */}
              {service.symptoms.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-navy-950 mb-4">Symptoms to Watch For</h2>
                  <p className="text-navy-900/70 mb-6">
                    If you&apos;re experiencing any of the following symptoms, it may be time to see a podiatrist:
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.symptoms.map((symptom) => (
                      <div key={symptom} className="flex items-start gap-3 bg-warm-50 rounded-xl p-4 border border-warm-100">
                        <AlertCircle className="h-5 w-5 text-warm-600 shrink-0 mt-0.5" />
                        <span className="text-sm text-navy-900/80">{symptom}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Treatments */}
              {service.treatments.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-navy-950 mb-4">Treatment Options</h2>
                  <p className="text-navy-900/70 mb-6">
                    We offer multiple evidence-based treatment approaches tailored to your specific condition:
                  </p>
                  <div className="space-y-3">
                    {service.treatments.map((treatment) => (
                      <div key={treatment} className="flex items-start gap-3 bg-accent-50 rounded-xl p-4 border border-accent-100">
                        <CheckCircle2 className="h-5 w-5 text-accent-700 shrink-0 mt-0.5" />
                        <span className="text-sm text-navy-900/80 font-medium">{treatment}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ */}
              {service.faq.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-navy-950 mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {service.faq.map((faq, i) => (
                      <details key={i} className="group rounded-2xl border border-navy-100/50 bg-white overflow-hidden" open={i === 0}>
                        <summary className="flex items-center justify-between cursor-pointer px-6 py-5 text-left font-semibold text-navy-950 hover:text-primary-600 transition-colors list-none [&::-webkit-details-marker]:hidden">
                          <span>{faq.question}</span>
                          <ChevronRight className="h-5 w-5 shrink-0 text-navy-400 group-open:rotate-90 transition-transform" />
                        </summary>
                        <div className="px-6 pb-5 text-navy-900/70 text-sm leading-relaxed">{faq.answer}</div>
                      </details>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* CTA Card */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-3">Get Expert Treatment</h3>
                <p className="text-primary-100 text-sm mb-6">
                  Don&apos;t live with foot pain. Schedule a consultation with one of our board-certified podiatrists.
                </p>
                <Link href="/contact" className="btn-accent w-full text-center mb-3">
                  Book Appointment
                </Link>
                <a href={SITE_CONFIG.phoneHref} className="flex items-center justify-center gap-2 text-sm text-primary-200 hover:text-white transition-colors">
                  <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
                </a>
              </div>

              {/* Related Services */}
              <div className="card-flat">
                <h3 className="text-lg font-bold text-navy-950 mb-4">Related Services</h3>
                <div className="space-y-2">
                  {otherServices.map((s) => (
                    <Link key={s.id} href={`/services/${s.id}`} className="flex items-center justify-between py-2 text-sm text-navy-900/70 hover:text-primary-600 transition-colors group">
                      <span>{s.shortName}</span>
                      <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* New Patient */}
              <div className="card-flat">
                <h3 className="text-lg font-bold text-navy-950 mb-2">New Patient?</h3>
                <p className="text-sm text-navy-900/60 mb-4">Save time by completing your paperwork before your visit.</p>
                <Link href="/new-patients" className="text-sm font-semibold text-primary-600 flex items-center gap-1 hover:gap-2 transition-all">
                  New Patient Info <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
