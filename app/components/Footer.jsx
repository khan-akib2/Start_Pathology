"use client";

import Link from "next/link";
import Image from "next/image";
import { Activity, Phone, Mail, MapPin, ExternalLink, ShieldCheck, HeartPulse } from "lucide-react";

export default function Footer() {
  const address = process.env.NEXT_PUBLIC_LAB_ADDRESS || "Shop No. 2, Jay Yogeshwar Niwas, Ekta Colony, Shil-Diva Road, Shilphata, Maharashtra 400612";
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER || "8097155142";
  const email = process.env.NEXT_PUBLIC_EMAIL_ADDRESS || "support.starpathology@gmail.com";
  const owner = process.env.NEXT_PUBLIC_OWNER_NAME || "Zaid Siddiqui";
  const currentYear = new Date().getFullYear();
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  return (
    <footer className="bg-white border-t border-slate-200">
      {/* Top Banner: Clinical Statement & Home Visit */}
      <div className="bg-brand-primary/5 py-5 border-b border-brand-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-text-dark font-sans">
            <ShieldCheck className="w-4.5 h-4.5 text-brand-primary" />
            <span>NABL Standards Compliant Pathology Diagnostic Facility | ISO Certified</span>
          </div>
          
          {/* Home Visit Highlight */}
          <div className="flex items-center gap-2.5 px-4 py-2 bg-brand-primary text-white rounded-xl text-xs font-extrabold shadow-sm uppercase tracking-wider animate-pulse">
            <HeartPulse className="w-4 h-4 animate-bounce" />
            <span>Home Visit Facility Available</span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              href="/"
              className="flex items-center group"
            >
              <div className="relative w-40 h-9 transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src="/images/logo.svg"
                  alt="Star Pathology Laboratory Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-text-muted text-xs leading-relaxed font-sans max-w-sm font-light">
              Providing premium diagnostic laboratory services, accurate blood screening profiles, and preventive healthcare checkups under direct pathologist oversight in Shilphata, Maharashtra.
            </p>
            {/* Owner Tag */}
            <div className="text-[11px] font-semibold text-text-dark bg-slate-50 border border-slate-100 rounded-xl p-3 inline-block">
              <span className="text-text-muted">Proprietor:</span> {owner}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-text-dark uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: "Home", target: "/" },
                { name: "About Us", target: "/about" },
                { name: "Excellence", target: "/excellence" },
                { name: "Specialties", target: "/services" },
                { name: "Facility Tour", target: "/facility" },
                { name: "Location & Intake", target: "/location" },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.target}
                    className="text-xs font-semibold text-text-muted hover:text-brand-primary transition-colors font-sans"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Specialties */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-text-dark uppercase tracking-wider">
              Specialties
            </h4>
            <ul className="space-y-2.5">
              {[
                "Clinical Biochemistry",
                "Hematology & Coagulation",
                "Clinical Pathology",
                "Specialized Immunology & Hormones",
              ].map((item, index) => (
                <li key={index} className="text-xs font-semibold text-text-muted font-sans hover:text-brand-primary transition-colors cursor-pointer">
                  <Link href="/services">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-text-dark uppercase tracking-wider">
              Contact & Hours
            </h4>
            <ul className="space-y-3.5">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-brand-primary mt-0.5 flex-shrink-0" />
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-text-dark hover:text-brand-primary leading-normal flex items-center gap-1.5"
                >
                  {address.split(',').slice(0, 3).join(',')}
                  <ExternalLink className="w-3 h-3 text-text-muted" />
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <a
                  href={`tel:${phone}`}
                  className="text-xs font-bold text-text-dark hover:text-brand-primary"
                >
                  {phone}
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="text-xs font-bold text-text-dark hover:text-brand-primary"
                >
                  {email}
                </a>
              </li>
              {/* Working Hours */}
              <li className="text-[10px] text-text-muted font-medium pt-2 border-t border-slate-100">
                <span className="font-bold text-text-dark block uppercase mb-1">Testing Hours:</span>
                Mon – Sat: 8:00 AM – 10:00 PM<br />
                Sunday: 8:00 AM – 2:00 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyrights */}
        <div className="pt-8 mt-12 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[10px] font-semibold text-text-muted font-sans font-light">
            © {currentYear} Star Pathology Laboratory. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/about"
              className="text-[10px] font-semibold text-text-muted hover:text-brand-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/location"
              className="text-[10px] font-semibold text-text-muted hover:text-brand-primary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
