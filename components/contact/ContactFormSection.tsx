"use client";

import { useState, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import {
  COURSE_NAV_ITEMS,
  SITE_CONFIG,
  getWhatsAppUrl,
} from "@/lib/constants";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email("Please enter a valid email address."),
  courseInterest: z.string().min(1, "Please select a course interest."),
  message: z.string().trim().min(5, "Please enter a brief message."),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please accept the contact authorization.",
  }),
  source: z.string(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactFormSection() {
  const formId = useId();
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      courseInterest: "",
      message: "",
      consent: true,
      source: "Contact Page",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setServerError(data.error || "Failed to send message.");
        return;
      }
      setSubmitted(true);
      reset({
        fullName: "",
        mobile: "",
        email: "",
        courseInterest: "",
        message: "",
        consent: true,
        source: "Contact Page",
      });
    } catch {
      setServerError("Network error. Please try again or reach us via WhatsApp.");
    }
  };

  return (
    <section className="py-14 sm:py-18 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-cream-200 bg-cream-50/40 p-6 sm:p-8 shadow-xs">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Fill out the form below and an advisor will reply with tailored
                course details.
              </p>

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl bg-white border border-emerald-200 p-8 text-center"
                >
                  <CheckCircle2
                    className="h-10 w-10 text-emerald-600 mx-auto mb-3"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-2xl font-bold text-navy-900">
                    Message Received!
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Thank you for contacting GradeUp. Our admissions desk will
                    reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 text-xs font-semibold text-accent-600 underline underline-offset-4 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-4"
                >
                  <input type="hidden" {...register("source")} />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`${formId}-name`}
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                      >
                        Full Name <span className="text-accent-600">*</span>
                      </label>
                      <input
                        id={`${formId}-name`}
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        aria-invalid={errors.fullName ? "true" : "false"}
                        aria-describedby={
                          errors.fullName ? `${formId}-name-err` : undefined
                        }
                        {...register("fullName")}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-navy-900"
                      />
                      {errors.fullName && (
                        <p
                          id={`${formId}-name-err`}
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-phone`}
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                      >
                        Phone Number <span className="text-accent-600">*</span>
                      </label>
                      <div className="flex rounded-xl overflow-hidden border border-slate-200 bg-white focus-within:border-navy-900">
                        <span className="inline-flex items-center px-3 text-sm font-semibold text-slate-700 bg-cream-100 border-r border-slate-200">
                          +91
                        </span>
                        <input
                          id={`${formId}-phone`}
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          placeholder="9876543210"
                          aria-invalid={errors.mobile ? "true" : "false"}
                          aria-describedby={
                            errors.mobile ? `${formId}-phone-err` : undefined
                          }
                          {...register("mobile")}
                          className="w-full px-3.5 py-2.5 text-sm text-navy-900 focus:outline-none"
                        />
                      </div>
                      {errors.mobile && (
                        <p
                          id={`${formId}-phone-err`}
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {errors.mobile.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                        placeholder="you@example.com"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={
                          errors.email ? `${formId}-email-err` : undefined
                        }
                        {...register("email")}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-navy-900"
                      />
                      {errors.email && (
                        <p
                          id={`${formId}-email-err`}
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-course`}
                        className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                      >
                        Course Interest <span className="text-accent-600">*</span>
                      </label>
                      <select
                        id={`${formId}-course`}
                        aria-invalid={errors.courseInterest ? "true" : "false"}
                        aria-describedby={
                          errors.courseInterest ? `${formId}-course-err` : undefined
                        }
                        {...register("courseInterest")}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-navy-900"
                      >
                        <option value="">Select Specialization</option>
                        {COURSE_NAV_ITEMS.map((c) => (
                          <option key={c.slug} value={c.title}>
                            {c.title}
                          </option>
                        ))}
                        <option value="General Online MBA Guidance">
                          Not Sure Yet — Need Counselling
                        </option>
                      </select>
                      {errors.courseInterest && (
                        <p
                          id={`${formId}-course-err`}
                          className="mt-1 text-xs font-medium text-red-600"
                        >
                          {errors.courseInterest.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-message`}
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1.5"
                    >
                      Your Message <span className="text-accent-600">*</span>
                    </label>
                    <textarea
                      id={`${formId}-message`}
                      rows={4}
                      placeholder="Tell us about your graduation background, budget, or questions..."
                      aria-invalid={errors.message ? "true" : "false"}
                      aria-describedby={
                        errors.message ? `${formId}-message-err` : undefined
                      }
                      {...register("message")}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-navy-900"
                    />
                    {errors.message && (
                      <p
                        id={`${formId}-message-err`}
                        className="mt-1 text-xs font-medium text-red-600"
                      >
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        aria-invalid={errors.consent ? "true" : "false"}
                        {...register("consent")}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-accent-600 shrink-0"
                      />
                      <span className="text-xs leading-relaxed text-slate-600">
                        I authorize GradeUp and its associates to contact me
                        with updates via email, SMS, WhatsApp and voice call.
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.consent.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700"
                    >
                      {serverError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent-500 disabled:opacity-70 transition-colors cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send Enquiry
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct Channels & Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-cream-200 bg-cream-50/70 p-6 space-y-5">
              <h2 className="font-serif text-2xl font-bold text-navy-900">
                Direct Contact Channels
              </h2>

              <div className="flex items-start gap-3.5">
                <Phone className="h-5 w-5 text-accent-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold uppercase text-slate-500">
                    Phone Counselling (India &amp; UAE)
                  </div>
                  <div className="space-y-0.5">
                    <a
                      href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                      className="block text-sm font-semibold text-navy-900 hover:text-accent-600"
                    >
                      India: {SITE_CONFIG.phoneDisplay}
                    </a>
                    <a
                      href={`tel:${SITE_CONFIG.dubaiPhoneDisplay.replace(/\s+/g, "")}`}
                      className="block text-sm font-semibold text-navy-900 hover:text-accent-600"
                    >
                      Dubai: {SITE_CONFIG.dubaiPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-5 w-5 text-accent-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold uppercase text-slate-500">
                    Email Support
                  </div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm font-semibold text-navy-900 hover:text-accent-600"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="h-5 w-5 text-accent-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold uppercase text-slate-500">
                    Offices (Kozhikode &amp; Dubai)
                  </div>
                  <p className="text-sm text-slate-700">{SITE_CONFIG.address}</p>
                  <p className="text-sm text-slate-700 mt-1">
                    {SITE_CONFIG.dubaiAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-5 w-5 text-accent-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs font-semibold uppercase text-slate-500">
                    Working Hours
                  </div>
                  <p className="text-sm text-slate-700">
                    {SITE_CONFIG.workingHours}
                  </p>
                </div>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hi GradeUp team, I am on the Contact page and would like to speak with an MBA counsellor."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp Now
              </a>
            </div>

            {/* Google Maps Embed */}
            <div className="rounded-2xl overflow-hidden border border-cream-200 shadow-xs bg-cream-50">
              <iframe
                title="GradeUp Bengaluru Office Location on Google Maps"
                src="https://www.google.com/maps?q=MG+Road,Bengaluru,Karnataka+560001&output=embed"
                width="100%"
                height="240"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
