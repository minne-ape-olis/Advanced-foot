// JSON-LD Schema markup generators for SEO and AEO
import { SITE_CONFIG, LOCATIONS, DOCTORS } from "./data";

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": SITE_CONFIG.url,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    foundingDate: "1998",
    priceRange: "$$",
    medicalSpecialty: "Podiatry",
    image: `${SITE_CONFIG.url}/images/og-image.jpg`,
    logo: `${SITE_CONFIG.url}/images/logo.png`,
    areaServed: [
      "McKinney, TX",
      "Prosper, TX",
      "Frisco, TX",
      "Allen, TX",
      "Plano, TX",
      "Celina, TX",
    ],
    sameAs: [
      "https://www.yelp.com/biz/advanced-foot-and-ankle-center-mckinney",
      "https://www.healthgrades.com/group-directory/tx-texas/mckinney/advanced-foot-and-ankle-center-oyydmwt",
    ],
    address: LOCATIONS.map((loc) => ({
      "@type": "PostalAddress",
      streetAddress: loc.address,
      addressLocality: loc.city,
      addressRegion: loc.state,
      postalCode: loc.zip,
      addressCountry: "US",
    })),
    location: LOCATIONS.map((loc) => ({
      "@type": "MedicalClinic",
      name: `${SITE_CONFIG.name} - ${loc.city}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.address,
        addressLocality: loc.city,
        addressRegion: loc.state,
        postalCode: loc.zip,
      },
      telephone: loc.phone,
      openingHoursSpecification: loc.hours
        .filter((h) => h.time !== "Closed")
        .map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.day,
          opens: h.time.split(" – ")[0],
          closes: h.time.split(" – ")[1],
        })),
    })),
    employee: DOCTORS.map((doc) => ({
      "@type": "Physician",
      name: doc.name,
      medicalSpecialty: "Podiatry",
      description: doc.bio,
      jobTitle: doc.title,
    })),
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  if (faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}

export function generateMedicalServiceSchema(service: {
  name: string;
  description: string;
  id: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.name,
    description: service.description,
    url: `${SITE_CONFIG.url}/services/${service.id}`,
    howPerformed: "Performed by board-certified podiatrists",
    procedureType: "http://schema.org/NoninvasiveProcedure",
    bodyLocation: "Foot and Ankle",
    preparation: "Contact our office to schedule a consultation",
    followup:
      "Follow-up care as directed by your podiatrist",
    status: "http://schema.org/ActiveActionStatus",
  };
}

export function generatePhysicianSchema(doctor: (typeof DOCTORS)[0]) {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doctor.name,
    description: doctor.bio,
    jobTitle: doctor.title,
    medicalSpecialty: "Podiatry",
    image: `${SITE_CONFIG.url}${doctor.image}`,
    worksFor: {
      "@type": "MedicalBusiness",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    address: LOCATIONS.map((loc) => ({
      "@type": "PostalAddress",
      streetAddress: loc.address,
      addressLocality: loc.city,
      addressRegion: loc.state,
      postalCode: loc.zip,
    })),
  };
}

export function generateArticleSchema(article: {
  title: string;
  excerpt: string;
  date: string;
  id: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    url: `${SITE_CONFIG.url}/blog/${article.id}`,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}
