import { MessageCircle, CheckCircle2 } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/constants";
import { LeadForm } from "@/components/shared/LeadForm";
import { Reveal } from "@/components/shared/MotionPrimitives";

export function HomeFinalCta() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-cream-50 via-cream-100 to-accent-50/60 border-t border-cream-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-block rounded-full bg-white border border-cream-200 px-4 py-1.5 text-xs font-semibold text-accent-600 shadow-xs mb-4">
                Smart People Don&apos;t Quit. They Upgrade.
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight">
                Still Running the Old Version of You? Upgrade to Version 2.0.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Get your personalized Online MBA comparison sheet and fee
                breakdown in under 15 minutes—completely free.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                {[
                  "100% UGC-DEB Entitled & NAAC Accredited Universities",
                  "Compare Finance, Logistics, HR & Marketing side-by-side",
                  "Transparent Semester Fees & Zero-Cost EMI Options",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-accent-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp an Advisor
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <LeadForm
              source="Home Page"
              heading="Advance Your Career"
              subheading="Speak with an expert MBA counsellor for personalized university & fee comparison."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
