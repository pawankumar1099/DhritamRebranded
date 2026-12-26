"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import styles from "./EcosystemReviews.module.css";

interface EcosystemReviewItem {
  tag: string;
  quote: string;
  role: string;
}

const REVIEWS: EcosystemReviewItem[] = [
  {
    tag: "SO COMFORTABLE",
    quote:
      "I honestly forgot the sensors were even there ten minutes into my run. Nothing pinches or slips like a chest strap.",
    role: "ARJUN MEHTA · RUNNER",
  },
  {
    tag: "EASY TO WASH",
    quote:
      "It takes two seconds to pop the small pod out before laundry. I just clip it back in the next morning.",
    role: "PRIYA SHARMA · GYM GOER",
  },
  {
    tag: "CLEAR TO READ",
    quote:
      "Checking my heart beat on my phone after work without sticky pads or wires feels so much simpler.",
    role: "ROHAN KULKARNI · DAILY WEARER",
  },
  {
    tag: "NO GUESSWORK",
    quote:
      "I really like that the app just tells me when movement broke the signal instead of making up fake numbers.",
    role: "MEERA DESAI · TRACK COACH",
  },
];

const DOUBLED_REVIEWS = [...REVIEWS, ...REVIEWS];

const ECOSYSTEM_FAQS = [
  {
    q: "Who is Kavach X made for?",
    a: "Anyone who wants to understand their body better—runners, gym-goers, busy desk workers, active adults, and coaches—without wearing a bulky strap all day.",
  },
  {
    q: "What can the vest track right now?",
    a: "Right now, our working vest reads your heart's electrical beat (ECG) from your chest. Heart rate, recovery, breathing, movement, and skin temperature are currently in testing and development.",
  },
  {
    q: "Can I wash it like my other clothes?",
    a: "Yes. Just pop the small snap-on pod out of the front pocket before washing, let the vest dry, and click it right back in.",
  },
  {
    q: "Is my health data kept private?",
    a: "Yes. In our first version, your recordings stay right on your own phone. You can save a copy or delete everything anytime, and bosses cannot track workers.",
  },
  {
    q: "What if my phone disconnects while I move?",
    a: "The app lets you know right away and marks the gap clearly on your timeline. We never fill in missing moments with made-up numbers.",
  },
  {
    q: "Is this a medical device?",
    a: "No. Kavach X is built for everyday wellness and personal awareness. It does not diagnose, treat, or prevent any medical condition.",
  },
  {
    q: "How can I try Kavach X first?",
    a: "Leave your details on the Early Access page. We will email you directly as soon as testing spots and release updates open up.",
  },
];

