"use client";

import Image from "next/image";
import { Award, Microscope, Heart } from "lucide-react";

export default function AboutUs() {
  const owner = process.env.NEXT_PUBLIC_OWNER_NAME || "Zaid Siddiqui";
  return (
    <section id="about" className="py-32 bg-white bg-grid-pattern relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-[-10%] w-96 h-96 bg-brand-primary/3 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-24">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/5 text-brand-primary font-bold text-xs uppercase tracking-widest font-display">
              About Star Pathology
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-dark tracking-tight font-heading leading-tight">
              A Healthcare Institution<br />
              <span className="text-brand-primary">Built on Absolute Integrity.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-text-muted text-sm sm:text-base leading-relaxed font-sans font-light">
              Star Pathology Laboratory is a dedicated diagnostics facility in Shilphata, Thane, designed to provide accurate pathological findings to help clinicians and patients make informed health choices.
            </p>
          </div>
        </div>

        {/* Magazine-style Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Image with Overlay */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] w-full rounded-[2.5rem] overflow-hidden border-[12px] border-white shadow-premium z-10 bg-slate-50">
              <Image
                src="/images/about_diagnostics.png"
                alt="High precision diagnostic testing equipment"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover object-center"
              />
            </div>
            {/* Visual accent blocks */}
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-8 -right-8 w-40 h-40 border border-slate-200/50 rounded-3xl -z-10" />
          </div>

          {/* Right Column: Narrative and Quotes */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <h3 className="text-2xl font-extrabold text-text-dark font-heading">
                Under Clinical Supervision
              </h3>
              <p className="text-text-muted text-sm sm:text-base leading-relaxed font-sans font-light">
                Directed by <strong>{owner}</strong>, Star Pathology Laboratory follows strict testing protocols that mirror global standards. We focus on clinical precision and validation, ensuring each sample is run through advanced automated systems and analyzed by qualified medical staff.
              </p>
              <p className="text-text-muted text-sm sm:text-base leading-relaxed font-sans font-light">
                Our facility in Shilphata is designed around hygiene and safety. From clinical sample collection to report dispatch, we integrate tracking technology to minimize human error and deliver verified diagnostic answers. A dedicated <strong>Home Visit Facility</strong> is available for patients seeking sample collection at their residence.
              </p>
            </div>

            {/* Editorial Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-150">
              <div className="space-y-3 p-4 bg-slate-50/50 rounded-2xl border border-slate-100/50 hover:border-brand-primary/20 hover:bg-white transition-all duration-300 shadow-premium">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 border border-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-text-dark text-xs uppercase tracking-wide font-heading">MD Verification</h4>
                <p className="text-[10px] text-text-muted leading-relaxed font-sans font-light">
                  All pathology reports are verified and signed by qualified pathologists.
                </p>
              </div>

              <div className="space-y-3 p-4 bg-slate-50/50 rounded-2xl border border-slate-100/50 hover:border-brand-primary/20 hover:bg-white transition-all duration-300 shadow-premium">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 border border-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <Microscope className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-text-dark text-xs uppercase tracking-wide font-heading">Automated Systems</h4>
                <p className="text-[10px] text-text-muted leading-relaxed font-sans font-light">
                  Fully closed analyzer units provide high precision biochemical tracking.
                </p>
              </div>

              <div className="space-y-3 p-4 bg-slate-50/50 rounded-2xl border border-slate-100/50 hover:border-brand-primary/20 hover:bg-white transition-all duration-300 shadow-premium">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/5 border border-brand-primary/10 flex items-center justify-center text-brand-primary">
                  <Heart className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-text-dark text-xs uppercase tracking-wide font-heading">Hygienic Flow</h4>
                <p className="text-[10px] text-text-muted leading-relaxed font-sans font-light">
                  Sterile single-use vacuum systems ensure safe and clean collection.
                </p>
              </div>
            </div>

            {/* Founder Quote */}
            <div className="p-6 rounded-2xl border-l-4 border-brand-primary bg-slate-50 shadow-premium border border-slate-100">
              <p className="text-xs italic text-text-muted font-sans leading-relaxed">
                "Diagnostics are the foundation of medical decision-making. Our mission at Star Pathology is to provide physicians and patients with clinical insights that are completely accurate, verified, and delivered on time."
              </p>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-8 h-8 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center font-extrabold text-[10px] border border-brand-primary/15">
                  ZS
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-text-dark font-display leading-none">{owner}</span>
                  <span className="text-[9px] text-text-muted font-medium mt-1">Laboratory Director & Founder</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
