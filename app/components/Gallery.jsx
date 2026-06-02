"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ["All", "Laboratory", "Equipment", "Facility"];

  const galleryItems = [
    {
      id: 1,
      title: "Advanced Chemistry Analyzer",
      category: "Equipment",
      src: "/images/about_diagnostics.png",
      desc: "Fully automated, high-throughput pathology testing analyzer.",
    },
    {
      id: 2,
      title: "Clinical Testing Area",
      category: "Laboratory",
      src: "/images/hero_laboratory.png",
      desc: "Sterile diagnostics workstation operated by pathology specialists.",
    },
    {
      id: 3,
      title: "Hygienic Reception Lobby",
      category: "Facility",
      src: "/images/gallery_facility.png",
      desc: "Warm and professional waiting area designed for patient comfort.",
    },
    {
      id: 4,
      title: "Hematology Lab Section",
      category: "Laboratory",
      src: "/images/hero_laboratory.png",
      desc: "Where Complete Blood Counts (CBC) and blood smears are evaluated.",
    },
    {
      id: 5,
      title: "Precision Diagnostic Units",
      category: "Equipment",
      src: "/images/about_diagnostics.png",
      desc: "Modern diagnostic equipment ensuring chemical and endocrine test accuracy.",
    },
    {
      id: 6,
      title: "Sterile Facility Corridors",
      category: "Facility",
      src: "/images/gallery_facility.png",
      desc: "Clinically monitored spaces ensuring sanitization standards are met.",
    },
  ];

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    if (window.lenis) window.lenis.stop(); // Stop page scrolling when lightbox is open
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    if (window.lenis) window.lenis.start(); // Resume page scrolling
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green font-bold text-xs uppercase tracking-wider">
            Our Facility Gallery
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-dark tracking-tight font-display">
            A Glimpse Inside Star Pathology Laboratory
          </h2>
          <p className="text-text-muted text-base font-sans leading-relaxed">
            Take a visual tour of our clean, clinical testing setups, advanced diagnostic machinery, and hygienic facility rooms.
          </p>
        </div>

        {/* Category Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              suppressHydrationWarning={true}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                activeCategory === category
                  ? "bg-brand-primary text-white shadow-md shadow-brand-primary/10"
                  : "bg-slate-50 border border-slate-100 text-text-muted hover:border-brand-primary/20 hover:text-brand-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-100 shadow-sm cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <div className="text-white space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-sm flex items-center gap-1.5">
                      {item.title}
                      <Eye className="w-4 h-4 text-white/80" />
                    </h4>
                    <p className="text-[10px] text-slate-300 leading-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-100 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Controls */}
              <button
                onClick={prevSlide}
                className="absolute left-4 p-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 p-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Main Image Container */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10"
              >
                <Image
                  src={filteredItems[lightboxIndex].src}
                  alt={filteredItems[lightboxIndex].title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />

                {/* Caption Bar */}
                <div className="absolute bottom-0 left-0 w-full bg-black/60 backdrop-blur-sm p-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  <h3 className="text-base font-extrabold font-display">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    {filteredItems[lightboxIndex].desc}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