export function EcosystemReviews({ isActive = true }: { isActive?: boolean }) {
  const [paused, setPaused] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileTab, setMobileTab] = useState<"reviews" | "faq">("reviews");
  const isTrackPaused = paused || !isActive;

  return (
    <div className="relative flex h-full w-full items-center bg-[#111111] pt-14 text-[#ffffff]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-center px-6 sm:px-8 lg:px-12 md:pr-[248px] lg:pr-[285px]">
        {/* Mobile switcher so both panels stay crisp inside 100svh on small phones */}
        <div className="mb-3 flex w-fit rounded-full border border-white/12 bg-[#17171a] p-1 md:hidden">
          <button
            type="button"
            onClick={() => setMobileTab("reviews")}
            className={cn(
              "rounded-full px-4 py-1 text-[12px] font-medium transition-colors",
              mobileTab === "reviews"
                ? "bg-[#ffffff] text-[#111111]"
                : "text-[#cacacb]"
            )}
          >
            Reviews
          </button>
          <button
            type="button"
            onClick={() => setMobileTab("faq")}
            className={cn(
              "rounded-full px-4 py-1 text-[12px] font-medium transition-colors",
              mobileTab === "faq"
                ? "bg-[#ffffff] text-[#111111]"
                : "text-[#cacacb]"
            )}
          >
            FAQ
          </button>
        </div>

        <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Left side: Human testimonials with pause/play control */}
          <div
            className={cn(
              "flex flex-col gap-3.5",
              mobileTab !== "reviews" && "hidden md:flex"
            )}
          >
            <div className="flex items-center justify-between gap-4 rounded-[22px] border border-white/10 bg-[#17171a]/95 px-5 py-4 shadow-[0_18px_48px_rgba(0,0,0,0.4)]">
              <div className="flex items-center gap-3.5">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                  className="h-7 w-7 shrink-0 text-[#facc15]"
                >
                  <path
                    d="M18 6c-3.5 5-8.5 8-13 8.5M18 11c-3 4.2-7 6.8-11 7.2M18 16c-2.3 3.2-5.4 5.2-8.5 5.6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18 6c3.5 5 8.5 8 13 8.5M18 11c3 4.2 7 6.8 11 7.2M18 16c2.3 3.2 5.4 5.2 8.5 5.6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10 29c2.5-3.2 5.2-4.8 8-4.8s5.5 1.6 8 4.8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>

                <div>
                  <p className="text-[14px] tracking-[0.14em] text-[#9e9ea0] uppercase">
                    WHAT PEOPLE SAY
                  </p>
                  <p className="mt-0.5 text-[14px] leading-snug font-medium text-[#ffffff]">
                    Honest notes from early wearers
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPaused((prev) => !prev)}
                aria-label={paused ? "Resume animated reviews" : "Pause animated reviews"}
                aria-pressed={paused}
                className="relative inline-flex h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[#ffffff] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#facc15]"
              >
                <svg
                  viewBox="0 0 42 42"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                >
                  <circle
                    cx="21"
                    cy="21"
                    r="18"
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="21"
                    cy="21"
                    r="18"
                    fill="none"
                    stroke="#facc15"
                    strokeWidth="1.8"
                    strokeDasharray="113.1"
                    strokeLinecap="round"
                    className={`${styles.progressArc} ${isTrackPaused ? styles.progressArcPaused : ""}`}
                  />
                </svg>

                {paused ? (
                  <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5 translate-x-[0.5px]">
                    <path d="M4.5 3.2 12.5 8l-8 4.8V3.2Z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5">
                    <rect x="4" y="3.2" width="2.6" height="9.6" rx="0.6" />
                    <rect x="9.4" y="3.2" width="2.6" height="9.6" rx="0.6" />
                  </svg>
                )}
              </button>
            </div>

            <div className={`relative h-[min(365px,50svh)] overflow-hidden ${styles.marqueeViewport}`}>
              <div
                className={`${styles.marqueeTrack} ${isTrackPaused ? styles.marqueeTrackPaused : ""}`}
              >
                {DOUBLED_REVIEWS.map((review, index) => (
                  <article
                    key={`${review.tag}-${index}`}
                    aria-hidden={index >= REVIEWS.length}
                    className="mb-3 rounded-[20px] border border-white/10 bg-[#17171a]/95 p-5 shadow-[0_12px_28px_rgba(0,0,0,0.35)]"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#facc15]"
                      />
                      <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#e4e4e7] uppercase">
                        {review.tag}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[14px] leading-[1.48] text-[#f4f4f5]">
                      {review.quote}
                    </p>

                    <p className="mt-3 font-mono text-[10px] tracking-[0.1em] text-[#9e9ea0] uppercase">
                      {review.role}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right-of-center FAQ accordion matching reference minimal hairline list */}
          <div
            className={cn(
              "w-full",
              mobileTab !== "faq" && "hidden md:block"
            )}
          >
            <h2 className="font-display text-[26px] leading-[1.1] font-semibold tracking-[-0.025em] text-[#ffffff] sm:text-[34px]">
              Quick answers
              <br />
              before you start.
            </h2>

            <div className="mt-5 border-t border-white/15">
              {ECOSYSTEM_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="border-b border-white/15">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-[13.5px] font-medium text-[#e4e4e7] transition-colors hover:text-[#ffffff] sm:text-[14.5px]"
                    >
                      <span>{item.q}</span>
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 text-[#9e9ea0] transition-transform duration-200",
                          isOpen && "rotate-45 text-[#facc15]"
                        )}
                      >
                        <path strokeLinecap="round" d="M8 2.5v11M2.5 8h11" />
                      </svg>
                    </button>

                    {isOpen ? (
                      <p className="pr-6 pb-3 text-[12.5px] leading-[1.5] text-[#a1a1aa]">
                        {item.a}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
