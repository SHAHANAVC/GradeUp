"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Finance", href: "/online-mba/finance" },
  { label: "Logistics & Supply Chain", href: "/online-mba/logistics-and-supply-chain" },
  { label: "HR", href: "/online-mba/hr" },
  { label: "Marketing", href: "/online-mba/marketing" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleApplyClick = () => {
    setMobileOpen(false);
    const el = document.getElementById("lead-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      const firstInput = el.querySelector(
        "input[type='text']"
      ) as HTMLElement | null;
      firstInput?.focus({ preventScroll: true });
    } else {
      router.push("/#lead-form");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-cream-200/80 shadow-[0_2px_16px_rgba(18,40,71,0.05)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-3">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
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

          {/* Direct Flat Desktop Navigation (No Dropdown) */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-navy-900 font-semibold"
                      : "text-slate-600 hover:text-navy-900"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute left-2.5 right-2.5 bottom-0 h-0.5 rounded-full bg-accent-600"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleApplyClick}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-accent-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-accent-500 hover:shadow-md active:scale-[0.98] transition-all cursor-pointer"
            >
              Apply Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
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
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-cream-100 text-navy-900 font-semibold border-l-4 border-accent-600"
                      : "text-slate-700 hover:bg-cream-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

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
