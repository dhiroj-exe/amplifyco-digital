"use client";

import { useState } from "react";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { getPackageById } from "@/lib/pricing";
import { useSinglePage } from "@/components/SinglePageContext";
import DeltaButton from "@/components/ui/DeltaButton";
import RevealDisplayText from "@/components/motion/RevealDisplayText";
import { trackEnquirySubmissionSuccess } from "@/lib/analytics";

function ContactForm({
  packageName,
  onSubmitted,
}: {
  packageName: string | null;
  onSubmitted: () => void;
}) {
  const defaultSubject = packageName ? `Inquiry: ${packageName}` : "";

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    phone: "",
    subject: defaultSubject,
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValues.name || !formValues.email) return;

    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formValues.name,
          email: formValues.email,
          phone: formValues.phone,
          serviceInterested: formValues.subject,
          message: formValues.message,
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok) {
        setStatus("success");
        onSubmitted();
        setFormValues({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(
          data?.error || "An error occurred. Please try again or contact us directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("A network error occurred. Please try again.");
    }
  };

  const inputClass =
    "w-full bg-[#09090B]/90 border border-[#EDEBE6]/15 rounded-xl px-4 py-3.5 text-sm text-[#EDEBE6] placeholder:text-[#8C8B86]/60 focus:outline-none focus:border-[#3B82F6] transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      className="p-7 sm:p-10 rounded-2xl bg-[#111216]/95 border border-[#EDEBE6]/12 space-y-5"
    >
      <div className="flex items-center justify-between pb-4 border-b border-[#EDEBE6]/10">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#3B82F6]">
          Project Inquiry
        </span>
        {packageName && (
          <span className="text-[11px] font-mono text-[#EDEBE6] bg-[#09090B] border border-[#3B82F6]/45 px-3 py-1 rounded-full">
            {packageName}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86] mb-2">
            Full Name *
          </label>
          <input
            required
            type="text"
            value={formValues.name}
            onChange={(e) => setFormValues({ ...formValues, name: e.target.value })}
            className={inputClass}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86] mb-2">
            Email Address *
          </label>
          <input
            required
            type="email"
            value={formValues.email}
            onChange={(e) => setFormValues({ ...formValues, email: e.target.value })}
            className={inputClass}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86] mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={formValues.phone}
            onChange={(e) => setFormValues({ ...formValues, phone: e.target.value })}
            className={inputClass}
            placeholder="+91 ..."
          />
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86] mb-2">
            Subject / Package
          </label>
          <input
            type="text"
            value={formValues.subject}
            onChange={(e) => setFormValues({ ...formValues, subject: e.target.value })}
            className={inputClass}
            placeholder="Websites, Marketing, AmplifyFlow..."
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86] mb-2">
          Project Details
        </label>
        <textarea
          rows={4}
          value={formValues.message}
          onChange={(e) => setFormValues({ ...formValues, message: e.target.value })}
          className={`${inputClass} resize-none`}
          placeholder="Share your brand, timeline, and what you want to achieve..."
        />
      </div>

      <DeltaButton
        type="submit"
        disabled={status === "loading"}
        fullWidth
        size="lg"
        variant="primary"
        icon="arrowRight"
      >
        {status === "loading"
          ? "Sending Inquiry..."
          : status === "success"
          ? "Inquiry Sent Successfully"
          : "Submit Project Inquiry"}
      </DeltaButton>

      {status === "error" && (
        <p className="text-red-400 text-xs text-center pt-1">
          {errorMessage || "An error occurred. Please try again."}
        </p>
      )}
      {status === "success" && (
        <p className="text-[#3B82F6] text-xs font-mono text-center pt-1">
          Thank you. Our team will reach out within 24 hours.
        </p>
      )}
    </form>
  );
}

export default function ContactSection() {
  const { selectedPackage, setSelectedPackage } = useSinglePage();
  const activePackage = selectedPackage ? getPackageById(selectedPackage) : null;
  const packageName = activePackage ? activePackage.name : selectedPackage;

  return (
    <section
      id="contact"
      className="relative z-20 bg-[#09090B] text-[#EDEBE6] py-24 sm:py-32 px-5 sm:px-8 md:px-12 rounded-b-[28px] sm:rounded-b-[36px] border-b border-[#A78BFA]/60 shadow-[0_24px_70px_rgba(109,40,217,0.42)] overflow-hidden"
    >
      {/* Molten Silver & Purple Specular Curtain Lip at Bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, #7C3AED 22%, #F8FAFC 50%, #C084FC 78%, transparent 95%)",
        }}
      />
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-12 border-b border-[#EDEBE6]/12 mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6] mb-4">
              (08) — CONTACT STUDIO
            </p>
            <RevealDisplayText
              as="h2"
              lines={[
                { text: "START YOUR" },
                { text: "PROJECT.", className: "text-[#EDEBE6]/76" },
              ]}
              className="text-4xl sm:text-6xl lg:text-[5.25rem] uppercase tracking-[-0.015em] leading-[0.96]"
            />
          </div>
          <p className="text-sm sm:text-base text-[#8C8B86] font-light max-w-md leading-relaxed">
            Reach AmplifyCO.digital directly or submit your project brief for a custom website, marketing campaign, or AmplifyFlow setup.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <a
              href="mailto:amplifycodigital@gmail.com"
              className="block p-7 rounded-2xl bg-[#111216]/94 border border-[#EDEBE6]/12 hover:border-[#3B82F6]/60 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <Mail className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8B86]">
                  Email Studio
                </span>
              </div>
              <p className="text-lg font-sans font-medium text-[#EDEBE6]">
                amplifycodigital@gmail.com
              </p>
            </a>

            <div className="p-7 rounded-2xl bg-[#111216]/94 border border-[#EDEBE6]/12">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8B86]">
                  Operations
                </span>
              </div>
              <p className="text-lg font-sans font-medium text-[#EDEBE6]">
                Odisha, India &amp; International (Remote)
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-[#111216]/94 border border-[#EDEBE6]/12">
              <div className="flex items-center gap-3 mb-2">
                <Phone className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8B86]">
                  Direct Phone
                </span>
              </div>
              <div className="space-y-1 text-base font-sans font-medium text-[#EDEBE6]">
                <a href="tel:+917978664410" className="block hover:text-[#3B82F6] transition-colors">
                  +91 7978664410
                </a>
                <a href="tel:+917815074265" className="block hover:text-[#3B82F6] transition-colors">
                  +91 78150 74265
                </a>
              </div>
            </div>

            <a
              href="https://www.instagram.com/amplifyco.digital/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-7 rounded-2xl bg-[#111216]/94 border border-[#EDEBE6]/12 hover:border-[#3B82F6]/60 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <Instagram className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8B86]">
                  Instagram
                </span>
              </div>
              <p className="text-lg font-sans font-medium text-[#EDEBE6]">
                @amplifyco.digital
              </p>
            </a>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              key={selectedPackage ?? "default"}
              packageName={packageName}
              onSubmitted={() => {
                trackEnquirySubmissionSuccess(selectedPackage);
                setSelectedPackage(null);
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
