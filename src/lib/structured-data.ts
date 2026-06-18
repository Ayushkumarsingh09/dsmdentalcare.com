import { clinic, doctor, services } from "./data";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinic.name,
    image: "https://www.dsmdentalcare.com/og-image.jpg",
    "@id": "https://www.dsmdentalcare.com",
    url: "https://www.dsmdentalcare.com",
    telephone: clinic.phone,
    email: clinic.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address.street,
      addressLocality: clinic.address.city,
      addressRegion: clinic.address.state,
      postalCode: clinic.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: clinic.address.lat,
      longitude: clinic.address.lng,
    },
    description: clinic.description,
    foundingDate: "2017",
    priceRange: "$$",
    paymentAccepted: "Cash, Credit Card, Insurance, PayPal",
    areaServed: {
      "@type": "City",
      name: "Des Moines",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dental Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
        },
      })),
    },
    employee: {
      "@type": "Person",
      name: doctor.name,
      jobTitle: doctor.title,
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "University of Iowa College of Dentistry",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "University of Northern Iowa",
        },
      ],
      memberOf: doctor.memberships.map((org) => ({
        "@type": "Organization",
        name: org,
      })),
    },
  };
}

export function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Do you accept my dental insurance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We can accept and bill any dental insurance plan and are in-network with major providers including Delta Dental, MetLife, Aetna, and more.",
        },
      },
      {
        "@type": "Question",
        name: "Do you see patients of all ages?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we welcome patients of all ages and provide comprehensive family dentistry.",
        },
      },
    ],
  };
}
