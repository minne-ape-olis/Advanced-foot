import type { Metadata } from "next";
import { Phone, MapPin, Clock, Send } from "lucide-react";
import { SITE_CONFIG, LOCATIONS } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us | Schedule an Appointment",
  description:
    "Contact Advanced Foot & Ankle Center to schedule an appointment. Call (972) 542-2155 or visit our McKinney or Prosper, TX offices. Most patients seen within 48 hours.",
  alternates: { canonical: `${SITE_CONFIG.url}/contact` },
};

export default function ContactPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Contact Us</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            Ready to schedule an appointment? Contact us by phone or fill out the form below. Most patients are seen within 48 hours.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-navy-950 mb-2">Request an Appointment</h2>
              <p className="text-navy-900/60 mb-8">
                Fill out the form below and our team will contact you to confirm your appointment.
              </p>

              <form className="space-y-6" action="#" method="POST">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-navy-950 mb-2">First Name *</label>
                    <input type="text" id="firstName" name="firstName" required className="w-full rounded-xl border border-navy-200 px-4 py-3 text-navy-950 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="John" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-navy-950 mb-2">Last Name *</label>
                    <input type="text" id="lastName" name="lastName" required className="w-full rounded-xl border border-navy-200 px-4 py-3 text-navy-950 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="Doe" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-navy-950 mb-2">Email *</label>
                    <input type="email" id="email" name="email" required className="w-full rounded-xl border border-navy-200 px-4 py-3 text-navy-950 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-navy-950 mb-2">Phone *</label>
                    <input type="tel" id="phone" name="phone" required className="w-full rounded-xl border border-navy-200 px-4 py-3 text-navy-950 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all" placeholder="(972) 555-0123" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="location" className="block text-sm font-semibold text-navy-950 mb-2">Preferred Location</label>
                    <select id="location" name="location" className="w-full rounded-xl border border-navy-200 px-4 py-3 text-navy-950 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all bg-white">
                      <option value="">No preference</option>
                      <option value="mckinney">McKinney Office</option>
                      <option value="prosper">Prosper Office</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="patientType" className="block text-sm font-semibold text-navy-950 mb-2">Patient Type</label>
                    <select id="patientType" name="patientType" className="w-full rounded-xl border border-navy-200 px-4 py-3 text-navy-950 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all bg-white">
                      <option value="new">New Patient</option>
                      <option value="returning">Returning Patient</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="reason" className="block text-sm font-semibold text-navy-950 mb-2">Reason for Visit</label>
                  <select id="reason" name="reason" className="w-full rounded-xl border border-navy-200 px-4 py-3 text-navy-950 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all bg-white">
                    <option value="">Select a reason...</option>
                    <option value="heel-pain">Heel Pain / Plantar Fasciitis</option>
                    <option value="bunion">Bunion</option>
                    <option value="ingrown-toenail">Ingrown Toenail</option>
                    <option value="diabetic-care">Diabetic Foot Care</option>
                    <option value="ankle-injury">Ankle Sprain / Injury</option>
                    <option value="fungal-nails">Toenail Fungus</option>
                    <option value="orthotics">Custom Orthotics</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-navy-950 mb-2">Additional Information</label>
                  <textarea id="message" name="message" rows={4} className="w-full rounded-xl border border-navy-200 px-4 py-3 text-navy-950 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none" placeholder="Please describe your symptoms or any additional details..." />
                </div>
                <button type="submit" className="btn-primary">
                  <Send className="h-4 w-4 mr-2" /> Submit Request
                </button>
                <p className="text-xs text-navy-900/50">
                  By submitting this form, you agree to our privacy policy. We will contact you within one business day to confirm your appointment.
                </p>
              </form>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Call */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-2">Call Us Directly</h3>
                <p className="text-primary-100 text-sm mb-4">For fastest scheduling, call our office during business hours.</p>
                <a href={SITE_CONFIG.phoneHref} className="flex items-center justify-center gap-2 rounded-xl bg-white text-primary-700 font-bold py-3 px-6 hover:bg-primary-50 transition-colors">
                  <Phone className="h-5 w-5" /> {SITE_CONFIG.phone}
                </a>
              </div>

              {/* Locations */}
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="card-flat">
                  <h3 className="font-bold text-navy-950 mb-3">{loc.name}</h3>
                  <div className="space-y-3 text-sm">
                    <a href={loc.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-navy-900/70 hover:text-primary-600 transition-colors">
                      <MapPin className="h-4 w-4 text-primary-600 shrink-0 mt-0.5" />
                      <span>{loc.address}<br />{loc.city}, {loc.state} {loc.zip}</span>
                    </a>
                    <div className="flex items-start gap-2 text-navy-900/60">
                      <Clock className="h-4 w-4 text-primary-600 shrink-0 mt-0.5" />
                      <div className="space-y-0.5 text-xs">
                        {loc.hours.filter(h => h.time !== "Closed").map((h) => (
                          <div key={h.day} className="flex justify-between gap-3">
                            <span>{h.day.slice(0, 3)}</span>
                            <span>{h.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="card-flat">
                <h3 className="font-bold text-navy-950 mb-2">Email</h3>
                <p className="text-sm text-navy-900/60 mb-2">For general inquiries:</p>
                <p className="text-sm text-primary-600 font-medium">{SITE_CONFIG.email}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
