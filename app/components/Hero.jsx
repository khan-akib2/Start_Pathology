"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Shield, Microscope, HeartPulse, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";

export default function Hero() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-heading-reveal",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out", stagger: 0.15 }
      );

      gsap.fromTo(
        ".hero-description-reveal",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.4, ease: "power3.out" }
      );

      gsap.fromTo(
        ".hero-cta-reveal",
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, delay: 0.6, ease: "back.out(1.2)", stagger: 0.15 }
      );

      gsap.fromTo(
        ".hero-floating-card",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.8, ease: "power3.out", stagger: 0.2 }
      );

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.1, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.6, ease: "power4.out" }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen pt-36 pb-24 flex items-center bg-bg-light bg-grid-pattern overflow-hidden"
    >
      {/* Dynamic Radial Glowing Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[650px] h-[650px] bg-gradient-to-br from-brand-primary/8 to-transparent rounded-full blur-[140px] -z-10" />
      <div className="absolute bottom-[-10%] left-[-15%] w-[550px] h-[550px] bg-gradient-to-tr from-brand-secondary/6 to-transparent rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Column 1: Typography Block */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="flex flex-wrap gap-3 items-center justify-center lg:justify-start">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-brand-primary/10 text-brand-primary text-xs font-bold uppercase tracking-widest font-display shadow-sm">
                <span className="w-2 h-2 rounded-full bg-brand-green animate-ping" />
                Accredited Diagnostics
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green text-xs font-extrabold uppercase tracking-widest font-display shadow-sm">
                <HeartPulse className="w-3.5 h-3.5 animate-bounce" />
                Home Visit Available
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-text-dark font-heading leading-[1.08] lg:max-w-xl">
              <span className="block hero-heading-reveal">Precision</span>
              <span className="block hero-heading-reveal">Diagnostics</span>
              <span className="block text-brand-primary hero-heading-reveal">Backed by Trust.</span>
            </h1>

            <p className="hero-description-reveal text-text-muted text-base sm:text-lg lg:text-xl font-sans max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Advanced pathology services delivering accurate results and dependable healthcare support for patients and physicians in Shilphata.
            </p>

            <div className="hero-cta-reveal flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                href="/location"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-brand-primary text-white font-bold text-sm shadow-glow shadow-glow-hover hover:-translate-y-0.5 transition-all duration-300"
              >
                Clinical Inquiry
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-2xl bg-white border border-border-light text-text-dark font-bold text-sm hover:border-brand-primary hover:text-brand-primary hover:-translate-y-0.5 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>

            {/* Bottom trust numbers */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-100 max-w-lg mx-auto lg:mx-0">
              <div>
                <span className="block text-3xl font-extrabold text-text-dark font-heading">99.9%</span>
                <span className="block text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1">Accuracy Index</span>
              </div>
              <div>
                <span className="block text-3xl font-extrabold text-text-dark font-heading">100%</span>
                <span className="block text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1">NABL Compliant</span>
              </div>
              <div>
                <span className="block text-3xl font-extrabold text-text-dark font-heading">12hr</span>
                <span className="block text-[10px] text-text-muted font-bold uppercase tracking-wider mt-1">Avg Report TAT</span>
              </div>
            </div>
          </div>

          {/* Column 2: Large Premium Image Showcase */}
          <div className="lg:col-span-6 relative flex justify-center items-center">
            
            {/* Background design accents */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-radial from-brand-primary/5 to-transparent pointer-events-none blur-3xl -z-10" />

            {/* Image Container with Luxury Mask Border */}
            <div className="relative w-full max-w-[500px] aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-[16px] border-white z-10 bg-slate-100">
              <div ref={imageRef} className="w-full h-full relative">
                <Image
                  src="/images/hero_laboratory.png"
                  alt="Clinical laboratory work"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Glassmorphic Medical Cards */}
            {/* Card 1: Diagnostic Equipment */}
            <div className="hero-floating-card absolute top-12 -left-8 sm:-left-12 z-20 glass-panel px-5 py-4 rounded-2xl flex items-center gap-3 shadow-premium border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center border border-brand-primary/15">
                <Microscope className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-text-dark font-heading">Fully Automated</span>
                <span className="block text-[10px] text-text-muted font-medium font-sans">Lab Analyzers</span>
              </div>
            </div>

            {/* Card 2: Pathologist Certification */}
            <div className="hero-floating-card absolute bottom-16 -right-6 sm:-right-8 z-20 glass-panel px-5 py-4 rounded-2xl flex items-center gap-3 shadow-premium border border-slate-200/80">
              <div className="w-10 h-10 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center border border-brand-green/15">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-bold text-text-dark font-heading">MD Pathologists</span>
                <span className="block text-[10px] text-text-muted font-medium font-sans">Report Verification</span>
              </div>
            </div>

            {/* Background design elements */}
            <div className="absolute -bottom-8 -left-8 w-48 h-48 border-[8px] border-brand-primary/5 rounded-full -z-1" />
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand-secondary/5 rounded-full blur-xl -z-1" />
          </div>

        </div>
      </div>
    </section>
  );
}
