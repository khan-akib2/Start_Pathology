"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { 
  Phone, 
  Mail, 
  User, 
  Activity, 
  FileText, 
  Check, 
  Clock, 
  X, 
  Send, 
  ArrowLeft, 
  CheckCircle2, 
  Loader2, 
  ExternalLink,
  PhoneCall,
  AlertTriangle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Helper function to generate default message templates for Star Pathology
function getMessageTemplate(status, name, testRequired) {
  const cleanName = name || "Patient";
  const cleanTest = testRequired || "Diagnostic Test";

  switch (status) {
    case "confirmed":
      return `Dear ${cleanName},

We are pleased to confirm your diagnostic intake booking at Star Pathology Laboratory for ${cleanTest}.

Our clinical technician will visit you for sample collection at your preferred time. 

Important Preparation Instructions:
1. Please ensure you are fasting for 12 hours prior to the sample collection if biochemistry profiles (such as blood sugar or lipid profile) are required.
2. Keep your doctor's prescription ready if applicable.

If you need to change your collection time or have questions, please feel free to call our desk at 8097155142.

Best regards,
Chief Pharmacist
Star Pathology Laboratory`;

    case "delayed":
      return `Dear ${cleanName},

Thank you for booking your diagnostic appointment with Star Pathology Laboratory for ${cleanTest}.

We are currently reviewing your booking details. We noticed an issue with the scheduling parameters or technician coverage for your location. 

To help us schedule the technician visit at a suitable time, please call our support desk at 8097155142 at your earliest convenience to finalize your appointment, or reply to this update.

Best regards,
Support Team
Star Pathology Laboratory`;

    case "declined":
      return `Dear ${cleanName},

Thank you for choosing Star Pathology Laboratory.

Regarding your clinical intake request for ${cleanTest}, we regret to inform you that we are unable to schedule this appointment at this time due to technician schedule limits or service area logistical constraints.

If you have already paid or would like to request alternative scheduling, please call our support desk at 8097155142. We apologize for any inconvenience.

Best regards,
Support Team
Star Pathology Laboratory`;

    default:
      return "";
  }
}

function RespondContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Extract query parameters
  const id = searchParams.get("id") || "";
  const name = searchParams.get("name") || "";
  const email = searchParams.get("email") || "";
  const phone = searchParams.get("phone") || "";
  const testRequired = searchParams.get("testRequired") || searchParams.get("product") || "Clinical Diagnostic Test";
  const originalMessage = searchParams.get("message") || "";
  const initialStatus = searchParams.get("status") || "confirmed";

  // Map "confirmed", "delayed" (reschedule), "declined" to backend statuses
  // Backend statuses are: "Confirmed", "Issue" (for delayed/reschedule)
  const getBackendStatus = (s) => {
    if (s === "confirmed") return "Confirmed";
    return "Issue"; // Map delayed & declined to "Issue" (or custom status if database supports, database has Pending, Confirmed, Issue)
  };

  // State management
  const [status, setStatus] = useState(initialStatus);
  const [customMessage, setCustomMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [sendError, setSendError] = useState("");

  // Initialize status on load
  useEffect(() => {
    if (initialStatus) {
      setStatus(initialStatus);
    }
  }, [initialStatus]);

  // Set template message when status, name, or testRequired changes
  useEffect(() => {
    setCustomMessage(getMessageTemplate(status, name, testRequired));
  }, [status, name, testRequired]);

  // Generate WhatsApp message URL
  const getWhatsAppUrl = () => {
    let cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length === 10) {
      cleanPhone = "91" + cleanPhone;
    } else if (cleanPhone.length === 11 && cleanPhone.startsWith("0")) {
      cleanPhone = "91" + cleanPhone.slice(1);
    }

    const encodedMsg = encodeURIComponent(customMessage);
    return `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
  };

  // Submit response via Email API
  const handleSendEmail = async () => {
    if (!id) {
      setSendError("Missing submission ID. Cannot update record.");
      return;
    }

    setIsSending(true);
    setSendError("");
    setSendSuccess(false);

    try {
      const response = await fetch(`/api/submissions/${id}/respond`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: getBackendStatus(status),
          note: customMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update intake status and email patient.");
      }

      setSendSuccess(true);
    } catch (err) {
      console.error("Error sending response email:", err);
      setSendError(err.message || "An unexpected network error occurred.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 bg-grid-pattern text-slate-800 flex flex-col font-sans relative">
      
      {/* Premium Header */}
      <header className="bg-white border-b border-slate-200/80 py-5 px-6 sm:px-12 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.push("/")}
            className="p-2.5 rounded-xl border border-slate-200 hover:border-brand-primary text-slate-500 hover:text-brand-primary hover:bg-slate-50 transition-all cursor-pointer"
            title="Back to Homepage"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="text-lg font-heading font-black tracking-wider text-brand-primary uppercase">
              STAR PATHOLOGY
            </h1>
            <span className="text-[9px] uppercase tracking-widest text-text-muted font-bold block">
              Clinical Intake Admin Response Console
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-xl">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-700">SYSTEM ONLINE</span>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 lg:p-12 relative z-10 grid lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Patient Profile Overview */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between h-full relative shadow-premium">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-primary rounded-t-3xl" />

            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-brand-primary font-bold block">INTAKE PROFILE</span>
                <h2 className="text-xl font-heading font-black uppercase text-text-dark tracking-tight">
                  Patient Booking Details
                </h2>
              </div>

              {/* Patient Fields Grid */}
              <div className="space-y-4 text-sm">
                
                {/* Patient Name */}
                <div className="flex items-start gap-3.5 p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                  <User size={18} className="text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[9px] text-text-muted uppercase font-bold tracking-wider">Patient Name</span>
                    <span className="font-extrabold text-text-dark text-base">{name || "Patient Intake"}</span>
                  </div>
                </div>

                {/* Division Required */}
                <div className="flex items-start gap-3.5 p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                  <Activity size={18} className="text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[9px] text-text-muted uppercase font-bold tracking-wider">Diagnostic Division</span>
                    <span className="font-bold text-brand-primary uppercase text-sm">{testRequired}</span>
                  </div>
                </div>

                {/* Contact Phone */}
                {phone ? (
                  <a 
                    href={`tel:${phone}`}
                    className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 hover:border-brand-primary/45 rounded-2xl transition-all group"
                  >
                    <div className="flex items-start gap-3.5">
                      <Phone size={18} className="text-brand-primary shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[9px] text-text-muted uppercase font-bold tracking-wider">Contact Number</span>
                        <span className="font-bold text-text-dark group-hover:text-brand-primary transition-colors">{phone}</span>
                      </div>
                    </div>
                    <PhoneCall size={14} className="text-text-muted group-hover:text-brand-primary transition-colors" />
                  </a>
                ) : (
                  <div className="flex items-start gap-3.5 p-4 bg-rose-50 border border-rose-100 rounded-2xl">
                    <Phone size={18} className="text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[9px] text-rose-500 uppercase font-bold tracking-wider">Contact Number</span>
                      <span className="font-bold text-rose-600">Not provided</span>
                    </div>
                  </div>
                )}

                {/* Patient Email */}
                {email ? (
                  <a 
                    href={`mailto:${email}`}
                    className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 hover:border-brand-primary/45 rounded-2xl transition-all group"
                  >
                    <div className="flex items-start gap-3.5">
                      <Mail size={18} className="text-brand-primary shrink-0 mt-0.5" />
                      <div>
                        <span className="block text-[9px] text-text-muted uppercase font-bold tracking-wider">Email Address</span>
                        <span className="font-semibold text-text-dark group-hover:text-brand-primary transition-colors">{email}</span>
                      </div>
                    </div>
                    <ExternalLink size={14} className="text-text-muted group-hover:text-brand-primary transition-colors" />
                  </a>
                ) : (
                  <div className="flex items-start gap-3.5 p-4 bg-amber-50 border border-amber-100 rounded-2xl">
                    <Mail size={18} className="text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[9px] text-amber-600 uppercase font-bold tracking-wider">Email Address</span>
                      <span className="font-bold text-amber-600">No email provided</span>
                    </div>
                  </div>
                )}

                {/* Patient Specifications */}
                <div className="space-y-1.5 pt-2">
                  <span className="block text-[9px] text-text-muted uppercase font-bold tracking-wider">
                    Patient Instructions / Address Details
                  </span>
                  <div className="bg-slate-50 border border-slate-150 p-4 max-h-[160px] overflow-y-auto text-xs text-slate-600 rounded-2xl leading-relaxed font-mono whitespace-pre-wrap">
                    {originalMessage || "No additional instructions or address specified."}
                  </div>
                </div>

              </div>
            </div>

            {/* Exit Console Button */}
            <button
              onClick={() => router.push("/")}
              className="mt-8 w-full border border-slate-200 hover:border-slate-350 bg-transparent text-text-muted hover:text-text-dark py-3.5 rounded-2xl text-xs uppercase font-extrabold tracking-wider transition-all cursor-pointer hover:bg-slate-50"
            >
              Exit Response Console
            </button>
          </div>
        </div>

        {/* Right Column: Dynamic response text and channels */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between relative shadow-premium">
            <div className="space-y-6">
              
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-brand-primary font-bold block">NOTIFICATION CENTER</span>
                <h2 className="text-xl font-heading font-black uppercase text-text-dark tracking-tight">
                  Draft & Dispatch Message
                </h2>
              </div>

              {/* Status Tabs */}
              <div className="space-y-2">
                <label className="block text-[9px] uppercase font-bold tracking-wider text-text-muted">
                  Select Action Status
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {/* Confirm */}
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("confirmed");
                      setSendSuccess(false);
                    }}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3.5 px-2 border rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      status === "confirmed"
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/15"
                        : "bg-transparent border-slate-200 text-text-muted hover:text-text-dark hover:border-slate-300"
                    }`}
                  >
                    <Check size={14} />
                    <span>Confirm</span>
                  </button>

                  {/* Reschedule */}
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("delayed");
                      setSendSuccess(false);
                    }}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3.5 px-2 border rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      status === "delayed"
                        ? "bg-amber-600 border-amber-600 text-white shadow-lg shadow-amber-600/15"
                        : "bg-transparent border-slate-200 text-text-muted hover:text-text-dark hover:border-slate-300"
                    }`}
                  >
                    <Clock size={14} />
                    <span>Reschedule</span>
                  </button>

                  {/* Decline */}
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("declined");
                      setSendSuccess(false);
                    }}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3.5 px-2 border rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      status === "declined"
                        ? "bg-slate-700 border-slate-700 text-white shadow-lg shadow-slate-700/15"
                        : "bg-transparent border-slate-200 text-text-muted hover:text-text-dark hover:border-slate-300"
                    }`}
                  >
                    <X size={14} />
                    <span>Decline</span>
                  </button>
                </div>
              </div>

              {/* Message writing Area */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="customMessage" className="block text-[9px] uppercase font-bold tracking-wider text-text-muted">
                    Text Writing Area (Personalized Client Message)
                  </label>
                  <span className="text-[9px] text-brand-primary uppercase font-bold">
                    Live Template Auto-fill
                  </span>
                </div>
                
                <textarea
                  id="customMessage"
                  name="customMessage"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  rows={10}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 rounded-2xl px-4 py-3.5 text-sm text-text-dark focus:outline-none resize-none font-sans leading-relaxed transition-all"
                  placeholder="Draft your message to the patient here..."
                />
              </div>

              {/* Status Feedbacks */}
              <AnimatePresence mode="wait">
                {sendSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl flex items-start gap-3"
                  >
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-600" />
                    <div>
                      <h4 className="font-extrabold text-xs uppercase tracking-wider">EMAIL DISPATCHED SUCCESSFULLY</h4>
                      <p className="text-[11px] text-emerald-700 mt-1 leading-normal">
                        A beautifully formatted clinical {status} message has been sent to <strong>{email}</strong> via Brevo SMTP server, and the database status has been updated.
                      </p>
                    </div>
                  </motion.div>
                )}

                {sendError && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-rose-50 border border-rose-100 text-rose-800 rounded-2xl flex items-start gap-3"
                  >
                    <AlertTriangle size={18} className="shrink-0 mt-0.5 text-rose-600" />
                    <div>
                      <h4 className="font-extrabold text-xs uppercase tracking-wider">DISPATCH FAILURE</h4>
                      <p className="text-[11px] text-rose-700 mt-1 leading-normal">{sendError}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

            {/* Response Dispatch Channels */}
            <div className="mt-8 pt-6 border-t border-slate-150 space-y-3">
              <span className="block text-[9px] uppercase font-bold tracking-wider text-text-muted">
                DISPATCH CHANNELS
              </span>
              
              <div className="grid sm:grid-cols-2 gap-3.5">
                {/* Email Channel */}
                <button
                  onClick={handleSendEmail}
                  disabled={isSending || !email || !id}
                  className="w-full bg-brand-primary hover:bg-brand-primary/95 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200 text-white text-xs font-extrabold uppercase tracking-wider py-4 border border-brand-primary hover:border-brand-primary rounded-2xl shadow-glow shadow-glow-hover transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSending ? (
                    <>
                      <Loader2 size={14} className="animate-spin text-white" />
                      <span>DISPATCHING...</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send Professional Email</span>
                    </>
                  )}
                </button>

                {/* WhatsApp Channel */}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 text-emerald-700 hover:text-emerald-800 text-xs font-extrabold uppercase tracking-wider py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-center"
                >
                  <Activity size={14} className="text-emerald-600" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>

              {!email && (
                <p className="text-[10px] text-amber-600 bg-amber-50 border border-amber-100/60 p-3 rounded-xl leading-relaxed flex items-start gap-1">
                  <AlertTriangle size={14} className="shrink-0 text-amber-500 mt-0.5" />
                  <span>Email delivery is disabled because the customer did not provide an email address. Please use the WhatsApp dispatch channel to manually contact the patient at {phone}.</span>
                </p>
              )}
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}

// Wrapper with Suspense for Next.js query parameter parsing
export default function RespondPage() {
  return (
    <Suspense fallback={<RespondLoading />}>
      <RespondContent />
    </Suspense>
  );
}

// Loading state skeleton
function RespondLoading() {
  return (
    <div className="min-h-screen bg-slate-50 bg-grid-pattern text-slate-800 flex flex-col font-sans items-center justify-center space-y-4">
      <Loader2 size={36} className="animate-spin text-brand-primary" />
      <p className="text-xs uppercase tracking-widest text-brand-primary font-bold">
        Loading Clinical Response Console...
      </p>
    </div>
  );
}
