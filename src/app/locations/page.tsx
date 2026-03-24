import type { Metadata } from "next";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { SITE_CONFIG, LOCATIONS, SERVICE_AREAS } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Office Locations | McKinney & Prosper, TX",
  description:
    "Visit Advanced Foot & Ankle Center at our McKinney or Prosper, TX locations. Find office hours, directions, and contact information.",
  alternates: { canonical: `${SITE_CONFIG.url}/locations` },
};

export default function LocationsPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Our Locations</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Visit Us in McKinney or Prosper</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            Two convenient North Texas locations providing the same excellent level of podiatric care.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {LOCATIONS.map((loc) => (
              <div key={loc.id} className="bg-white rounded-2xl overflow-hidden shadow-xl shadow-navy-950/10 border border-navy-100/50">
                <div className="h-64 bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center relative">
                  <MapPin className="h-20 w-20 text-primary-300" />
                  <a
                    href={loc.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 btn-primary text-sm"
                  >
                    <Navigation className="h-4 w-4 mr-1" /> Get Directions
                  </a>
                </div>
                <div className="p-8">
                  <h2 className="text-2xl font-bold text-navy-950 mb-4">{loc.name}</h2>

                  <div className="space-y-4 mb-6">
                    <a href={loc.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-navy-900/70 hover:text-primary-600 transition-colors">
                      <MapPin className="h-5 w-5 text-primary-600 shrink-0 mt-0.5" />
                      <span>{loc.address}<br />{loc.city}, {loc.state} {loc.zip}</span>
                    </a>
                    <a href={SITE_CONFIG.phoneHref} className="flex items-center gap-3 text-navy-900/70 hover:text-primary-600 transition-colors">
                      <Phone className="h-5 w-5 text-primary-600 shrink-0" />
                      {loc.phone}
                    </a>
                  </div>

                  <div className="bg-navy-50/50 rounded-xl p-5 border border-navy-100/30">
                    <h3 className="font-semibold text-navy-950 mb-3 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary-600" /> Office Hours
                    </h3>
                    <div className="space-y-2">
                      {loc.hours.map((h) => (
                        <div key={h.day} className="flex justify-between text-sm">
                          <span className="text-navy-900/70 font-medium">{h.day}</span>
                          <span className={h.time === "Closed" ? "text-navy-400" : "text-navy-950 font-medium"}>{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-navy-900/60 mt-4 leading-relaxed">{loc.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom text-center">
          <span className="section-label">Communities We Serve</span>
          <h2 className="section-title">Serving North Texas Families</h2>
          <p className="section-subtitle mx-auto mb-10">
            Our podiatrists provide expert care to patients from communities throughout the North Texas region.
          </p>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {SERVICE_AREAS.map((area) => (
              <span key={area} className="inline-block bg-white rounded-full px-5 py-2.5 text-sm font-medium text-navy-900/80 shadow-sm border border-navy-100/50 hover:border-primary-300 hover:text-primary-600 transition-colors">
                {area}, TX
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
