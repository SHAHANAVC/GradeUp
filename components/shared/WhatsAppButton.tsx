"use client";

import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <>
      {/* Left Floating Call Button (uniwherecity.com style) */}
      <a
        href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
        aria-label="Call GradeUp Admissions"
        className="fixed left-4 bottom-5 sm:left-6 sm:bottom-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-600 text-white shadow-[0_10px_28px_rgba(82,43,142,0.38)] hover:bg-accent-500 hover:scale-105 active:scale-95 transition-all"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      {/* Right Floating WhatsApp Chat Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with GradeUp on WhatsApp"
        className="fixed right-4 bottom-5 sm:right-6 sm:bottom-6 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(5,150,105,0.38)] hover:bg-emerald-500 hover:scale-105 active:scale-95 transition-all"
      >
        <MessageCircle className="h-5 w-5 fill-white/15" aria-hidden="true" />
        <span>Chat</span>
      </a>
    </>
  );
}
