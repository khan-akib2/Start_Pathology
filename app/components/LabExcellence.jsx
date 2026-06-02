"use client";

import Image from "next/image";
import { ShieldCheck, Cpu, Clipboard, Users2 } from "lucide-react";

export default function LabExcellence() {
  const excellenceItems = [
    {
      title: "Advanced Lab Automation",
      desc: "Our biochemistry and immunology tests are processed using closed, fully automated diagnostic systems. This technology significantly minimizes human handling, preventing sample contamination and reducing analytical error rates.",
      icon: Cpu,
      meta: "Automated Diagnostics",
    },
    {
      title: "Rigorous Pathologist Oversight",
      desc: "Every clinical finding is verified by qualified medical pathologists. We don't just rely on automated printouts; our directors examine critical results manually to guarantee clinical accuracy before signing off.",
      icon: Users2,
      meta: "Clinical Validation",
    },
    {
      title: "Quality Standards Compliance",
      desc: "We adhere strictly to NABL compliance guidelines and ISO laboratory benchmarks. Daily controls, periodic calibration tests, and blind-sample testing are routinely executed to keep our testing metrics accurate.",
      icon: ShieldCheck,
      meta: "NABL Guidelines",
    },
    {
      title: "Precision Sample Tracking",
      desc: "From the moment a blood or urine sample is collected, it is assigned a barcode linked to the patient ID. This tracking protocol ensures complete sample security and eliminates mix-ups throughout the workflow.",
      icon: Clipboard,
      meta: "100% Secure Flow",
    },
  ];

  return (
    <section id="excellence" className="py-32 bg-slate-50 bg-grid-pattern border-y border-slate-100 overflow-hidden relative">
      {/* Decorative Orbs */}
      <div className="absolute bottom-10 right-[-10%] w-96 h-96 bg-brand-secondary/3 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/5 text-brand-primary font-bold text-xs uppercase tracking-widest font-display">
            Laboratory Excellence
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-dark tracking-tight font-heading">
            Maintaining the Highest Clinical Benchmarks
          </h2>
          <p className="text-text-muted text-base font-sans font-light leading-relaxed">
            Star Pathology Laboratory operates under strict scientific standards, combining automated processing units with expert pathology validation to ensure accurate reports.
          </p>
        </div>

        {/* Feature Grid with alternating graphic layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual details / Magazine image layout */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-8 relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border-[12px] border-white shadow-premium z-10 bg-slate-100">
                <Image
                  src="/images/hero_laboratory.png"
                  alt="Modern clinical facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
              <div className="col-span-4 relative aspect-[1/2] rounded-[2rem] overflow-hidden border-[8px] border-white shadow-premium flex items-end bg-slate-100 mt-12 z-20">
                <Image
                  src="/images/about_diagnostics.png"
                  alt="Automated diagnostic analyzer"
                  fill
                  sizes="(max-width: 1024px) 100vw, 200px"
                  className="object-cover object-left"
                />
              </div>
            </div>
            
            {/* Visual float badge */}
            <div className="absolute top-10 -right-4 z-30 glass-panel p-5 rounded-2xl max-w-[200px] border border-slate-200/80 shadow-premium">
              <span className="block text-2xl font-extrabold text-brand-green font-heading">100%</span>
              <span className="block text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1">
                Sterile single-use vacuum systems
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Checklist */}
          <div className="lg:col-span-6 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {excellenceItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="space-y-4 p-5 bg-white border border-slate-100 rounded-2xl shadow-premium hover:border-brand-primary/20 hover:shadow-lg transition-all duration-300">
                    <div className="inline-flex items-center gap-2 text-[10px] font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/5 px-2.5 py-1 rounded border border-brand-primary/10">
                      <Icon className="w-3.5 h-3.5" />
                      {item.meta}
                    </div>
                    <h3 className="text-lg font-extrabold text-text-dark font-heading">
                      {item.title}
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed font-sans font-light">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
