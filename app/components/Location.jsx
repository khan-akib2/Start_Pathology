"use client";

import { MapPin, Phone, Mail, Navigation, Clock } from "lucide-react";

export default function Location() {
  const address = process.env.NEXT_PUBLIC_LAB_ADDRESS || "Shop No. 2, Jay Yogeshwar Niwas, Ekta Colony, Shil-Diva Road, Shilphata, Maharashtra 400612";
  const phone = process.env.NEXT_PUBLIC_PHONE_NUMBER || "8097155142";
  const email = process.env.NEXT_PUBLIC_EMAIL_ADDRESS || "support.starpathology@gmail.com";
  const owner = process.env.NEXT_PUBLIC_OWNER_NAME || "Zaid Siddiqui";
  const mapQuery = encodeURIComponent(`Star Pathology Laboratory ${address}`);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

  return (
    <section id="location" className="py-20 bg-slate-50 border-y border-brand-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/5 text-brand-primary font-bold text-xs uppercase tracking-widest font-display">
            Our Location
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-dark tracking-tight font-heading">
            Find Us in Shilphata
          </h2>
          <p className="text-text-muted text-base font-sans font-light leading-relaxed">
            Star Pathology Laboratory is easily accessible for residents of Shilphata, Diva, and surrounding regions. Visit us for prompt, hygienic sample checkups.
          </p>
        </div>

        {/* Location Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details & Info */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-100 p-8 shadow-premium flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {/* Address detail */}
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-2xl bg-brand-primary/5 text-brand-primary mt-1 flex-shrink-0 border border-brand-primary/10">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">
                    Laboratory Address
                  </span>
                  <p className="text-text-dark font-bold text-sm leading-relaxed">
                    {address.split(',').slice(0, 3).join(',')},<br />
                    {address.split(',').slice(3).join(',')}
                  </p>
                </div>
              </div>

              {/* Timing detail */}
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-2xl bg-brand-green/5 text-brand-green mt-1 flex-shrink-0 border border-brand-green/10">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">
                    Operating Hours
                  </span>
                  <p className="text-text-dark font-bold text-sm">
                    Monday – Saturday: 8:00 AM – 10:00 PM<br />
                    Sunday: 8:00 AM – 2:00 PM
                  </p>
                </div>
              </div>

              {/* Lab Ownership info */}
              <div className="flex gap-4 items-start">
                <div className="p-3 rounded-2xl bg-slate-50 text-text-dark mt-1 flex-shrink-0 border border-slate-100">
                  <span className="text-sm font-black">ZS</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">
                    Laboratory Director
                  </span>
                  <p className="text-text-dark font-bold text-sm">
                    {owner}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Actions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-slate-100">
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-primary text-white font-bold text-xs shadow hover:bg-brand-primary/95 transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                Call Laboratory
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-green text-white font-bold text-xs shadow hover:bg-brand-green/95 transition-all duration-200"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href={`mailto:${email}`}
                className="col-span-1 sm:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-150 text-text-dark font-bold text-xs hover:border-brand-primary hover:text-brand-primary transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
                {email}
              </a>
            </div>
          </div>

          {/* Embedded Google Map Frame */}
          <div className="lg:col-span-7 relative min-h-[350px] rounded-3xl overflow-hidden border-8 border-white shadow-premium">
            <iframe
              src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Star Pathology Laboratory Shilphata Location"
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
