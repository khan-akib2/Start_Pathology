"use client";

import { Activity, Clock, ShieldCheck, Heart } from "lucide-react";

export default function QualityCommitment() {
  const commitments = [
    {
      title: "Accurate Reporting Standards",
      desc: "We perform automated quality controls and run dual calibrations. Any abnormal diagnostic reading triggers an immediate secondary run and direct verification by our pathologists.",
      icon: ShieldCheck,
    },
    {
      title: "Modern Diagnostics Technology",
      desc: "Our facility is equipped with automated analyzer systems from top international healthcare manufacturers, ensuring stable, reproducible diagnostic results.",
      icon: Activity,
    },
    {
      title: "Timely Delivery Commitment",
      desc: "We understand that diagnostic delay causes anxiety. Most routine pathology reports are compiled, authorized, and sent directly to your WhatsApp and Email in under 12 hours.",
      icon: Clock,
    },
    {
      title: "Ethical Medical Practices",
      desc: "Star Pathology operates with complete transparency. We follow strict data-privacy regulations, ensuring patient reports are kept completely secure and shared only with authorized individuals.",
      icon: Heart,
    },
  ];

  return (
    <section id="quality" className="py-32 bg-slate-50 border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Bold Clinical Mission Statement */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/5 text-brand-primary font-bold text-xs uppercase tracking-widest font-display">
              Our Commitment
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-dark tracking-tight font-heading leading-[1.1]">
              A Pledge to<br />
              Scientific<br />
              <span className="text-brand-primary">Authenticity.</span>
            </h2>
            <p className="text-text-muted text-sm sm:text-base leading-relaxed font-sans font-light">
              We believe a pathology laboratory is a vital link in medical diagnostics. Because doctor consultations and treatments depend directly on test data, we maintain a complete commitment to accuracy and ethical medical standards.
            </p>
            <div className="h-1 w-16 bg-brand-primary rounded-full" />
          </div>

          {/* Right Column: Key Commitments Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              {commitments.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-white text-brand-primary border border-slate-100 flex items-center justify-center shadow-premium">
                      <Icon className="w-5 h-5" />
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
