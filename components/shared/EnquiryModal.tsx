"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { LeadForm } from "@/components/shared/LeadForm";

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  source: string;
  institution?: string;
  title?: string;
}

export function EnquiryModal({
  open,
  onClose,
  source,
  institution = "",
  title = "Download Brochure & Fee Sheet",
}: EnquiryModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md max-h-[92vh] overflow-y-auto rounded-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry modal"
              className="absolute right-3.5 top-3.5 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream-100 text-slate-600 hover:bg-cream-200 hover:text-navy-900 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <LeadForm
              key={institution || "modal-default"}
              id="modal-lead-form"
              source={source}
              defaultInstitution={institution}
              heading={title}
              subheading={
                institution
                  ? `Get the official ${institution} brochure, fee breakdown & EMI options.`
                  : "Get official university brochures, fee sheets & free 1-on-1 counselling."
              }
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
