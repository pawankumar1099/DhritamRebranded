"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { DHRITAM_EASE } from "@/components/ui/Reveal";
import { PRIMARY_NAV, UTILITY_NAV } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Navigation strictly preserving DESIGN-nike.md tokens & pill shapes:
 * - On the scrollytelling homepage (`/`), renders a transparent fixed top bar
 *   matching Performr's full-bleed viewport overlay (`h-[64px]`), with clean brand
 *   mark left, centered links, and pill CTA right.
 * - On inner pages, renders Nike's two-tier white catalog bar (`utility-bar` + `primary-nav`).
 */
interface TopNavProps {
  lightOverlay?: boolean;
  heroSection?: boolean;
}

export function TopNav({
  lightOverlay = false,
  heroSection = true,
}: TopNavProps = {}) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      {!isHome ? (
        <div className="hidden h-[36px] bg-[#f5f5f5] text-[#111111] md:block">
          <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-6 sm:px-8 lg:px-12">
            <span className="type-caption-sm text-[#707072]">
              {SITE_CONFIG.productName} · Non-medical physiological wearable prototype
            </span>
            <nav aria-label="Utility links" className="flex items-center gap-3">
              {UTILITY_NAV.map((item, idx) => (
                <span key={item.href} className="inline-flex items-center gap-3">
                  <Link
                    href={item.href}
                    className="type-caption-sm text-[#111111] transition-opacity duration-200 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    {item.label}
                  </Link>
                  {idx < UTILITY_NAV.length - 1 ? (
                    <span aria-hidden="true" className="text-[#cacacb]">
                      |
                    </span>
                  ) : null}
                </span>
              ))}
            </nav>
          </div>
        </div>
      ) : null}

      <header
        className={cn(
          "z-50 transition-all duration-500",
          isHome
            ? "fixed top-3 right-0 left-0 px-3 sm:px-6 lg:px-8"
            : "inset-hairline-bottom sticky top-0 h-[56px] bg-[#ffffff] text-[#111111]"
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 transition-all duration-500",
            isHome
              ? lightOverlay
                ? cn(
                    "h-[56px] rounded-[18px] border pl-4 pr-2 text-[#111012] sm:pl-5 sm:pr-2.5",
                    heroSection
                      ? "border-[#111012]/12 bg-[#f0f1f2]/70 shadow-[0_12px_36px_rgba(0,0,0,0.12)] backdrop-blur-xl"
                      : "border-transparent bg-transparent shadow-none backdrop-blur-none"
                  )
                : cn(
                    "h-[56px] rounded-[18px] border pl-4 pr-2 text-[#ffffff] sm:pl-5 sm:pr-2.5",
                    heroSection
                      ? "border-white/12 bg-[#1a1a1d]/48 shadow-[0_14px_40px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
                      : "border-transparent bg-transparent shadow-none backdrop-blur-none"
                  )
              : "h-full px-6 sm:px-8 lg:px-12"
          )}
        >
          {/* Left: Mobile drawer trigger + brand mark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={cn(
                "inline-flex h-[36px] w-[36px] items-center justify-center rounded-xl md:hidden",
                isHome && !lightOverlay
                  ? "bg-white/12 text-[#ffffff]"
                  : "bg-[#f5f5f5] text-[#111111]"
              )}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                {mobileOpen ? (
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>

            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-2 text-[16px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2",
                isHome && !lightOverlay
                  ? "text-[#ffffff] focus-visible:outline-[#ffffff]"
                  : "text-[#111012] focus-visible:outline-[#111012]"
              )}
            >
              <Image
                src="/images/dhritam-logo.png"
                alt="Dhritam logo"
                width={32}
                height={32}
                priority
                className={cn(
                  "h-[30px] w-[30px] object-contain transition-[filter] duration-500",
                  (!isHome || lightOverlay) && "invert"
                )}
              />
              <span className="font-display text-[16px] font-semibold tracking-tight">
                {SITE_CONFIG.name}
              </span>
            </Link>
          </div>

          {/* Centered primary links */}
          <nav
            aria-label="Main"
            className={cn(
              "hidden items-center md:flex transition-colors duration-500",
              isHome ? "h-full gap-6 lg:gap-7" : "h-full gap-8"
            )}
          >
            {PRIMARY_NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative inline-flex h-full items-center whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
                    isHome && lightOverlay
                      ? "text-[13.5px] font-medium text-[#111012]/80 hover:text-[#111012] focus-visible:outline-[#111012]"
                      : isHome
                        ? "text-[13.5px] font-medium text-[#ffffff]/85 hover:text-[#ffffff] focus-visible:outline-[#ffffff]"
                        : "type-caption-md text-[#111111] hover:opacity-75 focus-visible:outline-[#111111]"
                  )}
                >
                  <span>{item.label}</span>
                  {isHome ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute right-0 bottom-3 left-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100",
                        lightOverlay ? "bg-[#111012]" : "bg-[#ffffff]"
                      )}
                    />
                  ) : active ? (
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.28, ease: DHRITAM_EASE }}
                      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#111111]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-[#111111]/35 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right action buttons */}
          <div className="flex items-center gap-2">
            {isHome ? (
              <>
                <Link
                  href="/support"
                  className={cn(
                    "hidden h-[40px] items-center justify-center rounded-[12px] px-4 text-[13px] font-medium transition-colors sm:inline-flex",
                    lightOverlay
                      ? "bg-[#111012]/10 text-[#111012] hover:bg-[#111012]/18"
                      : "bg-white/14 text-[#ffffff] hover:bg-white/22"
                  )}
                >
                  Support
                </Link>
                <Link
                  href="/early-access"
                  className="inline-flex h-[40px] items-center justify-center rounded-[12px] bg-[#ebff38] px-4 text-[13px] font-semibold text-[#111111] transition-all hover:bg-[#f4ff70] active:scale-95"
                >
                  Join early access
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/faq"
                  aria-label="Explore FAQ and product details"
                  className="hidden h-[40px] items-center gap-2 rounded-[24px] bg-[#f5f5f5] px-[16px] text-[16px] text-[#707072] transition-colors duration-200 hover:bg-[#ebebeb] hover:text-[#111111] lg:inline-flex"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#111111"
                    strokeWidth="1.75"
                    className="h-4 w-4"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path strokeLinecap="round" d="m20 20-3.5-3.5" />
                  </svg>
                  <span>Search specs</span>
                </Link>
                <Link
                  href="/early-access"
                  aria-label="Early access updates"
                  className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#f5f5f5] text-[#111111] transition-all duration-200 hover:bg-[#e5e5e5] active:scale-50 active:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="h-4 w-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 5v14M5 12h14"
                    />
                  </svg>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Full-height drawer on mobile */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: DHRITAM_EASE }}
              className={cn(
                "fixed inset-x-0 bottom-0 z-50 overflow-y-auto border-t border-[#cacacb] bg-[#ffffff] px-6 py-6 text-[#111111] md:hidden",
                isHome ? "top-[74px]" : "top-[56px]"
              )}
            >
              <ul className="divide-y divide-[#cacacb]">
                {PRIMARY_NAV.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: idx * 0.03,
                      ease: DHRITAM_EASE,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "type-heading-lg group flex items-center justify-between py-6 text-[#111111]",
                        pathname === item.href && "underline underline-offset-4"
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/early-access"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#111111] px-[32px] text-[16px] font-medium text-[#ffffff] transition-transform active:scale-50 active:opacity-50"
                >
                  Join early access
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#f5f5f5] px-[32px] text-[16px] font-medium text-[#111111] transition-transform active:scale-50 active:opacity-50"
                >
                  Contact
                </Link>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
