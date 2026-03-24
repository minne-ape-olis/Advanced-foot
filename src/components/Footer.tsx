import Link from "next/link";
import { Phone, MapPin, Clock, Mail, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, LOCATIONS, SERVICE_AREAS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-100">
      {/* CTA Banner */}
      <div className="bg-cta-gradient">
        <div className="container-custom py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to Get Back on Your Feet?
              </h2>
              <p className="text-primary-200 text-lg">
                Schedule your appointment today — most patients are seen within 48 hours.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="btn-accent whitespace-nowrap"
              >
                Book Appointment
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-white/10 whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* About */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-6 w-6 text-white"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-lg font-bold text-white leading-tight">
                  Advanced Foot
                </div>
                <div className="text-sm text-navy-300 font-medium leading-tight">
                  & Ankle Center
                </div>
              </div>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-4">
              Providing expert podiatric care to North Texas since {SITE_CONFIG.established}.
              Our board-certified podiatrists deliver compassionate, comprehensive
              foot and ankle care.
            </p>
            <div className="flex items-center gap-2 text-sm text-navy-400">
              <Mail className="h-4 w-4" />
              {SITE_CONFIG.email}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Services", href: "/services" },
                { label: "Meet Our Doctors", href: "/doctors" },
                { label: "New Patients", href: "/new-patients" },
                { label: "Insurance Info", href: "/insurance" },
                { label: "The Foot Store", href: "/foot-store" },
                { label: "Patient Reviews", href: "/reviews" },
                { label: "Blog", href: "/blog" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-navy-300 hover:text-accent-400 transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          {LOCATIONS.map((loc) => (
            <div key={loc.id}>
              <h3 className="text-white font-semibold mb-4">{loc.name}</h3>
              <div className="space-y-3 text-sm">
                <a
                  href={loc.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-navy-300 hover:text-accent-400 transition-colors"
                >
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>
                    {loc.address}
                    <br />
                    {loc.city}, {loc.state} {loc.zip}
                  </span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-2 text-navy-300 hover:text-accent-400 transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {loc.phone}
                </a>
                <div className="flex items-start gap-2 text-navy-400">
                  <Clock className="h-4 w-4 mt-0.5 shrink-0" />
                  <div className="space-y-0.5">
                    {loc.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-4">
                        <span className="text-navy-400">{h.day.slice(0, 3)}</span>
                        <span className={h.time === "Closed" ? "text-navy-500" : "text-navy-300"}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Service Areas */}
        <div className="mt-12 pt-8 border-t border-navy-800/50">
          <p className="text-xs text-navy-500 mb-2">
            <span className="font-semibold text-navy-400">Serving:</span>{" "}
            {SERVICE_AREAS.join(" · ")}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-6 border-t border-navy-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-navy-500">
            <Link href="/privacy" className="hover:text-navy-300 transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/sitemap" className="hover:text-navy-300 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
