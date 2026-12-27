"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to AmplifyCO.digital. Ask about our websites, marketing, branding, or AmplifyFlow automation.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const sendMessage = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = { role: "user" as const, content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.content) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.content }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: "Unable to connect right now. Please try again." },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Network error occurred." },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, messages]);

  return (
    <>
      <motion.button
        type="button"
        aria-label="Open Studio Concierge"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-40 rounded-full bg-[#EDEBE6] text-[#09090B] p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.6)] border border-[#EDEBE6]/20 flex items-center justify-center hover:bg-[#3B82F6] hover:text-[#EDEBE6] transition-colors cursor-pointer"
      >
        <MessageSquare className="w-5 h-5" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            className="fixed bottom-20 right-5 z-50 w-80 md:w-96 rounded-2xl bg-[#111216] border border-[#EDEBE6]/15 shadow-2xl flex flex-col text-[#EDEBE6] overflow-hidden"
            style={{ height: "460px", maxHeight: "70vh" }}
          >
            <div className="bg-[#09090B] border-b border-[#EDEBE6]/10 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                <span className="font-mono tracking-[0.18em] text-[11px] uppercase">
                  AmplifyCO.digital Assistant
                </span>
              </div>
              <button
                type="button"
                aria-label="Close Studio Concierge"
                onClick={() => setIsOpen(false)}
                className="text-[#8C8B86] hover:text-[#EDEBE6] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#EDEBE6] text-[#09090B] rounded-br-sm font-medium"
                        : "bg-[#17181d] border border-[#EDEBE6]/10 text-[#EDEBE6]/90 rounded-bl-sm font-light"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-[#17181d] border border-[#EDEBE6]/10 text-[#8C8B86] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs font-mono tracking-widest">
                    Typing...
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 bg-[#09090B] border-t border-[#EDEBE6]/10 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask about services or pricing..."
                className="flex-1 bg-transparent text-[#EDEBE6] text-sm focus:outline-none placeholder:text-[#8C8B86] px-2"
              />
              <button
                type="button"
                aria-label="Send message"
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                className="p-2 text-[#8C8B86] hover:text-[#EDEBE6] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
