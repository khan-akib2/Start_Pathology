"use client";

import { CalendarPlus, Droplet, Microscope, FileCheck } from "lucide-react";

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Book Test",
      desc: `Select your desired test panel online, call us at ${process.env.NEXT_PUBLIC_PHONE_NUMBER || "8097155142"}, or book directly at our center.`,
      icon: CalendarPlus,
    },
    {
      num: "02",
      title: "Sample Collection",
      desc: "Provide blood or urine samples under sterile conditions with disposable single-use needles.",
      icon: Droplet,
    },
    {
      num: "03",
      title: "Lab Analysis",
      desc: "Samples are barcode-tracked and analyzed using state-of-the-art diagnostic analyzer units.",
      icon: Microscope,
    },
    {
      num: "04",
      title: "Receive Report",
      desc: "Get digital PDF reports directly on WhatsApp/Email within 12-24 hours, or collect printed copies.",
      icon: FileCheck,
    },
  ];

  return (
    <section id="process" className="py-20 bg-slate-50 border-y border-border-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary font-bold text-xs uppercase tracking-wider">
            Diagnostic Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-dark tracking-tight font-display">
            How It Works: Simple & Secure
          </h2>
          <p className="text-text-muted text-base font-sans leading-relaxed">
            We have streamlined our laboratory testing stages to make the entire diagnostic cycle convenient, safe, and stress-free.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-brand-primary/20 via-brand-green/20 to-brand-primary/20 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center group">
                  {/* Circle Icon Container */}
                  <div className="relative w-22 h-22 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center shadow-md group-hover:border-brand-primary group-hover:shadow-lg transition-all duration-300">
                    <div className="w-18 h-18 rounded-full bg-slate-50 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                      <Icon className="w-8 h-8" />
                    </div>
                    {/* Badge Step Number */}
                    <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-brand-green text-white text-[11px] font-bold flex items-center justify-center shadow">
                      {step.num}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-lg font-extrabold text-text-dark font-display mt-6 mb-2 group-hover:text-brand-primary transition-colors duration-200">
                    {step.title}
                  </h3>
                  <p className="text-text-muted text-xs leading-relaxed font-sans max-w-[260px]">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
