"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar } from "lucide-react";
import DeltaButton from "./ui/DeltaButton";
import { trackMeetingBookingSuccess } from "@/lib/analytics";

export default function MeetingModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    phone: "",
    preferredTime: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleClose = () => {
    setStatus("idle");
    setErrorMessage("");
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formValues.name || !formValues.email || !formValues.preferredTime) return;

    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/meeting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues),
      });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        setStatus("success");
        trackMeetingBookingSuccess("meeting_modal");
        setFormValues({ name: "", email: "", phone: "", preferredTime: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(data?.error || "Error sending request.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("A network error occurred. Please try again.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#09090B]/80 backdrop-blur-xl p-4"
        >
          <motion.div
            initial={{ scale: 0.96, y: 14 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 14 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#111216] text-[#EDEBE6] border border-[#EDEBE6]/15 rounded-2xl w-full max-w-lg overflow-hidden relative shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close meeting modal"
              onClick={handleClose}
              className="absolute top-5 right-5 text-[#8C8B86] hover:text-[#EDEBE6] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-5 h-5 text-[#3B82F6]" />
                <h2 className="font-sans text-2xl font-bold tracking-[-0.03em] text-[#EDEBE6]">
                  LET&apos;S TALK
                </h2>
              </div>

              {status === "success" ? (
                <div className="py-12 text-center">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#3B82F6] mb-4" />
                  <p className="text-lg font-medium text-[#EDEBE6]">
                    Meeting request received.
                  </p>
                  <p className="text-sm text-[#8C8B86] mt-2">
                    Our studio team will confirm your time shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono text-[#8C8B86] uppercase tracking-[0.2em] mb-1.5">
                      Name
                    </label>
                    <input
                      required
                      type="text"
                      value={formValues.name}
                      onChange={(e) => setFormValues({ ...formValues, name: e.target.value })}
                      className="w-full bg-[#09090B] border border-[#EDEBE6]/15 rounded-lg p-3 text-sm text-[#EDEBE6] focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-[#8C8B86] uppercase tracking-[0.2em] mb-1.5">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={formValues.email}
                      onChange={(e) => setFormValues({ ...formValues, email: e.target.value })}
                      className="w-full bg-[#09090B] border border-[#EDEBE6]/15 rounded-lg p-3 text-sm text-[#EDEBE6] focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-[#8C8B86] uppercase tracking-[0.2em] mb-1.5">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formValues.phone}
                      onChange={(e) => setFormValues({ ...formValues, phone: e.target.value })}
                      className="w-full bg-[#09090B] border border-[#EDEBE6]/15 rounded-lg p-3 text-sm text-[#EDEBE6] focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-[#8C8B86] uppercase tracking-[0.2em] mb-1.5">
                      Preferred Time / Date
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Next Tuesday at 2pm IST"
                      value={formValues.preferredTime}
                      onChange={(e) =>
                        setFormValues({ ...formValues, preferredTime: e.target.value })
                      }
                      className="w-full bg-[#09090B] border border-[#EDEBE6]/15 rounded-lg p-3 text-sm text-[#EDEBE6] placeholder:text-[#8C8B86]/60 focus:outline-none focus:border-[#3B82F6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-[#8C8B86] uppercase tracking-[0.2em] mb-1.5">
                      Topic (Optional)
                    </label>
                    <textarea
                      value={formValues.message}
                      onChange={(e) => setFormValues({ ...formValues, message: e.target.value })}
                      className="w-full bg-[#09090B] border border-[#EDEBE6]/15 rounded-lg p-3 text-sm text-[#EDEBE6] focus:outline-none focus:border-[#3B82F6] resize-none h-20"
                    />
                  </div>
                  <DeltaButton
                    type="submit"
                    disabled={status === "loading"}
                    fullWidth
                    size="md"
                    variant="primary"
                    icon="arrowRight"
                  >
                    {status === "loading" ? "Sending..." : "Request Meeting"}
                  </DeltaButton>
                  {status === "error" && (
                    <p className="text-red-400 text-xs mt-2">
                      {errorMessage || "Error sending request."}
                    </p>
                  )}
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
