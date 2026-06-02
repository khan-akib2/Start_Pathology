import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyPatientsTrustUs from "./components/WhyPatientsTrustUs";
import Process from "./components/Process";
import QualityCommitment from "./components/QualityCommitment";
import Footer from "./components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Microscope, Cpu, ArrowRight } from "lucide-react";

export default function Home() {
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER || "8097155142";
  const address = process.env.NEXT_PUBLIC_LAB_ADDRESS || "Shop No. 2, Jay Yogeshwar Niwas, Ekta Colony, Shil-Diva Road, Shilphata, Maharashtra 400612";
  const owner = process.env.NEXT_PUBLIC_OWNER_NAME || "Zaid Siddiqui";

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "Star Pathology Laboratory",
      "image": "https://starpathology.com/images/hero_laboratory.png",
      "@id": "https://starpathology.com/#localbusiness",
      "url": "https://starpathology.com",
      "telephone": phone,
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": address.split(',').slice(0, 4).join(','),
        "addressLocality": "Thane / Shilphata",
        "addressRegion": "Maharashtra",
        "postalCode": "400612",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 19.1466,
        "longitude": 73.0494
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "07:30",
          "closes": "21:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": "Sunday",
          "opens": "08:00",
          "closes": "13:00"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalOrganization",
      "name": "Star Pathology Laboratory",
      "alternateName": "Star Pathology",
      "url": "https://starpathology.com",
      "logo": "https://starpathology.com/images/hero_laboratory.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": phone,
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["en", "hi", "mr"]
      },
      "founder": {
        "@type": "Person",
        "name": owner
      }
    }
  ];

  const homepageSpecialties = [
    { name: "Clinical Biochemistry", desc: "Chemical testing of glucose, kidney, liver, lipids, and electrolyte balances." },
    { name: "Hematology & Coagulation", desc: "Cellular screening including Hemograms and smear examinations." },
    { name: "Clinical Pathology", desc: "Physical, chemical, and microscopic examinations of urine specimens." },
  ];

  return (
    <>
      {/* Inject SEO JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      <Header />
      <main className="flex-grow">
        <Hero />

        {/* Homepage Overview: Trust and Highlights */}
        <section className="py-24 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Left Column: Brief Brand Intro */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/5 text-brand-primary font-bold text-xs uppercase tracking-widest font-display">
                  Quality Diagnostic Science
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-dark tracking-tight font-heading">
                  Delivering High-Precision pathology services.
                </h2>
                <p className="text-text-muted text-sm sm:text-base font-sans font-light leading-relaxed">
                  Directed by {owner}, Star Pathology Laboratory stands for clinical accuracy, strict quality checks, and prompt digital reporting in Shilphata, Thane. A dedicated <strong>Home Visit Facility</strong> is available.
                </p>
                
                {/* Visual Indicators */}
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center">
                      ✓
                    </div>
                    <span className="text-xs font-semibold text-text-dark font-sans">NABL Standards Compliant Calibration Controls</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center">
                      ✓
                    </div>
                    <span className="text-xs font-semibold text-text-dark font-sans">MD Pathologist manual report verification</span>
                  </div>
                </div>

                <div className="pt-6">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-xs font-bold text-brand-primary uppercase tracking-widest group"
                  >
                    Read Our Laboratory Profile
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Key Specialties Preview */}
              <div className="lg:col-span-6 space-y-8 bg-slate-50/50 border border-slate-100 p-8 rounded-3xl">
                <h3 className="text-lg font-extrabold text-text-dark font-heading">
                  Accredited Clinical Testing Specialties
                </h3>
                <div className="space-y-4">
                  {homepageSpecialties.map((spec, idx) => (
                    <div key={idx} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-brand-primary/5 text-brand-primary flex items-center justify-center flex-shrink-0">
                        <Microscope className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-text-dark text-xs font-heading">{spec.name}</h4>
                        <p className="text-[11px] text-text-muted leading-relaxed font-sans">{spec.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-2 text-center lg:text-left">
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-brand-primary text-white text-xs font-bold shadow hover:bg-brand-primary/95 transition-all"
                  >
                    View All Specialties
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Detailed Sections for Visual Excellence */}
        <WhyPatientsTrustUs />
        <Process />
        <QualityCommitment />
      </main>
      <Footer />
    </>
  );
}
