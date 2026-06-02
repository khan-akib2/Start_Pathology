"use client";

import { Microscope, Droplet, Layers, HelpCircle, Check } from "lucide-react";

export default function Services() {
  const departments = [
    {
      id: "biochem",
      title: "Clinical Biochemistry",
      icon: Layers,
      accent: "border-t-4 border-t-brand-primary",
      desc: "Chemical testing of body fluids including glucose profiles, kidney markers, liver enzymes, lipids, and electrolyte balances using closed, fully automated diagnostic systems.",
      details: ["HbA1c & Glycated Hemoglobin", "Renal Profiles (KFT)", "Hepatic Profiles (LFT)", "Cardio Lipid Metrics"],
    },
    {
      id: "hematology",
      title: "Hematology & Coagulation",
      icon: Droplet,
      accent: "border-t-4 border-t-brand-secondary",
      desc: "Cellular screening including Complete Blood Counts (CBC), peripheral smear examinations, and coagulation profiles to identify anemias, infections, and clotting disorders.",
      details: ["Hemogram Evaluation", "Differential White Counts", "Platelet Parameters", "Blood Smear Studies"],
    },
    {
      id: "pathology",
      title: "Clinical Pathology",
      icon: Microscope,
      accent: "border-t-4 border-t-brand-green",
      desc: "Physical, chemical, and microscopic examinations of urine and clinical specimens to check metabolic profiles, urinary tract health, and cellular sediments.",
      details: ["Urine Routine Analysis", "Microscopic Evaluations", "Specific Gravity & pH", "Sediment Identifications"],
    },
    {
      id: "specialized",
      title: "Specialized Immunology & Hormones",
      icon: HelpCircle,
      accent: "border-t-4 border-t-slate-800",
      desc: "Advanced assay testing covering endocrine hormones, vitamin panels (B12, D3), thyroid parameters, and immunological markers verified by MD pathologists.",
      details: ["Thyroid Panels (T3, T4, TSH)", "Vitamin D3 & B12 Assays", "Hormonal Assays", "Serum Proteins Profiles"],
    },
  ];

  const handleInquireDept = (deptName) => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const testInput = document.getElementById("testRequired");
      if (testInput) {
        testInput.value = `Inquiry: ${deptName}`;
        // Trigger select state update (using standard element focus and change dispatch)
        const event = new Event("change", { bubbles: true });
        testInput.dispatchEvent(event);
      }
      
      if (window.lenis) {
        window.lenis.scrollTo(contactSection, { offset: -80 });
      } else {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section id="services" className="py-32 bg-white bg-grid-pattern relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/3 left-[-15%] w-[500px] h-[500px] bg-brand-primary/2 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/5 text-brand-primary font-bold text-xs uppercase tracking-widest font-display">
            Laboratory Departments
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-dark tracking-tight font-heading">
            Accredited Clinical Testing Specialties
          </h2>
          <p className="text-text-muted text-base font-sans font-light leading-relaxed">
            Star Pathology Laboratory processes a comprehensive spectrum of diagnostic panels across specialized clinical divisions, operating under strict control standards.
          </p>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {departments.map((dept) => {
            const Icon = dept.icon;
            return (
              <div
                key={dept.id}
                className={`bg-white border border-slate-100 rounded-3xl p-8 shadow-premium shadow-premium-hover flex flex-col justify-between relative overflow-hidden ${dept.accent}`}
              >
                <div className="space-y-6">
                  {/* Top Row: Icon & Brand */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 text-brand-primary flex items-center justify-center border border-brand-primary/10 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[9px] font-bold text-brand-green uppercase bg-brand-green/5 px-2.5 py-1 rounded tracking-wider font-display border border-brand-green/10 shadow-sm">
                      MD Pathologist Supervised
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-text-dark font-heading">
                      {dept.title}
                    </h3>
                    <p className="text-text-muted text-xs leading-relaxed font-sans font-light">
                      {dept.desc}
                    </p>
                  </div>

                  {/* Diagnostic details */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-[10px] font-bold text-text-dark uppercase tracking-wider">
                      Key Diagnostic Parameters:
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {dept.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-text-muted text-xs font-sans font-light">
                          <Check className="w-3.5 h-3.5 text-brand-green flex-shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-8 mt-8 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] text-text-muted font-bold uppercase tracking-widest font-sans font-medium">
                    NABL Standard Protocols
                  </span>
                  <button
                    onClick={() => handleInquireDept(dept.title)}
                    className="px-5 py-2.5 rounded-xl border border-slate-150 text-text-dark hover:border-brand-primary hover:text-brand-primary font-bold text-xs shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    Inquire Department
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
