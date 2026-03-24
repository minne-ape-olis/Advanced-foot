import type { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG, FOOT_STORE_PRODUCTS } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "The Foot Store | Over-the-Counter Foot Care Products",
  description:
    "Shop podiatrist-recommended foot care products at Advanced Foot & Ankle Center. Pain relief, skin care, orthotics, Aetrex footwear, and more — no appointment needed.",
  alternates: { canonical: `${SITE_CONFIG.url}/foot-store` },
};

export default function FootStorePage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "The Foot Store", url: "/foot-store" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Retail</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">The Foot Store</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            Professional-grade foot care products recommended by our podiatrists. Available in-office — no appointment needed.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-primary-50 mb-6">
              <ShoppingBag className="h-8 w-8 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-navy-950 mb-4">Podiatrist-Recommended Products</h2>
            <p className="text-navy-900/70 leading-relaxed">
              We carry a carefully curated selection of over-the-counter foot care products for common conditions including dry or cracked skin, foot odor, pain, and neuropathy. Our products are the same ones our podiatrists recommend to their patients — and you don&apos;t need an appointment to purchase them.
            </p>
          </div>

          {/* Product Categories */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOOT_STORE_PRODUCTS.map((category) => (
              <div key={category.category} className="card">
                <h3 className="text-lg font-bold text-navy-950 mb-4">{category.category}</h3>
                <ul className="space-y-2.5">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-navy-900/70">
                      <CheckCircle2 className="h-4 w-4 text-accent-600 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aetrex Feature */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg shadow-navy-950/5 border border-navy-100/50">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="section-label">Featured Brand</span>
                <h2 className="text-2xl font-bold text-navy-950 mb-4">Aetrex Footwear</h2>
                <p className="text-navy-900/70 leading-relaxed mb-6">
                  We proudly carry Aetrex shoes and sandals, designed with advanced technology for the perfect fit and maximum comfort. The Aetrex Q-Last provides superior heel stability, and their Edge Runner line is perfect for active patients who need proper support.
                </p>
                <ul className="space-y-2 mb-6">
                  {[
                    "Orthotic-friendly design",
                    "Superior arch support",
                    "Memory foam comfort",
                    "Available in multiple widths",
                    "Diabetic-friendly options",
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-navy-900/70">
                      <CheckCircle2 className="h-4 w-4 text-accent-600" /> {feature}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-navy-900/60 italic">
                  Visit our office to try on Aetrex footwear — our staff can help you find the perfect fit.
                </p>
              </div>
              <div className="h-64 bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl flex items-center justify-center">
                <ShoppingBag className="h-20 w-20 text-primary-200" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-bold text-navy-950 mb-4">Visit Our Foot Store</h2>
          <p className="text-navy-900/60 mb-8 max-w-lg mx-auto">
            Stop by either of our office locations during business hours. No appointment needed to browse and purchase products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/locations" className="btn-primary">
              <MapPin className="h-4 w-4 mr-2" /> Find a Location
            </Link>
            <a href={SITE_CONFIG.phoneHref} className="btn-secondary">
              <Phone className="h-4 w-4 mr-2" /> {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
