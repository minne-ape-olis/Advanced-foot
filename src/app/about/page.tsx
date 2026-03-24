import type { Metadata } from "next";
import Link from "next/link";
import { Award, Heart, Users, Clock, Shield, ArrowRight } from "lucide-react";
import { SITE_CONFIG, STAFF } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Us | Why Choose Advanced Foot & Ankle Center",
  description:
    "Since 1998, Advanced Foot & Ankle Center has provided expert podiatric care in McKinney and Prosper, TX. Meet our board-certified podiatrists and dedicated staff.",
  alternates: { canonical: `${SITE_CONFIG.url}/about` },
};

export default function AboutPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About Us", url: "/about" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">About Us</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Caring for North Texas Feet Since 1998</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            Advanced Foot & Ankle Center has been the trusted choice for podiatric care in the McKinney and Prosper communities for over 25 years.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-label">Our Story</span>
              <h2 className="section-title">A Legacy of Compassionate Care</h2>
              <div className="space-y-4 text-navy-900/70 leading-relaxed">
                <p>
                  Founded in 1998, Advanced Foot & Ankle Center was built on a simple principle: every patient deserves personalized, compassionate foot and ankle care from board-certified specialists.
                </p>
                <p>
                  Today, our practice has grown to include three expert podiatrists — Dr. Christopher S. Witt, Dr. Melissa Sgro, and Dr. Garrett D. Nelson — along with a dedicated support team. Together, we serve patients from McKinney, Prosper, Frisco, Allen, Plano, and communities across North Texas.
                </p>
                <p>
                  We pride ourselves on offering advanced treatment options that many local practices simply don&apos;t have, including K-Laser cold laser therapy, EPAT shockwave therapy, and MicroVas therapy. We always prioritize conservative treatment first, reserving surgery as a last resort.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "25+", label: "Years of Service", icon: Clock },
                { number: "3", label: "Expert Podiatrists", icon: Users },
                { number: "2", label: "Convenient Locations", icon: Shield },
                { number: "15+", label: "Communities Served", icon: Heart },
              ].map((stat) => (
                <div key={stat.label} className="card text-center p-6">
                  <stat.icon className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-navy-950 mb-1">{stat.number}</div>
                  <div className="text-sm text-navy-900/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Our Values</span>
            <h2 className="section-title">What Sets Us Apart</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Patient-First Philosophy",
                description: "Every treatment plan starts with listening. We take the time to understand your symptoms, lifestyle, and goals before recommending any course of action.",
              },
              {
                icon: Award,
                title: "Clinical Excellence",
                description: "Our podiatrists maintain the highest certifications in the field — ABFAS, ABPM, and FACFAS — and stay current with continuing medical education.",
              },
              {
                icon: Shield,
                title: "Conservative Approach",
                description: "We exhaust every non-surgical option before considering surgery. Over 90% of our patients find relief through conservative treatments alone.",
              },
            ].map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-8 shadow-lg shadow-navy-950/5 border border-navy-100/50">
                <div className="h-14 w-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-5">
                  <value.icon className="h-7 w-7 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-navy-950 mb-3">{value.title}</h3>
                <p className="text-navy-900/60 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Our Team</span>
            <h2 className="section-title">The People Behind the Practice</h2>
            <p className="section-subtitle mx-auto">
              Our dedicated staff ensures every visit is comfortable and efficient, from your first call to your final follow-up.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STAFF.map((member) => (
              <div key={member.name} className="card-flat text-center p-6">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary-400" />
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-1">{member.name}</h3>
                <p className="text-sm text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-navy-900/60 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-950 to-navy-950">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Experience the Difference?</h2>
          <p className="text-lg text-primary-200/80 mb-8 max-w-xl mx-auto">
            Join the thousands of North Texas patients who trust Advanced Foot & Ankle Center for their foot and ankle care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-accent">Schedule Your Visit <ArrowRight className="ml-2 h-4 w-4" /></Link>
            <Link href="/doctors" className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/30 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-all">
              Meet Our Doctors
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
