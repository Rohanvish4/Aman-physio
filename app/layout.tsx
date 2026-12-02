import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Analytics from "./components/Analytics";
import MobileActions from "./components/MobileActions";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://urmilaphysiocare.com'),
  title: {
    default: "Physiotherapy in Gorakhpur | Home Physiotherapy by Dr. Aman Mishra",
    template: "%s | Urmila PhysioCare Gorakhpur"
  },
  description: "Physiotherapy in Gorakhpur by Dr. Aman Mishra (BPT). Urmila PhysioCare provides home physiotherapy for back pain, neck pain, stroke rehabilitation, joint pain and post-surgical recovery. Call +91 89484 51008.",
  authors: [{ name: "Dr. Aman Mishra", url: "https://urmilaphysiocare.com/about" }],
  creator: "Urmila PhysioCare",
  publisher: "Urmila PhysioCare",
  category: "Physiotherapy",
  applicationName: "Urmila PhysioCare",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    title: "Urmila PhysioCare | Physiotherapy at Home in Gorakhpur",
    description: "Expert physiotherapist Dr. Aman Mishra provides clinical-grade home physiotherapy in Gorakhpur — pain relief, stroke rehab, post-surgical recovery & more. PhysiCare Gorakhpur.",
    siteName: "Urmila PhysioCare",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/urmila_physiocare_logo.jpeg",
        width: 400,
        height: 400,
        alt: "Urmila PhysioCare - Home Physiotherapy Gorakhpur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Urmila PhysioCare | Physiotherapy at Home in Gorakhpur",
    description: "Expert home physiotherapy in Gorakhpur by Dr. Aman Mishra. PhysiCare Gorakhpur. Call +91 89484 51008.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Urmila PhysioCare",
  alternateName: ["PhysiCare Gorakhpur", "Urmila Physicare", "Home Physiotherapy Gorakhpur"],
  description: "Professional home physiotherapy services in Gorakhpur, Uttar Pradesh by Dr. Aman Mishra (BPT). Expert treatment for back pain, stroke rehabilitation, post-surgical recovery, and more.",
  url: "https://urmilaphysiocare.com",
  telephone: "+918948451008",
  email: "urmilaphysiocare@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gorakhpur",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "20:00",
    },
  ],
  image: "https://urmilaphysiocare.com/images/urmila_physiocare_logo.jpeg",
  areaServed: [
    { "@type": "City", name: "Gorakhpur" },
    { "@type": "Place", name: "Rapti Nagar, Gorakhpur" },
    { "@type": "Place", name: "Taramandal, Gorakhpur" },
    { "@type": "Place", name: "Shahpur, Gorakhpur" },
    { "@type": "Place", name: "Golghar, Gorakhpur" },
    { "@type": "Place", name: "Mohaddipur, Gorakhpur" },
    { "@type": "Place", name: "Civil Lines, Gorakhpur" },
    { "@type": "Place", name: "Basharatpur, Gorakhpur" },
    { "@type": "Place", name: "Medical College Road, Gorakhpur" },
  ],
  medicalSpecialty: [
    "Physiotherapy",
    "Orthopedic Rehabilitation",
    "Neurological Rehabilitation",
    "Sports Physiotherapy",
    "Pediatric Physiotherapy",
    "Pain Management",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Home Physiotherapy Services in Gorakhpur",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Back & Spine Pain Treatment", description: "Home physiotherapy for lower back pain, sciatica, and disc problems in Gorakhpur." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Stroke Rehabilitation", description: "Neuro-rehabilitation for stroke patients at home in Gorakhpur." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Post-Surgical Recovery", description: "Rehabilitation after joint replacement and surgery at home in Gorakhpur." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cupping Therapy", description: "Traditional cupping therapy for pain relief in Gorakhpur." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dry Needle Therapy", description: "Advanced dry needling for musculoskeletal conditions in Gorakhpur." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pediatric Physiotherapy", description: "Specialized physiotherapy for children in Gorakhpur." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Manual Therapy", description: "Hands-on joint mobilization and soft tissue therapy in Gorakhpur." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Electrotherapy", description: "TENS, ultrasound, and IFT therapy for pain management in Gorakhpur." } },
    ],
  },
  sameAs: [],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dr. Aman Mishra",
  jobTitle: "Physiotherapist",
  description: "BPT physiotherapist providing home-based orthopedic, neurological and pediatric rehabilitation in Gorakhpur.",
  url: "https://urmilaphysiocare.com/about",
  image: "https://urmilaphysiocare.com/images/Aman_mishra_photo.jpeg",
  worksFor: {
    "@type": "MedicalBusiness",
    name: "Urmila PhysioCare",
    url: "https://urmilaphysiocare.com",
  },
  knowsAbout: [
    "Physiotherapy",
    "Back pain treatment",
    "Stroke rehabilitation",
    "Post-surgical rehabilitation",
    "Manual therapy",
    "Sports physiotherapy",
  ],
  areaServed: {
    "@type": "City",
    name: "Gorakhpur",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Urmila PhysioCare",
  alternateName: ["PhysiCare Gorakhpur", "Urmila Physicare"],
  url: "https://urmilaphysiocare.com",
  inLanguage: "en-IN",
  publisher: {
    "@type": "Organization",
    name: "Urmila PhysioCare",
    url: "https://urmilaphysiocare.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-white text-text antialiased`}>
        <a
          href="#main-content"
          className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <Analytics />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <MobileActions />
      </body>
    </html>
  );
}
