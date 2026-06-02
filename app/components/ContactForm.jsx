"use client";

import { useState, useRef, useEffect } from "react";
import { User, Phone, Mail, FileText, Send, CheckCircle2, ShieldAlert, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    testRequired: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const dropdownRef = useRef(null);

  const diagnosticDivisions = [
    "Biochemistry Department Inquiry",
    "Hematology Department Inquiry",
    "Clinical Pathology Inquiry",
    "Endocrinology & Hormones Division",
    "Complete Blood Count (CBC)",
    "Diabetes Panel (Glucose & HbA1c)",
    "Renal Profile (Kidney Health)",
    "Hepatic Profile (Liver Health)",
    "Lipid Panel (Cardiovascular Risk)",
    "Thyroid Panel (T3, T4, TSH)",
    "General Clinical Inquiries",
    "Doctor Reference Portal Request",
  ];

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSelectOption = (option) => {
    setFormData((prev) => ({ ...prev, testRequired: option }));
    setIsDropdownOpen(false);
    if (errors.testRequired) {
      setErrors((prev) => ({ ...prev, testRequired: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 3) {
      newErrors.name = "Please enter a valid patient name (at least 3 characters).";
    }
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.phone.trim() || !phoneRegex.test(formData.phone.replace(/[^0-9]/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit contact number.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email.trim() && !emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.testRequired) {
      newErrors.testRequired = "Please select the clinical department or profile required.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setShowSuccess(true);
        if (window.lenis) window.lenis.stop();
      } else {
        setSubmitError(data.error || "Failed to submit clinical intake. Please try again.");
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setSubmitError("A connection error occurred. Please verify your network and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeSuccessModal = () => {
    setShowSuccess(false);
    setSubmitError("");
    setFormData({
      name: "",
      phone: "",
      email: "",
      testRequired: "",
      message: "",
    });
    if (window.lenis) window.lenis.start();
  };

  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/5 text-brand-primary font-bold text-xs uppercase tracking-widest font-display">
            Clinical Intake & Inquiries
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-dark tracking-tight font-heading">
            Submit a Diagnostic Inquiry
          </h2>
          <p className="text-text-muted text-base font-sans font-light max-w-2xl mx-auto">
            Provide details below to schedule sample collection or request information regarding clinical testing protocols.
          </p>
        </div>

        {/* Diagnostic Intake Card */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-12 shadow-premium relative">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Name Field */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-xs font-bold text-text-dark uppercase tracking-wider">
                  Patient Full Name <span className="text-brand-green">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl border bg-slate-50 text-text-dark font-medium text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                      errors.name
                        ? "border-rose-300 focus:ring-rose-200"
                        : "border-slate-200 focus:border-brand-primary focus:ring-brand-primary/15"
                    }`}
                  />
                </div>
                {errors.name && (
                  <span className="text-[11px] text-rose-500 font-semibold flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> {errors.name}
                  </span>
                )}
              </div>

              {/* Phone Field */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="phone" className="text-xs font-bold text-text-dark uppercase tracking-wider">
                  Contact Phone Number <span className="text-brand-green">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="10-digit number"
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl border bg-slate-50 text-text-dark font-medium text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                      errors.phone
                        ? "border-rose-300 focus:ring-rose-200"
                        : "border-slate-200 focus:border-brand-primary focus:ring-brand-primary/15"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <span className="text-[11px] text-rose-500 font-semibold flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Email Field */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-xs font-bold text-text-dark uppercase tracking-wider">
                  Email Address <span className="text-text-muted text-[10px] font-medium">(Optional)</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl border bg-slate-50 text-text-dark font-medium text-sm focus:outline-none focus:bg-white focus:ring-2 transition-all ${
                      errors.email
                        ? "border-rose-300 focus:ring-rose-200"
                        : "border-slate-200 focus:border-brand-primary focus:ring-brand-primary/15"
                    }`}
                  />
                </div>
                {errors.email && (
                  <span className="text-[11px] text-rose-500 font-semibold flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> {errors.email}
                  </span>
                )}
              </div>

              {/* Custom Dropdown Selector */}
              <div className="flex flex-col space-y-2" ref={dropdownRef}>
                <label className="text-xs font-bold text-text-dark uppercase tracking-wider">
                  Required Clinical Division <span className="text-brand-green">*</span>
                </label>
                <div className="relative">
                  <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none z-10" />
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={`w-full pl-11 pr-10 py-3.5 rounded-xl border bg-slate-50 text-text-dark font-medium text-sm text-left focus:outline-none focus:bg-white focus:ring-2 transition-all flex items-center justify-between cursor-pointer ${
                      errors.testRequired
                        ? "border-rose-300 focus:ring-rose-200"
                        : "border-slate-200 focus:border-brand-primary focus:ring-brand-primary/15"
                    }`}
                  >
                    <span className={formData.testRequired ? "text-text-dark" : "text-text-muted"}>
                      {formData.testRequired || "Select clinical division"}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-text-muted transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
                  </button>
                  
                  {/* Dropdown Options List */}
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.15 }}
                        className="absolute z-50 left-0 w-full mt-2 rounded-xl bg-white border border-slate-200 shadow-premium max-h-60 overflow-y-auto py-1.5"
                      >
                        {diagnosticDivisions.map((option, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => handleSelectOption(option)}
                            className="w-full px-4 py-3 text-xs font-semibold text-text-dark hover:bg-brand-primary/5 hover:text-brand-primary flex items-center justify-between text-left transition-colors cursor-pointer"
                          >
                            <span>{option}</span>
                            {formData.testRequired === option && (
                              <Check className="w-4 h-4 text-brand-primary flex-shrink-0" />
                            )}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {errors.testRequired && (
                  <span className="text-[11px] text-rose-500 font-semibold flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" /> {errors.testRequired}
                  </span>
                )}
              </div>
            </div>

            {/* Message Field */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="message" className="text-xs font-bold text-text-dark uppercase tracking-wider">
                Clinical Details or Requirements <span className="text-text-muted text-[10px] font-medium">(Optional)</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                rows="4"
                onChange={handleInputChange}
                placeholder="Indicate clinical indications, referring physician, or home collection location..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-text-dark font-medium text-sm focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 transition-all"
              />
            </div>

            {/* Error Message Display */}
            {submitError && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 text-rose-800 text-xs font-semibold flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-bold text-rose-900 mb-0.5">Submission Failed</p>
                  <p className="font-medium text-rose-700 leading-relaxed">{submitError}</p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-brand-primary text-white font-extrabold text-sm shadow-premium hover:bg-brand-primary/95 hover:shadow-lg hover:-translate-y-0.5 disabled:bg-slate-350 disabled:shadow-none disabled:-translate-y-0 cursor-pointer flex items-center justify-center gap-2 transition-all duration-300"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    Submitting Intake...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Intake Form
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Success Modal Overlay */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-100 bg-black/50 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-3xl p-8 max-w-md w-full border border-slate-100 shadow-2xl text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-text-dark font-display">
                    Clinical Intake Received
                  </h3>
                  <p className="text-xs text-text-muted font-sans leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. Your inquiry for <strong>{formData.testRequired}</strong> has been logged.
                  </p>
                  <p className="text-xs text-text-muted font-sans leading-relaxed">
                    Our diagnostic team will review your requirements and reach out to you at <strong>{formData.phone}</strong> to confirm the workflow schedule.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={closeSuccessModal}
                    className="w-full py-3 rounded-xl bg-brand-primary text-white font-bold text-xs shadow-md hover:bg-brand-primary/95 transition-all"
                  >
                    Close & Return
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
