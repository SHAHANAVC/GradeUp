"use client";

import { useState, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Lock, ArrowRight, MessageCircle, Loader2 } from "lucide-react";
import { PARTNER_INSTITUTIONS, getWhatsAppUrl } from "@/lib/constants";

const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  mobile: z
    .string()
    .trim()
    .regex(
      /^[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number (starting with 6-9)."
    ),
  institution: z.string().min(1, "Please select a preferred university."),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please authorize GradeUp to contact you with admissions updates.",
  }),
  source: z.string(),
});

type LeadFormValues = z.infer<typeof leadSchema>;

interface LeadFormProps {
  source: string;
  heading?: string;
  subheading?: string;
  defaultInstitution?: string;
  id?: string;
  className?: string;
}

export function LeadForm({
  source,
  heading = "Advance Your Career",
  subheading = "Get free 1-on-1 Online MBA counselling, fee comparison & scholarship guidance.",
  defaultInstitution = "",
  id = "lead-form",
  className = "",
}: LeadFormProps) {
  const formId = useId();
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      mobile: "",
      institution: defaultInstitution,
      consent: true,
      source,
    },
  });

  const onSubmit = async (values: LeadFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setServerError(
          data.error || "Something went wrong. Please try again."
        );
        return;
      }
      setSubmittedName(values.fullName);
      reset({
        fullName: "",
        email: "",
        mobile: "",
        institution: "",
        consent: true,
        source,
      });
    } catch {
      setServerError(
        "Network error. Please check your connection or connect via WhatsApp."
      );
    }
  };

  if (submittedName) {
    return (
      <div
        id={id}
        className={`rounded-2xl bg-white p-6 sm:p-7 shadow-[0_16px_45px_rgba(15,23,42,0.08)] border border-cream-200 ${className}`}
        role="status"
        aria-live="polite"
      >
        <div className="flex flex-col items-center text-center py-4">
          <div className="h-14 w-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-navy-900 mb-2">
            Enquiry Received!
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed mb-5">
            Thank you, <span className="font-semibold text-navy-900">{submittedName}</span>. A
            senior GradeUp MBA counsellor will reach out within 15 minutes during
            working hours with tailored university comparisons and fee details.
          </p>
          <a
            href={getWhatsAppUrl(
              `Hi GradeUp team, I just submitted my enquiry for ${source}. I would like to fast-track my counselling session.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors mb-3"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Chat Instantly on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmittedName(null)}
            className="text-xs font-medium text-slate-500 hover:text-navy-900 underline underline-offset-4 cursor-pointer"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id={id}
      className={`rounded-2xl bg-white p-6 sm:p-7 shadow-[0_16px_45px_rgba(15,23,42,0.09)] border border-cream-200 ${className}`}
    >
      <div className="mb-5">
        <span className="inline-block rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-600 mb-2">
          Free Admissions Counselling
        </span>
        <h2 className="font-serif text-2xl font-bold text-navy-900 leading-tight">
          {heading}
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">{subheading}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <input type="hidden" {...register("source")} />

        <div>
          <label
            htmlFor={`${formId}-fullName`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            Full Name <span className="text-accent-600">*</span>
          </label>
          <input
            id={`${formId}-fullName`}
            type="text"
            autoComplete="name"
            placeholder="e.g., Aarav Sharma"
            aria-invalid={errors.fullName ? "true" : "false"}
            aria-describedby={
              errors.fullName ? `${formId}-fullName-error` : undefined
            }
            {...register("fullName")}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition-colors bg-cream-50/50 focus:bg-white ${
              errors.fullName
                ? "border-red-500 focus:border-red-600"
                : "border-slate-200 focus:border-navy-900"
            }`}
          />
          {errors.fullName && (
            <p
              id={`${formId}-fullName-error`}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            Email Address <span className="text-accent-600">*</span>
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            autoComplete="email"
            placeholder="e.g., aarav.sharma@email.com"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={
              errors.email ? `${formId}-email-error` : undefined
            }
            {...register("email")}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 transition-colors bg-cream-50/50 focus:bg-white ${
              errors.email
                ? "border-red-500 focus:border-red-600"
                : "border-slate-200 focus:border-navy-900"
            }`}
          />
          {errors.email && (
            <p
              id={`${formId}-email-error`}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-mobile`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            Mobile Number <span className="text-accent-600">*</span>
          </label>
          <div className="flex rounded-xl overflow-hidden border border-slate-200 focus-within:border-navy-900 bg-cream-50/50 focus-within:bg-white transition-colors">
            <span className="inline-flex items-center px-3 text-sm font-semibold text-slate-700 bg-cream-100 border-r border-slate-200 select-none">
              +91
            </span>
            <input
              id={`${formId}-mobile`}
              type="tel"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel-national"
              placeholder="9876543210"
              aria-invalid={errors.mobile ? "true" : "false"}
              aria-describedby={
                errors.mobile ? `${formId}-mobile-error` : undefined
              }
              {...register("mobile")}
              className="w-full px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
            />
          </div>
          {errors.mobile && (
            <p
              id={`${formId}-mobile-error`}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {errors.mobile.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-institution`}
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
          >
            Preferred Institution <span className="text-accent-600">*</span>
          </label>
          <select
            id={`${formId}-institution`}
            aria-invalid={errors.institution ? "true" : "false"}
            aria-describedby={
              errors.institution ? `${formId}-institution-error` : undefined
            }
            {...register("institution")}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 bg-cream-50/50 focus:bg-white transition-colors ${
              errors.institution
                ? "border-red-500 focus:border-red-600"
                : "border-slate-200 focus:border-navy-900"
            }`}
          >
            <option value="">Select University</option>
            {PARTNER_INSTITUTIONS.map((inst) => (
              <option key={inst} value={inst}>
                {inst}
              </option>
            ))}
          </select>
          {errors.institution && (
            <p
              id={`${formId}-institution-error`}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {errors.institution.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              aria-invalid={errors.consent ? "true" : "false"}
              aria-describedby={
                errors.consent ? `${formId}-consent-error` : undefined
              }
              {...register("consent")}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-accent-600 focus:ring-accent-500 shrink-0"
            />
            <span className="text-[11px] leading-relaxed text-slate-600">
              I authorize GradeUp and its associates to contact me with updates
              via email, SMS, WhatsApp and voice call. This consent will
              override any registration for DND/NDNC.
            </span>
          </label>
          {errors.consent && (
            <p
              id={`${formId}-consent-error`}
              className="mt-1 text-xs font-medium text-red-600"
            >
              {errors.consent.message}
            </p>
          )}
        </div>

        {serverError && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700"
          >
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-500 active:scale-[0.99] disabled:opacity-70 transition-all cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              Apply Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
          <Lock className="h-3 w-3 text-slate-400" aria-hidden="true" />
          100% Free Counselling · Zero Spam Guarantee
        </p>
      </form>
    </div>
  );
}
