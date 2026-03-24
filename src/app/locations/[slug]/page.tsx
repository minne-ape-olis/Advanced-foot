import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Phone, Clock, Navigation, ArrowRight } from "lucide-react";
import { SITE_CONFIG, LOCATIONS } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const location = LOCATIONS.find((l) => l.id === params.slug);
  if (!location) return {};
  return {
    title: `${location.name} | Podiatrist in ${location.city}, TX`,
    description: `Visit Advanced Foot & Ankle Center in ${location.city}, TX at ${location.address}. ${location.description}`,
    alternates: { canonical: `${SITE_CONFIG.url}/locations/${location.id}` },
  };
}

export default function LocationDetailPage({ params }: Props) {
  const location = LOCATIONS.find((l) => l.id === params.slug);
  if (!location) notFound();

  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations" },
    { name: location.name, url: `/locations/${location.id}` },
  ]);

  const otherLocation = LOCATIONS.find((l) => l.id !== location.id);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-20">
        <div className="container-custom">
          <Link href="/locations" className="inline-flex items-center gap-1 text-sm text-primary-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" /> All Locations
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{location.name}</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl">{location.description}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {/* Map placeholder */}
              <div className="h-80 bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl flex items-center justify-center mb-8 border border-navy-100/50">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-primary-300 mx-auto mb-4" />
                  <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <Navigation className="h-4 w-4 mr-2" /> Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="prose max-w-none">
                <h2 className="text-2xl font-bold text-navy-950 mb-4">About Our {location.city} Office</h2>
                <p className="text-navy-900/70 leading-relaxed">
                  Our {location.city} office provides comprehensive podiatric care including diagnostic X-rays,
                  minor surgical procedures, custom orthotics fitting, and our full suite of advanced therapies.
                  We welcome patients from {location.city} and surrounding communities for all foot and ankle needs.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="card">
                <h3 className="font-bold text-navy-950 mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary-600" /> Address
                </h3>
                <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className="text-navy-900/70 hover:text-primary-600 transition-colors">
                  {location.address}<br />{location.city}, {location.state} {location.zip}
                </a>
              </div>

              <div className="card">
                <h3 className="font-bold text-navy-950 mb-4 flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary-600" /> Phone
                </h3>
                <a href={SITE_CONFIG.phoneHref} className="text-primary-600 font-semibold text-lg hover:text-primary-700">
                  {location.phone}
                </a>
              </div>

              <div className="card">
                <h3 className="font-bold text-navy-950 mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary-600" /> Office Hours
                </h3>
                <div className="space-y-2">
                  {location.hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm">
                      <span className="text-navy-900/70">{h.day}</span>
                      <span className={h.time === "Closed" ? "text-navy-400" : "text-navy-950 font-medium"}>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/contact" className="btn-primary w-full text-center">
                Book at This Location <ArrowRight className="ml-2 h-4 w-4" />
              </Link>

              {otherLocation && (
                <Link href={`/locations/${otherLocation.id}`} className="btn-secondary w-full text-center">
                  View {otherLocation.name}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
