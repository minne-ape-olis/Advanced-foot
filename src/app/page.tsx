import Link from "next/link";
import {
  Phone,
  MapPin,
  ArrowRight,
  Star,
  Clock,
  Shield,
  Award,
  Users,
  Stethoscope,
  Zap,
  Heart,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import {
  SITE_CONFIG,
  DOCTORS,
  SERVICES,
  LOCATIONS,
  SPECIALTY_THERAPIES,
  TESTIMONIALS,
} from "@/lib/data";
import { generateFAQSchema } from "@/lib/schema";

const homeFaqs = [
  {
    question: "What conditions do your podiatrists treat?",
    answer:
      "Our podiatrists treat a comprehensive range of foot and ankle conditions including heel pain (plantar fasciitis), bunions, ingrown toenails, toenail fungus, diabetic foot care, ankle sprains and fractures, hammertoes, flat feet, corns and calluses, athlete's foot, warts, and sports injuries. We also offer advanced therapies like K-Laser, EPAT shockwave therapy, and MicroVas treatment.",
  },
  {
    question: "Do I need a referral to see your podiatrists?",
    answer:
      "For most PPO insurance plans, no referral is needed. HMO patients do need a referral from their primary care physician before their visit. Our insurance liaisons can help verify your coverage and referral requirements before your appointment.",
  },
  {
    question: "What should I bring to my first appointment?",
    answer:
      "Please bring your driver's license, current insurance card, and a list of current medications. You can save time by completing our new patient paperwork online before your visit. If you have X-rays or medical records from another provider, please bring those as well.",
  },
  {
    question: "Do you offer same-day or next-day appointments?",
    answer:
      "We strive to accommodate urgent needs quickly. Most patients can be seen within 48 hours of calling. For acute injuries like ankle sprains or fractures, we offer in-office X-ray for immediate diagnosis.",
  },
  {
    question: "What insurance plans do you accept?",
    answer:
      "We accept most major insurance plans including Aetna, Blue Cross Blue Shield, Cigna, Humana, Medicare, United Healthcare, most PPO and HMO plans, and Workers' Compensation. Contact our office to verify your specific coverage.",
  },
  {
    question: "Where are your offices located?",
    answer:
      "We have two convenient locations: our McKinney office at 5531 Virginia Parkway, Suite 100, and our Prosper office at 301 North Preston Road, Suite A. Both offices serve patients from McKinney, Prosper, Frisco, Allen, Plano, Celina, and surrounding communities.",
  },
];

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 6);
  const faqSchema = generateFAQSchema(homeFaqs);

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-primary-950 to-navy-950">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container-custom py-20 md:py-28 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-2 text-sm text-primary-200 mb-6">
                <Shield className="h-4 w-4 text-accent-400" />
                <span>Trusted Since 1998 · Board-Certified Podiatrists</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance leading-[1.1]">
                Expert Foot & Ankle Care in{" "}
                <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
                  North Texas
                </span>
              </h1>
              <p className="text-lg md:text-xl text-primary-200/90 mb-8 max-w-xl mx-auto lg:mx-0">
                From heel pain and bunions to sports injuries and diabetic foot care
                — our team of podiatrists provides compassionate, advanced treatment
                to get you back on your feet.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Link href="/contact" className="btn-accent text-lg px-8 py-4">
                  Schedule Your Visit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/20 px-8 py-4 text-lg font-semibold text-white hover:bg-white/10 transition-all"
                >
                  <Phone className="h-5 w-5" />
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-primary-200/80 text-sm">
                  Highly rated on Google, Yelp & Healthgrades
                </p>
              </div>
            </div>
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
                  <Stethoscope className="h-8 w-8 text-accent-400 mb-3" />
                  <h3 className="text-white font-semibold mb-1">3 Expert Doctors</h3>
                  <p className="text-primary-200/70 text-sm">Board-certified podiatrists with specialized training</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
                  <MapPin className="h-8 w-8 text-primary-400 mb-3" />
                  <h3 className="text-white font-semibold mb-1">2 Locations</h3>
                  <p className="text-primary-200/70 text-sm">McKinney and Prosper offices serving North Texas</p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
                  <Zap className="h-8 w-8 text-warm-400 mb-3" />
                  <h3 className="text-white font-semibold mb-1">Advanced Therapies</h3>
                  <p className="text-primary-200/70 text-sm">Laser, shockwave, and MicroVas treatments</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-2xl">
                  <Clock className="h-8 w-8 text-accent-400 mb-3" />
                  <h3 className="text-white font-semibold mb-1">Quick Appointments</h3>
                  <p className="text-primary-200/70 text-sm">Most patients seen within 48 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full h-auto">
            <path d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding bg-white" id="services">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Our Services</span>
            <h2 className="section-title">Comprehensive Foot & Ankle Care</h2>
            <p className="section-subtitle mx-auto">
              We treat a wide range of foot and ankle conditions using both conservative and advanced treatment options.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <Link key={service.id} href={`/services/${service.id}`} className="card group">
                <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
                  <Heart className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-navy-950 mb-2 group-hover:text-primary-600 transition-colors">
                  {service.name}
                </h3>
                <p className="text-sm text-navy-900/60 mb-4 line-clamp-3">{service.description}</p>
                <span className="text-sm font-semibold text-primary-600 flex items-center gap-1">
                  Learn More <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="btn-secondary">
              View All Services <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ADVANCED THERAPIES */}
      <section className="section-padding bg-navy-50/50" id="advanced-therapies">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Advanced Treatments</span>
            <h2 className="section-title">Cutting-Edge Therapy Options</h2>
            <p className="section-subtitle mx-auto">
              We invest in the latest technology so you can heal faster with less pain and downtime.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SPECIALTY_THERAPIES.map((therapy) => (
              <div key={therapy.id} className="relative bg-white rounded-2xl p-8 shadow-lg shadow-navy-950/5 border border-navy-100/50 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-600/5 to-accent-600/5 rounded-bl-[80px]" />
                <div className="relative">
                  <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-600 text-white mb-5 shadow-lg shadow-primary-600/20">
                    <Zap className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-navy-950 mb-3">{therapy.shortName}</h3>
                  <p className="text-navy-900/60 text-sm mb-5 leading-relaxed">{therapy.description}</p>
                  <ul className="space-y-2 mb-6">
                    {therapy.benefits.slice(0, 4).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-sm text-navy-900/70">
                        <CheckCircle2 className="h-4 w-4 text-accent-600 shrink-0 mt-0.5" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services#${therapy.id}`} className="text-sm font-semibold text-primary-600 flex items-center gap-1 hover:gap-2 transition-all">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Meet Our Team</span>
            <h2 className="section-title">Your Trusted Podiatrists</h2>
            <p className="section-subtitle mx-auto">
              Our board-certified podiatrists combine decades of experience with genuine compassion for every patient.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {DOCTORS.map((doctor) => (
              <Link key={doctor.id} href={`/doctors/${doctor.id}`} className="group text-center">
                <div className="relative mx-auto w-48 h-48 mb-6 rounded-2xl overflow-hidden bg-gradient-to-br from-primary-100 to-accent-100 shadow-lg group-hover:shadow-xl transition-shadow">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Users className="h-20 w-20 text-primary-300" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-navy-950 group-hover:text-primary-600 transition-colors">{doctor.name}</h3>
                <p className="text-primary-600 font-medium text-sm mb-2">{doctor.credentials}</p>
                <p className="text-navy-900/60 text-sm">{doctor.title}</p>
                <div className="mt-3 flex flex-wrap gap-1.5 justify-center">
                  {doctor.specialties.slice(0, 2).map((spec) => (
                    <span key={spec} className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">{spec}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/doctors" className="btn-secondary">
              Meet the Full Team <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding bg-gradient-to-br from-primary-950 via-navy-950 to-primary-950 text-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-accent-400 mb-4">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Why North Texas Trusts Us</h2>
            <p className="text-lg text-primary-200/80 max-w-2xl mx-auto">
              Since 1998, we&apos;ve been the go-to podiatry practice for families across McKinney, Prosper, Frisco, and beyond.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Award, title: "Board Certified", description: "Our doctors hold certifications from ABFAS, ABPM, and FACFAS — the highest standards in podiatric medicine." },
              { icon: Zap, title: "Advanced Technology", description: "K-Laser, EPAT shockwave, and MicroVas therapy — cutting-edge treatments you won't find at most practices." },
              { icon: Heart, title: "Patient-First Care", description: "We listen first, then treat. Conservative options always come before surgery. Your comfort is our priority." },
              { icon: Clock, title: "Since 1998", description: "Over 25 years of serving North Texas families with trusted, compassionate podiatric care." },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-accent-600/20 text-accent-400 mb-4">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-primary-200/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Patient Reviews</span>
            <h2 className="section-title">What Our Patients Say</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={index} className="card-flat p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-navy-900/80 text-sm leading-relaxed mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-navy-950 text-sm">{testimonial.name}</p>
                    <p className="text-xs text-navy-900/50">{testimonial.location}</p>
                  </div>
                  <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded-full">{testimonial.service}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/reviews" className="btn-secondary">Read More Reviews <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="section-padding bg-navy-50/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Our Locations</span>
            <h2 className="section-title">Two Convenient Offices</h2>
            <p className="section-subtitle mx-auto">Visit us in McKinney or Prosper — both offices offer the same excellent level of care.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {LOCATIONS.map((location) => (
              <Link key={location.id} href={`/locations/${location.id}`} className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-navy-950/5 border border-navy-100/50 hover:shadow-xl transition-all group">
                <div className="h-48 bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
                  <MapPin className="h-16 w-16 text-primary-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy-950 mb-2 group-hover:text-primary-600 transition-colors">{location.name}</h3>
                  <p className="text-navy-900/60 text-sm mb-4">{location.address}<br />{location.city}, {location.state} {location.zip}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-primary-600" />
                    <span className="text-navy-900/70">{location.phone}</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-navy-100/50">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-navy-900/60">
                      {location.hours.slice(0, 5).map((h) => (
                        <div key={h.day} className="flex justify-between">
                          <span>{h.day.slice(0, 3)}</span>
                          <span className={h.time === "Closed" ? "text-navy-400" : ""}>{h.time === "Closed" ? "Closed" : h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ / AEO */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <span className="section-label">Common Questions</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {homeFaqs.map((faq, index) => (
              <details key={index} className="group rounded-2xl border border-navy-100/50 bg-white overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-6 py-5 text-left font-semibold text-navy-950 hover:text-primary-600 transition-colors list-none [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-navy-400 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-6 pb-5 text-navy-900/70 text-sm leading-relaxed">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
