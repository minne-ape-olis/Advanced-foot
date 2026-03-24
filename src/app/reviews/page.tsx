import type { Metadata } from "next";
import Link from "next/link";
import { Star, ArrowRight, MessageSquare, ExternalLink } from "lucide-react";
import { SITE_CONFIG, TESTIMONIALS } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Patient Reviews & Testimonials",
  description:
    "Read what patients say about Advanced Foot & Ankle Center. Highly rated podiatric care in McKinney and Prosper, TX. See reviews from Google, Yelp, and Healthgrades.",
  alternates: { canonical: `${SITE_CONFIG.url}/reviews` },
};

export default function ReviewsPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Reviews", url: "/reviews" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Reviews</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What Our Patients Say</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            We pride ourselves on providing an exceptional patient experience. Here&apos;s what our patients have to say about their care.
          </p>
          <div className="flex items-center justify-center gap-2 mt-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-7 w-7 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-white font-bold text-xl ml-2">5.0</span>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-navy-900/80 leading-relaxed mb-6 italic">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <div className="flex items-center justify-between pt-4 border-t border-navy-100/50">
                  <div>
                    <p className="font-bold text-navy-950">{review.name}</p>
                    <p className="text-xs text-navy-900/50">{review.location}</p>
                  </div>
                  <span className="text-xs font-medium text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full">
                    {review.service}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Review Platforms */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom text-center">
          <span className="section-label">Review Us</span>
          <h2 className="section-title mb-4">Find Us on Review Platforms</h2>
          <p className="section-subtitle mx-auto mb-10">
            Your feedback helps us improve and helps other patients find quality podiatric care.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { name: "Google Reviews", description: "Share your experience on Google" },
              { name: "Yelp", description: "Leave a review on Yelp" },
              { name: "Healthgrades", description: "Rate us on Healthgrades" },
            ].map((platform) => (
              <div key={platform.name} className="card text-center p-6">
                <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-navy-950 mb-1">{platform.name}</h3>
                <p className="text-xs text-navy-900/60 mb-3">{platform.description}</p>
                <span className="text-sm font-semibold text-primary-600 flex items-center justify-center gap-1">
                  Leave a Review <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-950 to-navy-950">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience the Care Our Patients Rave About</h2>
          <p className="text-lg text-primary-200/80 mb-8 max-w-xl mx-auto">
            Schedule your appointment today and see why patients trust Advanced Foot & Ankle Center.
          </p>
          <Link href="/contact" className="btn-accent">
            Schedule Your Visit <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
