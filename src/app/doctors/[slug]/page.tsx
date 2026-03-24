import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Users, Award, GraduationCap, Briefcase, Phone } from "lucide-react";
import { SITE_CONFIG, DOCTORS } from "@/lib/data";
import { generateBreadcrumbSchema, generatePhysicianSchema } from "@/lib/schema";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doctor = DOCTORS.find((d) => d.id === params.slug);
  if (!doctor) return {};
  return {
    title: `${doctor.name}, ${doctor.credentials} | Podiatrist`,
    description: doctor.bio,
    alternates: { canonical: `${SITE_CONFIG.url}/doctors/${doctor.id}` },
  };
}

export default function DoctorDetailPage({ params }: Props) {
  const doctor = DOCTORS.find((d) => d.id === params.slug);
  if (!doctor) notFound();

  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Our Doctors", url: "/doctors" },
    { name: doctor.name, url: `/doctors/${doctor.id}` },
  ]);
  const physicianSchema = generatePhysicianSchema(doctor);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }} />

      <section className="bg-gradient-to-br from-navy-950 to-primary-950 py-16 md:py-20">
        <div className="container-custom">
          <Link href="/doctors" className="inline-flex items-center gap-1 text-sm text-primary-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" /> All Doctors
          </Link>
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="relative w-48 h-48 mx-auto md:mx-0 rounded-2xl overflow-hidden bg-white/10 border border-white/10">
              <div className="absolute inset-0 flex items-center justify-center">
                <Users className="h-20 w-20 text-primary-300" />
              </div>
            </div>
            <div className="md:col-span-2 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-1">{doctor.name}</h1>
              <p className="text-accent-400 font-semibold text-lg mb-1">{doctor.credentials}</p>
              <p className="text-primary-200/70 mb-4">{doctor.title} · Joined {doctor.joinedYear}</p>
              <Link href="/contact" className="btn-accent">
                Book with {doctor.name.split(" ")[0]} {doctor.name.split(" ").slice(-1)[0]} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-navy-950 mb-4">About {doctor.name.split(" ")[0]} {doctor.name.split(" ").slice(-1)[0]}</h2>
                <p className="text-navy-900/70 leading-relaxed text-lg">{doctor.bio}</p>
              </div>

              {doctor.education.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-navy-950 mb-4 flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary-600" /> Education
                  </h3>
                  <div className="space-y-3">
                    {doctor.education.map((edu) => (
                      <div key={edu} className="bg-navy-50/50 rounded-xl p-4 border border-navy-100/30">
                        <p className="text-navy-900/80 font-medium">{edu}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {doctor.residency && (
                <div>
                  <h3 className="text-xl font-bold text-navy-950 mb-4 flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary-600" /> Residency
                  </h3>
                  <div className="bg-navy-50/50 rounded-xl p-4 border border-navy-100/30">
                    <p className="text-navy-900/80 font-medium">{doctor.residency}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="card-flat">
                <h3 className="text-lg font-bold text-navy-950 mb-3 flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary-600" /> Specialties
                </h3>
                <ul className="space-y-2">
                  {doctor.specialties.map((s) => (
                    <li key={s} className="text-sm text-navy-900/70 flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-accent-500" /> {s}
                    </li>
                  ))}
                </ul>
              </div>

              {doctor.certifications.length > 0 && (
                <div className="card-flat">
                  <h3 className="text-lg font-bold text-navy-950 mb-3">Board Certifications</h3>
                  <ul className="space-y-2">
                    {doctor.certifications.map((c) => (
                      <li key={c} className="text-sm text-navy-900/70 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-primary-500" /> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Schedule an Appointment</h3>
                <p className="text-primary-100 text-sm mb-4">Available at both our McKinney and Prosper offices.</p>
                <Link href="/contact" className="btn-accent w-full text-center mb-3">Book Now</Link>
                <a href={SITE_CONFIG.phoneHref} className="flex items-center justify-center gap-2 text-sm text-primary-200 hover:text-white">
                  <Phone className="h-4 w-4" /> {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
