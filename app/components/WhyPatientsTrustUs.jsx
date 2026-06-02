"use client";

import Image from "next/image";
import { ShieldCheck, CalendarRange, Cpu, History } from "lucide-react";

export default function WhyPatientsTrustUs() {
  const trustCards = [
    {
      title: "Pathologist Validation",
      desc: "Every clinical finding is manually reviewed, verified, and signed off by qualified medical pathologists to ensure no oversight occurs.",
      meta: "Clinical Authority",
      src: "/images/hero_laboratory.png",
      icon: ShieldCheck,
    },
    {
      title: "Closed Automated Platforms",
      desc: "Our biochemistry systems process samples in a closed loop, eliminating air exposure or human contamination vectors.",
      meta: "Advanced Automation",
      src: "/images/about_diagnostics.png",
      icon: Cpu,
    },
    {
      title: "Strict Quality Control",
      desc: "We run daily verification tests and instrument calibrations, strictly matching NABL quality index benchmarks.",
      meta: "Accredited Protocols",
      src: "/images/gallery_facility.png",
      icon: CalendarRange,
    },
    {
      title: "12-Hour Reporting TAT",
      desc: "Digital PDF reports are sent to patients via WhatsApp/Email within 12 hours of sample collection for timely physician review.",
      meta: "Diagnostic Speed",
      src: "/images/about_diagnostics.png",
      icon: History,
    },
  ];

  return (
    <section id="why-patients-trust" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/5 text-brand-primary font-bold text-xs uppercase tracking-widest font-display">
            Trust & Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-dark tracking-tight font-heading">
            Why Patients & Physicians Trust Us
          </h2>
          <p className="text-text-muted text-base font-sans font-light leading-relaxed">
            Star Pathology is built on diagnostic accuracy, ethical clinical practices, and patient care.
          </p>
        </div>

        {/* Premium Image-backed Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="group relative aspect-[3/4] rounded-[2rem] overflow-hidden border border-slate-100 shadow-premium hover:shadow-2xl transition-all duration-500 bg-slate-900 cursor-pointer"
              >
                {/* Background Image with Dark Overlay */}
                <Image
                  src={card.src}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover opacity-35 group-hover:scale-105 group-hover:opacity-45 transition-all duration-700"
                />
                
                {/* Visual Gradient Fade */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent pointer-events-none" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                  {/* Top: Icon Badge */}
                  <div className="flex items-start justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md text-white flex items-center justify-center border border-white/10">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[8px] font-bold text-brand-secondary uppercase tracking-widest bg-white/10 backdrop-blur-md px-2.5 py-1 rounded border border-white/10 font-display">
                      {card.meta}
                    </span>
                  </div>

                  {/* Bottom: Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-extrabold text-white font-heading">
                      {card.title}
                    </h3>
                    <p className="text-[11px] text-slate-300 font-sans font-light leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
