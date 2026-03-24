import type { Metadata } from "next";
import Link from "next/link";
import { Users, Award, ArrowRight, GraduationCap } from "lucide-react";
import { SITE_CONFIG, DOCTORS, STAFF } from "@/lib/data";
import { generateBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Our Podiatrists | Board-Certified Foot Doctors",
  description:
    "Meet the board-certified podiatrists at Advanced Foot & Ankle Center: Dr. Christopher Witt, Dr. Melissa Sgro, and Dr. Garrett Nelson. Expert foot and ankle care in McKinney & Prosper, TX.",
  alternates: { canonical: `${SITE_CONFIG.url}/doctors` },
};

export default function DoctorsPage() {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Our Doctors", url: "/doctors" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-24">
        <div className="container-custom text-center">
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Our Doctors</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Meet Your Podiatrists</h1>
          <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
            Board-certified podiatrists dedicated to providing expert, compassionate foot and ankle care.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom space-y-16">
          {DOCTORS.map((doctor, index) => (
            <div key={doctor.id} className={`grid lg:grid-cols-3 gap-10 items-start ${index > 0 ? "pt-16 border-t border-navy-100/50" : ""}`}>
              <div className="text-center lg:text-left">
                <div className="relative w-64 h-64 mx-auto lg:mx-0 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-accent-100 shadow-xl mb-6">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="h-24 w-24 text-primary-300" />
                  </div>
                </div>
                <Link href={`/doctors/${doctor.id}`} className="btn-secondary text-sm">
                  Full Bio <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="lg:col-span-2">
                <h2 className="text-2xl md:text-3xl font-bold text-navy-950 mb-1">{doctor.name}</h2>
                <p className="text-primary-600 font-semibold mb-1">{doctor.credentials}</p>
                <p className="text-navy-900/60 text-sm mb-4">{doctor.title} · Joined {doctor.joinedYear}</p>
                <p className="text-navy-900/70 leading-relaxed mb-6">{doctor.bio}</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-navy-950 mb-2 text-sm flex items-center gap-2">
                      <Award className="h-4 w-4 text-primary-600" /> Specialties
                    </h4>
                    <ul className="space-y-1.5">
                      {doctor.specialties.map((s) => (
                        <li key={s} className="text-sm text-navy-900/70 flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent-500" /> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {doctor.certifications.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-navy-950 mb-2 text-sm flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-primary-600" /> Certifications
                      </h4>
                      <ul className="space-y-1.5">
                        {doctor.certifications.map((c) => (
                          <li key={c} className="text-sm text-navy-900/70 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary-500" /> {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Staff Section */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Support Staff</span>
            <h2 className="section-title">Our Dedicated Team</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STAFF.map((member) => (
              <div key={member.name} className="card text-center">
                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center mx-auto mb-3">
                  <Users className="h-7 w-7 text-primary-400" />
                </div>
                <h3 className="font-bold text-navy-950 mb-0.5">{member.name}</h3>
                <p className="text-xs text-primary-600 font-medium mb-2">{member.role} · Since {member.since}</p>
                <p className="text-xs text-navy-900/60 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
