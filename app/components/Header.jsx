"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";

export default function Header() {
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER || "8097155142";
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Excellence", href: "/excellence" },
    { name: "Specialties", href: "/services" },
    { name: "Facility", href: "/facility" },
    { name: "Location", href: "/location" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-brand-primary/10 py-3"
            : "bg-white/85 backdrop-blur-sm border-border-light py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center group focus:outline-none"
            >
              <div className="relative w-40 h-9 sm:w-44 sm:h-10 transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src="/images/logo.svg"
                  alt="Star Pathology Laboratory Logo"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${
                    pathname === item.href
                      ? "text-brand-primary"
                      : "text-text-muted hover:text-brand-primary"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-5">
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-2 text-text-dark hover:text-brand-primary font-semibold text-sm transition-colors duration-200"
              >
                <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-text-muted font-bold uppercase tracking-wider">Call Lab Desk</span>
                  <span className="text-xs font-bold tracking-tight">{phone}</span>
                </div>
              </a>
              <Link
                href="/location"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand-primary text-white font-bold text-xs shadow-premium hover:bg-brand-primary/95 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                Clinical Inquiry
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden p-2 rounded-xl text-text-dark hover:bg-slate-100 transition-colors focus:outline-none"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Drawer Container */}
      <div
        className={`fixed top-0 right-0 w-80 h-full bg-white z-55 shadow-2xl transition-transform duration-300 ease-out lg:hidden flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border-light">
          <div className="relative w-36 h-8">
            <Image
              src="/images/logo.svg"
              alt="Star Pathology Laboratory Logo"
              fill
              className="object-contain"
            />
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-text-dark hover:bg-slate-100 transition-colors focus:outline-none"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-5 py-6 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`block text-sm font-bold uppercase tracking-wider ${
                pathname === item.href ? "text-brand-primary" : "text-text-dark hover:text-brand-primary"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-5 border-t border-border-light bg-slate-50 space-y-4">
          <a
            href={`tel:${phone}`}
            className="flex items-center gap-3 w-full p-3 rounded-xl bg-white border border-border-light hover:border-brand-primary transition-colors"
          >
            <div className="p-2 rounded-lg bg-brand-primary/10 text-brand-primary">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] text-text-muted font-bold uppercase tracking-wider">Click to Call</span>
              <span className="text-xs font-bold text-text-dark">{phone}</span>
            </div>
          </a>
          <Link
            href="/location"
            onClick={() => setIsOpen(false)}
            className="block text-center w-full py-3 rounded-xl bg-brand-primary text-white font-bold text-xs shadow-md hover:bg-brand-primary/95 transition-colors"
          >
            Clinical Inquiry
          </Link>
        </div>
      </div>
    </>
  );
}
