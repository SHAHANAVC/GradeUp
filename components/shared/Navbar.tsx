"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { COURSE_NAV_ITEMS } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMenus = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleApplyClick = () => {
    setMobileOpen(false);
    const el = document.getElementById("lead-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      const firstInput = el.querySelector("input[type='text']") as HTMLElement | null;
      firstInput?.focus({ preventScroll: true });
    } else {
      router.push("/#lead-form");
    }
  };

  const openDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setDropdownOpen(true);
  };

  const closeDropdownDelayed = () => {
    closeTimeoutRef.current = setTimeout(() => setDropdownOpen(false), 140);
  };

  const isCoursesActive = pathname.startsWith("/online-mba");

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-cream-200/80 shadow-[0_2px_16px_rgba(15,23,42,0.03)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 rounded-lg focus-visible:outline-offset-4"
            aria-label="GradeUp Home"
          >
            <Image
              src="/images/gradeup-logo.png"
              alt="GradeUp — Upgrade Your Degree"
              width={493}
              height={385}
              priority
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-2"
          >
            <Link
              href="/"
              className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 ${
                pathname === "/"
                  ? "text-navy-900 border-accent-600 font-semibold"
                  : "text-slate-700 border-transparent hover:text-navy-900"
              }`}
            >
              Home
            </Link>

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={closeDropdownDelayed}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors border-b-2 cursor-pointer ${
                  isCoursesActive
                    ? "text-navy-900 border-accent-600 font-semibold"
                    : "text-slate-700 border-transparent hover:text-navy-900"
                }`}
              >
                Online MBA Courses
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div
                  className="absolute left-0 top-full mt-2 w-80 rounded-2xl bg-white p-2 shadow-[0_18px_45px_rgba(15,23,42,0.12)] border border-cream-200 origin-top-left"
                  role="menu"
                >
                  {COURSE_NAV_ITEMS.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.slug}
                        href={item.href}
                        role="menuitem"
                        onClick={closeMenus}
                        className={`block rounded-xl p-3 transition-colors ${
                          active
                            ? "bg-cream-100 text-navy-900"
                            : "hover:bg-cream-50 text-slate-700"
                        }`}
                      >
                        <div className="text-sm font-semibold text-navy-900">
                          {item.title}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500">
                          {item.description}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 ${
                pathname === "/about"
                  ? "text-navy-900 border-accent-600 font-semibold"
                  : "text-slate-700 border-transparent hover:text-navy-900"
              }`}
            >
              About Us
            </Link>

            <Link
              href="/contact"
              className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 ${
                pathname === "/contact"
                  ? "text-navy-900 border-accent-600 font-semibold"
                  : "text-slate-700 border-transparent hover:text-navy-900"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleApplyClick}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-500 active:scale-[0.98] transition-all cursor-pointer"
            >
              Apply Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-900 hover:bg-cream-100 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-cream-200 bg-white px-4 py-4 shadow-lg">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            <Link
              href="/"
              className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                pathname === "/"
                  ? "bg-cream-100 text-navy-900 font-semibold"
                  : "text-slate-700"
              }`}
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileCoursesOpen((prev) => !prev)}
                aria-expanded={mobileCoursesOpen}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-cream-50 cursor-pointer"
              >
                <span>Online MBA Courses</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileCoursesOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileCoursesOpen && (
                <div className="mt-1 ml-3 space-y-1 border-l-2 border-cream-200 pl-3">
                  {COURSE_NAV_ITEMS.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      onClick={closeMenus}
                      className={`block rounded-lg px-3 py-2 text-sm ${
                        pathname === item.href
                          ? "bg-cream-100 font-semibold text-navy-900"
                          : "text-slate-600 hover:text-navy-900"
                      }`}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                pathname === "/about"
                  ? "bg-cream-100 text-navy-900 font-semibold"
                  : "text-slate-700"
              }`}
            >
              About Us
            </Link>

            <Link
              href="/contact"
              className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                pathname === "/contact"
                  ? "bg-cream-100 text-navy-900 font-semibold"
                  : "text-slate-700"
              }`}
            >
              Contact Us
            </Link>

            <div className="pt-3">
              <button
                type="button"
                onClick={handleApplyClick}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-accent-600 px-4 py-3 text-sm font-semibold text-white hover:bg-accent-500 cursor-pointer"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
