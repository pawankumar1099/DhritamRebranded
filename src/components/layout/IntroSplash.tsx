"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import "./IntroSplash.css";

/**
 * Full-screen nearly-black intro splash playing the 2.85s emblem reveal
 * on initial site visit before fading cleanly into the main website.
 */
export function IntroSplash() {
  const [phase, setPhase] = useState<"playing" | "exiting" | "done">("playing");

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const exitDelay = reduceMotion ? 150 : 2850;
    const unmountDelay = exitDelay + 550;

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, exitDelay);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, unmountDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  // Lock wheel/touch scroll behind the splash curtain while the intro plays
  useEffect(() => {
    if (phase !== "playing") return;

    const stopEvent = (e: Event) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };

    window.addEventListener("wheel", stopEvent, { capture: true, passive: false });
    window.addEventListener("touchmove", stopEvent, { capture: true, passive: false });

    return () => {
      window.removeEventListener("wheel", stopEvent, { capture: true });
      window.removeEventListener("touchmove", stopEvent, { capture: true });
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden={phase === "exiting"}
      aria-label="Loading Dhritam"
      className={cn(
        "fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#050507] transition-opacity duration-500 ease-out",
        phase === "exiting"
          ? "pointer-events-none opacity-0"
          : "opacity-100"
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1000 1000"
        fill="none"
        className="h-[120px] w-[120px] sm:h-[144px] sm:w-[144px] md:h-[168px] md:w-[168px]"
      >
        <defs>
          <path
            id="intro-right-lobe"
            d="
              M 516 198
              C 516 120, 610 88, 678 134
              C 728 118, 792 146, 816 206
              C 868 222, 902 276, 892 332
              C 938 370, 948 448, 906 498
              C 922 558, 898 626, 842 658
              C 832 726, 782 778, 718 784
              C 696 842, 640 874, 588 860
              C 548 898, 516 872, 516 818
              Z
            "
          />

          <clipPath id="intro-right-clip">
            <use href="#intro-right-lobe" />
          </clipPath>

          <clipPath id="intro-left-wipe-clip">
            <rect className="intro-left-reveal-rect" x="0" y="0" width="500" height="1000" />
          </clipPath>

          <filter id="intro-soft-bloom" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="12" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <mask id="intro-node-cutouts">
            <rect width="1000" height="1000" fill="#FFFFFF" />
            <circle cx="642" cy="306" r="26" fill="#000000" />
            <circle cx="776" cy="368" r="26" fill="#000000" />
            <circle cx="614" cy="482" r="26" fill="#000000" />
            <circle cx="728" cy="566" r="26" fill="#000000" />
            <circle cx="628" cy="738" r="26" fill="#000000" />
            <circle cx="576" cy="204" r="10" fill="#000000" />
            <circle cx="708" cy="186" r="10" fill="#000000" />
            <circle cx="558" cy="322" r="10" fill="#000000" />
            <circle cx="816" cy="272" r="10" fill="#000000" />
            <circle cx="654" cy="396" r="10" fill="#000000" />
            <circle cx="826" cy="516" r="10" fill="#000000" />
            <circle cx="572" cy="582" r="10" fill="#000000" />
            <circle cx="724" cy="692" r="10" fill="#000000" />
            <circle cx="776" cy="662" r="10" fill="#000000" />
            <circle cx="574" cy="818" r="10" fill="#000000" />
          </mask>
        </defs>

        <g className="intro-logo-lockup">
          <g className="intro-glow-layer" filter="url(#intro-soft-bloom)" opacity="0">
            <g transform="translate(1000, 0) scale(-1, 1)">
              <use href="#intro-right-lobe" fill="#FFFFFF" />
            </g>
            <use href="#intro-right-lobe" stroke="#FFFFFF" strokeWidth="15" />
          </g>

          <g clipPath="url(#intro-left-wipe-clip)">
            <g transform="translate(1000, 0) scale(-1, 1)">
              <use href="#intro-right-lobe" fill="#FFFFFF" />
            </g>
          </g>

          <g mask="url(#intro-node-cutouts)">
            <use
              className="intro-lobe-outline"
              href="#intro-right-lobe"
              stroke="#FFFFFF"
              strokeWidth="15"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            <g
              clipPath="url(#intro-right-clip)"
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line className="intro-trace intro-t1" x1="642" y1="306" x2="776" y2="368" />
              <line className="intro-trace intro-t1" x1="642" y1="306" x2="614" y2="482" />
              <line className="intro-trace intro-t2" x1="776" y1="368" x2="614" y2="482" />
              <line className="intro-trace intro-t2" x1="776" y1="368" x2="728" y2="566" />
              <line className="intro-trace intro-t3" x1="614" y1="482" x2="728" y2="566" />
              <line className="intro-trace intro-t3" x1="728" y1="566" x2="628" y2="738" />

              <line className="intro-trace intro-t2" x1="642" y1="306" x2="576" y2="204" />
              <line className="intro-trace intro-t2" x1="642" y1="306" x2="708" y2="186" />
              <line className="intro-trace intro-t2" x1="642" y1="306" x2="558" y2="322" />
              <line className="intro-trace intro-t2" x1="642" y1="306" x2="654" y2="396" />

              <line className="intro-trace intro-t3" x1="776" y1="368" x2="816" y2="272" />
              <line className="intro-trace intro-t3" x1="776" y1="368" x2="826" y2="516" />

              <line className="intro-trace intro-t3" x1="614" y1="482" x2="654" y2="396" />
              <line className="intro-trace intro-t3" x1="614" y1="482" x2="572" y2="582" />

              <line className="intro-trace intro-t4" x1="728" y1="566" x2="826" y2="516" />
              <line className="intro-trace intro-t4" x1="728" y1="566" x2="776" y2="662" />
              <line className="intro-trace intro-t4" x1="728" y1="566" x2="724" y2="692" />

              <line className="intro-trace intro-t4" x1="628" y1="738" x2="572" y2="582" />
              <line className="intro-trace intro-t4" x1="628" y1="738" x2="724" y2="692" />
              <line className="intro-trace intro-t4" x1="628" y1="738" x2="574" y2="818" />

              <line className="intro-trace intro-t4" x1="576" y1="204" x2="576" y2="112" />
              <line className="intro-trace intro-t4" x1="708" y1="186" x2="726" y2="116" />
              <line className="intro-trace intro-t4" x1="816" y1="272" x2="904" y2="288" />
              <line className="intro-trace intro-t4" x1="776" y1="368" x2="936" y2="396" />
              <line className="intro-trace intro-t4" x1="826" y1="516" x2="926" y2="532" />
              <line className="intro-trace intro-t4" x1="776" y1="662" x2="862" y2="672" />
              <line className="intro-trace intro-t4" x1="724" y1="692" x2="806" y2="758" />
              <line className="intro-trace intro-t4" x1="628" y1="738" x2="652" y2="882" />
              <line className="intro-trace intro-t4" x1="574" y1="818" x2="574" y2="886" />
              <line className="intro-trace intro-t4" x1="572" y1="582" x2="514" y2="616" />
              <line className="intro-trace intro-t4" x1="558" y1="322" x2="514" y2="342" />
              <line className="intro-trace intro-t4" x1="614" y1="482" x2="514" y2="482" />
            </g>

            <g fill="#FFFFFF">
              <circle className="intro-node-pop intro-h1" cx="642" cy="306" r="39" />
              <circle className="intro-node-pop intro-h2" cx="776" cy="368" r="39" />
              <circle className="intro-node-pop intro-h3" cx="614" cy="482" r="39" />
              <circle className="intro-node-pop intro-h4" cx="728" cy="566" r="39" />
              <circle className="intro-node-pop intro-h5" cx="628" cy="738" r="39" />
            </g>

            <g fill="#FFFFFF">
              <circle className="intro-node-pop intro-n-term" cx="576" cy="204" r="19" />
              <circle className="intro-node-pop intro-n-term" cx="708" cy="186" r="19" />
              <circle className="intro-node-pop intro-n-term" cx="558" cy="322" r="19" />
              <circle className="intro-node-pop intro-n-term" cx="816" cy="272" r="19" />
              <circle className="intro-node-pop intro-n-term" cx="654" cy="396" r="19" />
              <circle className="intro-node-pop intro-n-term" cx="826" cy="516" r="19" />
              <circle className="intro-node-pop intro-n-term" cx="572" cy="582" r="19" />
              <circle className="intro-node-pop intro-n-term" cx="724" cy="692" r="19" />
              <circle className="intro-node-pop intro-n-term" cx="776" cy="662" r="19" />
              <circle className="intro-node-pop intro-n-term" cx="574" cy="818" r="19" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
