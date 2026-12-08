import React, { useState } from "react";
import {
  ExternalLink,
  ArrowRight,
  Zap,
  Leaf,
  Coffee,
  Lock,
  Sparkles,
  CheckCircle2,
  Loader2,
  PackageOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface TestRideFormData {
  name: string;
  email: string;
  phone: string;
  city: string;
  occupation: string;
  age: string;
  gender: string;
}

const INITIAL_FORM_DATA: TestRideFormData = {
  name: "",
  email: "",
  phone: "",
  city: "",
  occupation: "",
  age: "",
  gender: "",
};

export const BambooMobilityBanner: React.FC = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState<TestRideFormData>(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.city.trim() ||
      !formData.occupation.trim() ||
      !formData.age.trim() ||
      !formData.gender.trim()
    ) {
      setErrorMessage("Please fill in all the required fields.");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/test-ride/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to submit enrollment");
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error("Test ride submission error:", err);
      setErrorMessage(
        err.message ||
          "Submission failed. Please try again or reach out on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="e-bamboo-bike-section"
      className="relative w-full pt-4 pb-8 sm:pt-6 sm:pb-10 bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 border-b border-emerald-950/60 overflow-hidden"
    >
      {/* Subtle background glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* 1. Embedded LinkedIn Video - Left on desktop, Top on mobile */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full sm:w-auto sm:h-[78vh] sm:max-h-[720px] aspect-[9/16] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 shadow-2xl">
              <iframe
                src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7523341935122554880?compact=1"
                className="w-full h-full border-0 block"
                allowFullScreen
                title="Embedded post"
              />
            </div>
          </div>

          {/* 2. Compact CTA Card -> Expands Inline Form on One Click - Right on desktop, Below on mobile */}
          <div className="lg:col-span-7 w-full">
            <div className="rounded-2xl border border-neutral-800/90 bg-neutral-900/85 p-5 sm:p-7 backdrop-blur-xl shadow-xl transition-all duration-300">
              {!isFormOpen && !isSubmitted ? (
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
                  <div className="space-y-2.5 max-w-xl">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-emerald-300">
                      <Sparkles className="h-3 w-3 text-amber-400" />
                      Limited Test Ride Slots
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      Experience the E Bamboo Bike
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                      Be the first to test ride our compact bamboo frame electric bike. Fill the quick interest form to reserve your slot.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-neutral-400">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950/70 border border-neutral-800/80 px-2.5 py-1 text-[11px]">
                        <Leaf className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                        Bamboo Frame
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950/70 border border-neutral-800/80 px-2.5 py-1 text-[11px]">
                        <PackageOpen className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                        Compact Design
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950/70 border border-neutral-800/80 px-2.5 py-1 text-[11px]">
                        <Zap className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                        Electric Mobility
                      </span>
                    </div>
                  </div>

                  <div className="w-full md:w-auto md:min-w-[240px] shrink-0 space-y-2 text-center">
                    <Button
                      type="button"
                      onClick={() => setIsFormOpen(true)}
                      className="w-full h-11 sm:h-12 text-sm sm:text-base font-semibold bg-gradient-to-r from-emerald-500 via-green-600 to-amber-600 hover:from-emerald-600 hover:to-amber-700 text-white shadow-lg shadow-emerald-950/40 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 rounded-xl"
                    >
                      <span>Enroll for Test Ride</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <div className="pt-1">
                      <a
                        href="https://razorpay.com/payment-button/pl_TjhR7PGDDKFDIH/view"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-amber-300 transition-colors group"
                      >
                        <Coffee className="h-3.5 w-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
                        <span>
                          Support our mission:{" "}
                          <span className="underline underline-offset-2">
                            Pay for coffee
                          </span>
                        </span>
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>
                    </div>
                  </div>
                </div>
              ) : isSubmitted ? (
                <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/30 p-6 sm:p-8 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      You&apos;re Enrolled for the Test Ride!
                    </h3>
                    <p className="text-sm text-emerald-300/90 font-medium">
                      Thank you, {formData.name}!
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-md mx-auto">
                    We have sent a confirmation email to{" "}
                    <strong className="text-emerald-300">{formData.email}</strong>.
                    Our team will contact you directly to schedule your test ride
                    when demo units arrive in{" "}
                    <strong className="text-emerald-300">{formData.city}</strong>.
                  </p>
                  <div className="pt-4 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href="https://razorpay.com/payment-button/pl_TjhR7PGDDKFDIH/view"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-neutral-950 px-4 py-2.5 text-xs sm:text-sm font-semibold transition-transform hover:scale-105"
                    >
                      <Coffee className="h-4 w-4" />
                      <span>Treat the team: Pay for a coffee</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setFormData(INITIAL_FORM_DATA);
                        setIsSubmitted(false);
                      }}
                      className="border-neutral-700 hover:bg-neutral-800 text-neutral-200 text-xs sm:text-sm"
                    >
                      Submit Another
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-emerald-300 mb-1.5">
                        <Sparkles className="h-3 w-3 text-amber-400" />
                        Limited Test Ride Slots
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                        Enroll for E Bamboo Bike Test Ride
                      </h2>
                      <p className="text-xs sm:text-sm text-neutral-300 mt-1">
                        Share your details to show interest and be among the first to
                        experience our sustainable electric micro-mobility bike.
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsFormOpen(false)}
                      className="text-xs text-neutral-400 hover:text-white shrink-0"
                    >
                      Hide
                    </Button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    {errorMessage && (
                      <div className="p-2.5 rounded-lg bg-red-950/50 border border-red-800/80 text-red-200 text-xs">
                        {errorMessage}
                      </div>
                    )}

                    {/* Name & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] sm:text-xs font-semibold text-neutral-300 mb-1">
                          Full Name <span className="text-emerald-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className="w-full h-9 sm:h-10 px-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] sm:text-xs font-semibold text-neutral-300 mb-1">
                          Email Address <span className="text-emerald-400">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email"
                          className="w-full h-9 sm:h-10 px-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Phone & City */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] sm:text-xs font-semibold text-neutral-300 mb-1">
                          Phone / WhatsApp{" "}
                          <span className="text-emerald-400">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Enter your phone / WhatsApp number"
                          className="w-full h-9 sm:h-10 px-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] sm:text-xs font-semibold text-neutral-300 mb-1">
                          City <span className="text-emerald-400">*</span>
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="Enter your city"
                          className="w-full h-9 sm:h-10 px-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Occupation */}
                    <div>
                      <label className="block text-[11px] sm:text-xs font-semibold text-neutral-300 mb-1">
                        Occupation <span className="text-emerald-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="occupation"
                        required
                        value={formData.occupation}
                        onChange={handleInputChange}
                        placeholder="Enter your occupation"
                        className="w-full h-9 sm:h-10 px-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                      />
                    </div>

                    {/* Age & Gender */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] sm:text-xs font-semibold text-neutral-300 mb-1">
                          Age <span className="text-emerald-400">*</span>
                        </label>
                        <input
                          type="number"
                          name="age"
                          min="12"
                          max="100"
                          required
                          value={formData.age}
                          onChange={handleInputChange}
                          placeholder="Enter your age"
                          className="w-full h-9 sm:h-10 px-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white placeholder-neutral-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] sm:text-xs font-semibold text-neutral-300 mb-1">
                          Gender <span className="text-emerald-400">*</span>
                        </label>
                        <select
                          name="gender"
                          required
                          value={formData.gender}
                          onChange={handleInputChange}
                          className="w-full h-9 sm:h-10 px-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                        >
                          <option value="" disabled className="text-neutral-500">
                            Select Gender
                          </option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Non-binary">Non-binary</option>
                          <option value="Prefer not to say">
                            Prefer not to say
                          </option>
                        </select>
                      </div>
                    </div>

                    {/* Privacy Policy Disclaimer Box */}
                    <div className="rounded-xl bg-neutral-950/80 border border-neutral-800 p-2.5 sm:p-3 text-[11px] text-neutral-400 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
                        <Lock className="h-3.5 w-3.5 shrink-0" />
                        <span>Privacy Policy &amp; Research Commitment</span>
                      </div>
                      <p className="leading-relaxed">
                        This data is solely collected for research, development, and
                        scheduling test rides by <strong>BambooMade</strong>. Your
                        information is 100% confidential and will never be sold,
                        rented, or shared with third parties.
                      </p>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-11 sm:h-12 text-sm sm:text-base font-semibold bg-gradient-to-r from-emerald-500 via-green-600 to-amber-600 hover:from-emerald-600 hover:to-amber-700 text-white shadow-lg shadow-emerald-950/50 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 rounded-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Enrolling your test ride...</span>
                        </>
                      ) : (
                        <>
                          <span>Enroll for Test Ride</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>

                    {/* Optional Pay for Coffee Support Link */}
                    <div className="pt-1 text-center">
                      <a
                        href="https://razorpay.com/payment-button/pl_TjhR7PGDDKFDIH/view"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-amber-300 transition-colors group"
                      >
                        <Coffee className="h-3.5 w-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
                        <span>
                          Love our mission?{" "}
                          <span className="underline underline-offset-2">
                            Pay for a coffee
                          </span>
                        </span>
                        <ExternalLink className="h-3 w-3 opacity-60" />
                      </a>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BambooMobilityBanner;
