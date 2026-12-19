import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { COURSE_NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  },
];
export function Footer() {
  const currentYear = 2026;
  return (
    <footer className="bg-navy-900 text-slate-300 border-t-4 border-accent-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              className="inline-block rounded-xl bg-white px-3.5 py-2 mb-4 shadow-xs"
              aria-label="GradeUp Home"
            >
              <Image
                src="/images/gradeup-logo.png"
                alt="GradeUp — Upgrade Your Degree"
                width={493}
                height={385}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 mb-5">
              India&apos;s dedicated Online MBA admissions counselling platform.
              We help working professionals and graduates compare UGC-entitled
              programs, fees, and career outcomes with zero bias.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GradeUp on ${label}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:bg-accent-600 hover:text-white transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/#lead-form" className="hover:text-white transition-colors">
                  Free Counselling
                </Link>
              </li>
            </ul>
          </div>

          {/* Online MBA Courses */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Online MBA Courses
            </h2>
            <ul className="space-y-2.5 text-sm">
              {COURSE_NAV_ITEMS.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={course.href}
                    className="hover:text-white transition-colors"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact Details
            </h2>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-accent-500 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <div>
                    <a
                      href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                      className="hover:text-white transition-colors"
                    >
                      India: {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                  <div>
                    <a
                      href={`tel:${SITE_CONFIG.dubaiPhoneDisplay.replace(/\s+/g, "")}`}
                      className="hover:text-white transition-colors"
                    >
                      Dubai: {SITE_CONFIG.dubaiPhoneDisplay}
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-accent-500 shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-accent-500 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <div>{SITE_CONFIG.address}</div>
                  <div>{SITE_CONFIG.dubaiAddress}</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-accent-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
            Independent Online MBA Admissions Counselling Platform.
          </p>
          <p>
            Note: University fees, rankings, and eligibility are subject to
            official university notifications.
          </p>
        </div>
      </div>
    </footer>
  );
}
