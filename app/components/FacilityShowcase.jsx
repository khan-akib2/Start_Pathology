"use client";

import Image from "next/image";
import { ShieldAlert, Sparkles, CheckCircle2 } from "lucide-react";

export default function FacilityShowcase() {
  return (
    <section id="facility-showcase" className="py-32 bg-slate-50 border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green font-bold text-xs uppercase tracking-widest font-display">
              Our Facility
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-text-dark tracking-tight font-heading leading-tight">
              A Sterile, High-Precision<br />
              <span className="text-brand-primary">Diagnostic Environment.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-text-muted text-sm sm:text-base leading-relaxed font-sans font-light">
              Star Pathology maintains rigorous biological hygiene guidelines inside our Shilphata testing facility. We keep our laboratories clean and calibrated to protect sample integrity and patient safety.
            </p>
          </div>
        </div>

        {/* Magazine-style Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Magazine Details & Highlights */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 text-brand-primary flex items-center justify-center flex-shrink-0 mt-0.5 border border-brand-primary/10">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-text-dark text-base font-heading">Sanitized Clinical Space</h4>
                  <p className="text-xs text-text-muted font-sans font-light leading-relaxed">
                    Our specimen collection bays and laboratory testing rooms are subjected to strict hourly disinfection cycles using EPA-approved medical sanitizers.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 text-brand-primary flex items-center justify-center flex-shrink-0 mt-0.5 border border-brand-primary/10">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-text-dark text-base font-heading">Precision Machine Calibrations</h4>
                  <p className="text-xs text-text-muted font-sans font-light leading-relaxed">
                    Every diagnostic analyzer is run through pre-analytical quality controls daily. We keep our equipment strictly calibrated to avoid baseline reading drift.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 text-brand-primary flex items-center justify-center flex-shrink-0 mt-0.5 border border-brand-primary/10">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-text-dark text-base font-heading">Zero Contamination Policy</h4>
                  <p className="text-xs text-text-muted font-sans font-light leading-relaxed">
                    All blood extractions are done using single-use vacuum tube needles, which are disposed of immediately using certified medical waste regulations.
                  </p>
                </div>
              </div>
            </div>

            {/* Accent trust tag */}
            <div className="p-5 border border-slate-100 bg-white rounded-2xl shadow-premium">
              <span className="block text-[9px] font-bold text-text-muted uppercase tracking-wider">
                Laboratory Access Protocols
              </span>
              <p className="text-xs font-semibold text-text-dark mt-1 leading-normal font-sans">
                Access to the core testing rooms is restricted strictly to licensed laboratory professionals wearing complete protective garments.
              </p>
            </div>
          </div>

          {/* Right Column: Full-width Editorial Image */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/10] w-full rounded-[2.5rem] overflow-hidden border-[12px] border-white shadow-premium z-10 bg-slate-150">
              <Image
                src="/images/gallery_facility.png"
                alt="Star Pathology Laboratory clean facility environment"
                fill
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover object-center"
              />
            </div>
            
            {/* Background design accents */}
            <div className="absolute -bottom-8 -left-8 w-48 h-48 border-[6px] border-brand-secondary/5 rounded-full -z-10" />
            <div className="absolute -top-6 -right-6 w-36 h-36 bg-brand-primary/4 rounded-full blur-3xl -z-10" />
          </div>

        </div>

      </div>
    </section>
  );
}
