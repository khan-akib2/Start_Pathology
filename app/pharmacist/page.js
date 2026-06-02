"use client";

import { useState, useEffect } from "react";
import { 
  Lock, 
  Search, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Inbox, 
  Phone, 
  Mail, 
  Calendar, 
  Send, 
  FileText, 
  ChevronRight,
  ShieldCheck,
  RotateCw,
  X
} from "lucide-react";

export default function PharmacistPortal() {
  const [passcode, setPasscode] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState("");
  
  const [submissions, setSubmissions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedSub, setSelectedSub] = useState(null);
  
  // Response form states
  const [responseStatus, setResponseStatus] = useState("Confirmed");
  const [responseText, setResponseText] = useState("");
  const [isSubmittingResponse, setIsSubmittingResponse] = useState(false);
  const [responseSuccessMessage, setResponseSuccessMessage] = useState("");
  const [responseErrorMessage, setResponseErrorMessage] = useState("");

  // Check authorization on mount
  useEffect(() => {
    const authStatus = sessionStorage.getItem("pharmacist_auth");
    if (authStatus === "true") {
      setIsAuthorized(true);
    }
  }, []);

  // Fetch submissions from API
  const fetchSubmissions = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/submissions");
      if (res.ok) {
        const data = await res.json();
        setSubmissions(data);
        
        // Refresh selected submission if open to get latest status/updates
        if (selectedSub) {
          const updated = data.find(s => s.id === selectedSub.id);
          if (updated) setSelectedSub(updated);
        }
      }
    } catch (error) {
      console.error("Failed to load submissions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthorized) {
      fetchSubmissions();
    }
  }, [isAuthorized]);

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode === "STAR1011") {
      sessionStorage.setItem("pharmacist_auth", "true");
      setIsAuthorized(true);
      setAuthError("");
    } else {
      setAuthError("Invalid authorization passcode. Please try again.");
    }
  };

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("pharmacist_auth");
    setIsAuthorized(false);
    setSubmissions([]);
  };

  // Filter and search logic
  const filteredSubmissions = submissions.filter((sub) => {
    const matchesSearch = 
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.phone.includes(searchQuery) ||
      sub.testRequired.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesFilter = 
      statusFilter === "All" || sub.status === statusFilter;
      
    return matchesSearch && matchesFilter;
  });

  // Calculate statistics
  const stats = {
    total: submissions.length,
    pending: submissions.filter(s => s.status === "Pending").length,
    confirmed: submissions.filter(s => s.status === "Confirmed").length,
    issue: submissions.filter(s => s.status === "Issue").length,
  };

  // Pre-fill response text depending on selected status
  const handleStatusChange = (status) => {
    setResponseStatus(status);
    if (status === "Confirmed") {
      setResponseText(
        `Dear Patient,\n\nWe have successfully confirmed your clinical request for ${selectedSub?.testRequired}.\n\nOur technician will visit you for sample collection at your preferred time. Please ensure you are fasting for 12 hours prior to the test if biochemistry profiles are required.\n\nBest regards,\nChief Pharmacist, Star Pathology Laboratory`
      );
    } else {
      setResponseText(
        `Dear Patient,\n\nWe are reviewing your diagnostic request for ${selectedSub?.testRequired}.\n\nWe noticed an issue with the booking parameters (e.g. details mismatch / location coverage). Please call our support desk at 8097155142 to clarify, or reply to this update.\n\nBest regards,\nStar Pathology Support Team`
      );
    }
  };

  // Load initial response text when patient is selected
  useEffect(() => {
    if (selectedSub) {
      setResponseStatus("Confirmed");
      setResponseText(
        `Dear Patient,\n\nWe have successfully confirmed your clinical request for ${selectedSub.testRequired}.\n\nOur technician will visit you for sample collection at your preferred time. Please ensure you are fasting for 12 hours prior to the test if biochemistry profiles are required.\n\nBest regards,\nChief Pharmacist, Star Pathology Laboratory`
      );
      setResponseSuccessMessage("");
      setResponseErrorMessage("");
    }
  }, [selectedSub]);

  // Handle sending response
  const handleSendResponse = async (e) => {
    e.preventDefault();
    if (!responseText.trim()) {
      setResponseErrorMessage("Response message cannot be empty.");
      return;
    }

    setIsSubmittingResponse(true);
    setResponseSuccessMessage("");
    setResponseErrorMessage("");

    try {
      const res = await fetch(`/api/submissions/${selectedSub.id}/respond`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: responseStatus,
          note: responseText,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setResponseSuccessMessage(
          `Status successfully updated! Email notification: ${data.emailStatus}.`
        );
        // Refresh local database entries
        await fetchSubmissions();
      } else {
        setResponseErrorMessage(data.error || "Failed to dispatch status update.");
      }
    } catch (err) {
      console.error("Response submit error:", err);
      setResponseErrorMessage("Network error occurred. Verify your connection.");
    } finally {
      setIsSubmittingResponse(false);
    }
  };

  // Helper: Format status badge
  const renderStatusBadge = (status) => {
    switch (status) {
      case "Confirmed":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
            <CheckCircle className="w-3.5 h-3.5" />
            Confirmed
          </span>
        );
      case "Issue":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5" />
            Action Required
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 animate-pulse">
            <Clock className="w-3.5 h-3.5" />
            Pending Review
          </span>
        );
    }
  };

  // Authorization/Login Screen
  if (!isAuthorized) {
    return (
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-premium text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto shadow-sm">
            <Lock className="w-8 h-8" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-text-dark font-heading">
              Pharmacist Portal
            </h1>
            <p className="text-xs text-text-muted font-sans leading-relaxed">
              Authorized clinical staff access only. Enter the laboratory passcode to log into the patient intake response terminal.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="flex flex-col space-y-2 text-left">
              <label htmlFor="passcode" className="text-xs font-bold text-text-dark uppercase tracking-wider">
                Laboratory Passcode
              </label>
              <input
                type="password"
                id="passcode"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 text-text-dark font-medium text-sm focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 transition-all text-center tracking-widest"
              />
            </div>

            {authError && (
              <p className="text-xs font-bold text-rose-600 flex items-center gap-1 bg-rose-50 border border-rose-100 p-3 rounded-lg">
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-brand-primary text-white font-extrabold text-sm shadow-premium hover:bg-brand-primary/95 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Authorize Access
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-text-dark font-sans">
      {/* Header bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 px-6 py-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-primary text-white flex items-center justify-center font-black text-lg">
            S
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight font-heading">
              Star Pathology Laboratory
            </h1>
            <p className="text-[10px] text-text-muted uppercase tracking-widest font-bold font-display">
              Clinical Control Center
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={fetchSubmissions}
            disabled={isLoading}
            className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-text-muted transition-colors cursor-pointer disabled:opacity-50"
            title="Refresh Inbound Intakes"
          >
            <RotateCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2.5 rounded-xl border border-rose-200 text-rose-600 text-xs font-bold hover:bg-rose-50 transition-colors cursor-pointer"
          >
            Lock Dashboard
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        
        {/* Metrics Grid */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-[11px] font-bold text-text-muted uppercase tracking-wider">Total Intakes</span>
            <span className="text-3xl font-extrabold font-heading mt-2">{stats.total}</span>
          </div>
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span> Pending Review
            </span>
            <span className="text-3xl font-extrabold font-heading mt-2 text-blue-600">{stats.pending}</span>
          </div>
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span> Confirmed
            </span>
            <span className="text-3xl font-extrabold font-heading mt-2 text-emerald-600">{stats.confirmed}</span>
          </div>
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span> Actions Req.
            </span>
            <span className="text-3xl font-extrabold font-heading mt-2 text-amber-600">{stats.issue}</span>
          </div>
        </section>

        {/* Content Workspace Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Submissions List (Left 2 columns) */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Search & Filters Card */}
            <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Search */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search patient, phone, division..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-text-dark text-xs focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/10 transition-all"
                />
              </div>

              {/* Filter Badges */}
              <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
                {["All", "Pending", "Confirmed", "Issue"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setStatusFilter(filter)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      statusFilter === filter
                        ? "bg-brand-primary border-brand-primary text-white shadow-md shadow-brand-primary/15"
                        : "bg-white border-slate-200 text-text-muted hover:bg-slate-50"
                    }`}
                  >
                    {filter === "Issue" ? "Action Required" : filter}
                  </button>
                ))}
              </div>

            </div>

            {/* List Box */}
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              {isLoading ? (
                <div className="py-20 text-center space-y-3">
                  <RotateCw className="w-8 h-8 text-brand-primary animate-spin mx-auto" />
                  <p className="text-xs text-text-muted font-semibold">Retrieving laboratory database...</p>
                </div>
              ) : filteredSubmissions.length === 0 ? (
                <div className="py-20 text-center space-y-3">
                  <Inbox className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="text-xs text-text-muted font-bold">No intake submissions found matching conditions.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {filteredSubmissions.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => setSelectedSub(sub)}
                      className={`w-full text-left p-5 flex items-center justify-between hover:bg-slate-50/50 transition-colors cursor-pointer ${
                        selectedSub?.id === sub.id ? "bg-slate-50 border-l-4 border-l-brand-primary" : ""
                      }`}
                    >
                      <div className="space-y-1.5 flex-1 pr-4">
                        <div className="flex items-center gap-3">
                          <h3 className="font-extrabold text-sm text-text-dark">{sub.name}</h3>
                          <span className="text-[10px] text-text-muted font-semibold">
                            {new Date(sub.createdAt).toLocaleDateString("en-US", { dateStyle: "short" })}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-text-muted font-semibold">
                          <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {sub.phone}</span>
                          <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> {sub.testRequired}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 flex-shrink-0">
                        {renderStatusBadge(sub.status)}
                        <ChevronRight className="w-4 h-4 text-text-muted" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Details & Response Panel (Right 1 column) */}
          <div className="lg:col-span-1">
            {selectedSub ? (
              <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-premium space-y-6 sticky top-28">
                
                {/* Panel Title */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-extrabold font-heading">Intake Patient Details</h2>
                    <p className="text-[10px] text-text-muted font-semibold mt-0.5">Reference ID: {selectedSub.id}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedSub(null)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-text-muted transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Profile Information */}
                <div className="space-y-4 text-xs">
                  <div className="flex flex-col space-y-1">
                    <span className="font-bold text-text-muted uppercase tracking-wider">Patient Full Name</span>
                    <span className="text-sm font-extrabold text-text-dark">{selectedSub.name}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1">
                      <span className="font-bold text-text-muted uppercase tracking-wider">Phone</span>
                      <a href={`tel:${selectedSub.phone}`} className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5" /> {selectedSub.phone}
                      </a>
                    </div>
                    <div className="flex flex-col space-y-1">
                      <span className="font-bold text-text-muted uppercase tracking-wider">Email Address</span>
                      {selectedSub.email ? (
                        <a href={`mailto:${selectedSub.email}`} className="text-xs font-bold text-brand-primary truncate hover:underline flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5" /> {selectedSub.email}
                        </a>
                      ) : (
                        <span className="text-slate-400 italic">None provided</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col space-y-1">
                    <span className="font-bold text-text-muted uppercase tracking-wider">Clinical Division Required</span>
                    <span className="text-xs font-bold text-text-dark flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-text-muted" /> {selectedSub.testRequired}
                    </span>
                  </div>

                  {selectedSub.message && (
                    <div className="flex flex-col space-y-1.5 bg-slate-50 border border-slate-100 p-3 rounded-xl">
                      <span className="font-bold text-text-muted uppercase tracking-wider">Patient Notes / Location</span>
                      <p className="text-xs font-medium text-text-dark leading-relaxed">{selectedSub.message}</p>
                    </div>
                  )}
                </div>

                {/* Response Form */}
                <form onSubmit={handleSendResponse} className="border-t border-slate-100 pt-6 space-y-4">
                  <h3 className="text-xs font-bold text-text-dark uppercase tracking-wider">
                    Update Intake Status & Message Patient
                  </h3>

                  {/* Status Selection Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleStatusChange("Confirmed")}
                      className={`py-3 rounded-xl text-xs font-bold cursor-pointer transition-all border flex items-center justify-center gap-1.5 ${
                        responseStatus === "Confirmed"
                          ? "bg-emerald-50 border-emerald-300 text-emerald-700 font-extrabold ring-2 ring-emerald-100"
                          : "bg-white border-slate-200 text-text-muted hover:bg-slate-50"
                      }`}
                    >
                      <CheckCircle className="w-4 h-4" />
                      Confirm Order
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange("Issue")}
                      className={`py-3 rounded-xl text-xs font-bold cursor-pointer transition-all border flex items-center justify-center gap-1.5 ${
                        responseStatus === "Issue"
                          ? "bg-amber-50 border-amber-300 text-amber-700 font-extrabold ring-2 ring-amber-100"
                          : "bg-white border-slate-200 text-text-muted hover:bg-slate-50"
                      }`}
                    >
                      <AlertTriangle className="w-4 h-4" />
                      Report Issue
                    </button>
                  </div>

                  {/* Message Custom Textarea */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="responseText" className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      Pharmacist Clinical Instructions to Patient
                    </label>
                    <textarea
                      id="responseText"
                      rows="6"
                      value={responseText}
                      onChange={(e) => setResponseText(e.target.value)}
                      placeholder="Type patient notification notes, fasting requirements, scheduling hours..."
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-text-dark text-xs focus:outline-none focus:bg-white focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/10 transition-all font-medium leading-relaxed"
                    />
                    {!selectedSub.email && (
                      <span className="text-[10px] text-amber-600 font-semibold bg-amber-50/50 p-2 border border-amber-100 rounded-lg flex items-start gap-1 leading-normal">
                        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                        This patient did not provide an email address. Updates will change the database record, but you will need to contact them at {selectedSub.phone} manually.
                      </span>
                    )}
                  </div>

                  {/* Feedback Messages */}
                  {responseSuccessMessage && (
                    <p className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-center gap-1.5 leading-normal">
                      <CheckCircle className="w-4 h-4 flex-shrink-0" />
                      {responseSuccessMessage}
                    </p>
                  )}
                  {responseErrorMessage && (
                    <p className="text-[11px] font-semibold text-rose-600 bg-rose-50 border border-rose-100 p-3 rounded-xl flex items-center gap-1.5 leading-normal">
                      <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                      {responseErrorMessage}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmittingResponse}
                    className="w-full py-3.5 rounded-xl bg-brand-primary text-white font-extrabold text-xs shadow-premium hover:bg-brand-primary/95 transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmittingResponse ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Dispatching Update...
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        Send Update
                      </>
                    )}
                  </button>
                </form>

                {/* Status Timeline History */}
                {selectedSub.updates && selectedSub.updates.length > 0 && (
                  <div className="border-t border-slate-100 pt-6 space-y-3">
                    <h4 className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Response Timeline History</h4>
                    <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                      {selectedSub.updates.map((update, index) => (
                        <div key={index} className="relative pl-4 border-l border-slate-200 space-y-1">
                          <div className="absolute left-[-4.5px] top-1 w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                          <div className="flex items-center gap-2 text-[10px] text-text-muted font-bold uppercase">
                            <span>{new Date(update.timestamp).toLocaleDateString()}</span>
                            <span>•</span>
                            <span className={update.status === "Confirmed" ? "text-emerald-600" : "text-amber-600"}>
                              {update.status}
                            </span>
                          </div>
                          <p className="text-xs text-text-dark font-medium leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100 italic">
                            "{update.note}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            ) : (
              <div className="bg-white border border-slate-100 rounded-3xl p-10 shadow-premium text-center space-y-3 text-text-muted py-24">
                <FileText className="w-10 h-10 mx-auto text-slate-200" />
                <h3 className="font-bold text-sm text-text-dark">No Patient Selected</h3>
                <p className="text-xs max-w-xs mx-auto leading-relaxed">
                  Select a clinical intake submission from the list to view comprehensive diagnostic details, change statuses, and email reports to patients.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </main>
  );
}
