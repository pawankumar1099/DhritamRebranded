"use client";

import Image from "next/image";
import { cldImage, cldVideo } from "@/lib/media";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { TopNav } from "@/components/layout/TopNav";
import { Iphone } from "@/components/ui/iphone";
import { EcosystemReviews } from "@/features/home/EcosystemReviews";
import { KavachXHero } from "@/features/home/KavachXHero";
import { ScrollTelemetryRail } from "@/features/home/ScrollTelemetryRail";
import { cn } from "@/lib/cn";

function IphoneVideoFrame({
  videoSrc,
  isActive,
  ariaLabel,
}: {
  videoSrc: string;
  isActive: boolean;
  ariaLabel: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-end pr-6 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none md:pr-72 lg:pr-[430px] xl:pr-[470px]",
        isActive
          ? "translate-y-0 scale-100 opacity-100 delay-75"
          : "translate-y-4 scale-[0.97] opacity-0 delay-0"
      )}
    >
      <Iphone
        videoSrc={videoSrc}
        videoActive={isActive}
        className="w-[min(230px,31svh)] shrink-0"
        aria-label={ariaLabel}
      />
    </div>
  );
}

interface EditorialScene {
  id: string;
  groupId: string;
  subId: string;
  eyebrow: string;
  headline: string;
  paragraphs: string[];
  linkLabel: string;
  linkHref: string;
  pillLabel?: string;
  pillHref?: string;
  renderVisual: (isActive: boolean) => ReactNode;
}

const EDITORIAL_SCENES: EditorialScene[] = [
  {
    id: "overview-textile",
    groupId: "initial",
    subId: "overview-textile",
    eyebrow: "Who We Are · Kavach X",
    headline: "A Regular Vest.\nWith Sensors\nBuilt Right In.",
    paragraphs: [
      "We are Dhritam. We make everyday clothes that help you understand your body better, starting with our smart inner vest, Kavach X.",
      "Soft sensors sit inside the fabric against your chest. There are no sticky patches, no tight plastic straps, and no wires.",
      "Wear it like a normal undershirt. Forget it is even smart.",
    ],
    linkLabel: "See how the vest is made",
    linkHref: "/kavach-x",
    renderVisual: () => (
      <div className="relative h-full w-full">
        <Image
          src={cldImage("textile-garment")}
          alt="Kavach X smart garment with integrated chest electrodes and detachable pod"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover object-[70%_20%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(17,17,17,0.96) 0%, rgba(17,17,17,0.82) 28%, rgba(17,17,17,0.28) 54%, rgba(17,17,17,0) 76%)",
          }}
        />
      </div>
    ),
  },
  {
    id: "overview-modular",
    groupId: "initial",
    subId: "overview-modular",
    eyebrow: "How It Works · Snap-On Pod",
    headline: "One Tiny Pod.\nSnap Off To Wash.\nSnap On To Track.",
    paragraphs: [
      "All the smart parts fit inside one small, light pod that clicks right into the front of the vest and connects to your phone.",
      "On laundry day, pop the pod out and wash the shirt like your normal clothes. Clip it back in once it is dry.",
      "No special hassle. Made for real everyday life.",
    ],
    linkLabel: "See how the hardware works",
    linkHref: "/technology",
    renderVisual: () => (
      <div className="relative h-full w-full">
        <Image
          src={cldImage("module")}
          alt="Kavach X detachable smart sensing module beside garment dock"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover object-[72%_50%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(17,17,17,0.92) 0%, rgba(17,17,17,0.72) 28%, rgba(17,17,17,0.22) 52%, rgba(17,17,17,0) 74%)",
          }}
        />
      </div>
    ),
  },
  {
    id: "overview-sensors",
    groupId: "initial",
    subId: "overview-sensors",
    eyebrow: "What It Tracks · Sensors",
    headline: "Your Heart Today.\nMore Signals\nOn The Way.",
    paragraphs: [
      "Today, Kavach X reads your heart's electrical beat (ECG) straight from your chest, where the reading is strongest and clearest.",
      "We are also testing heart rate, recovery, breathing, movement, and skin temperature so you get a fuller picture of your day.",
      "We always tell you honestly what works now and what is still in testing.",
    ],
    linkLabel: "See what it measures",
    linkHref: "/technology",
    renderVisual: () => (
      <div className="relative h-full w-full">
        <Image
          src={cldImage("sensors")}
          alt="Dhritam Kavach X integrated torso sensor nodes and conductive routing"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover object-[62%_50%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(17,17,17,0.92) 0%, rgba(17,17,17,0.65) 28%, rgba(17,17,17,0.18) 48%, rgba(17,17,17,0) 70%)",
          }}
        />
      </div>
    ),
  },
  {
    id: "benefits-activity",
    groupId: "benefits",
    subId: "benefits-activity",
    eyebrow: "Benefits · Performance",
    headline: "Train Smarter.\nSee How Hard\nYou Really Push.",
    paragraphs: [
      "Watch how your heart reacts the moment you run faster, lift heavier, or push through a tough workout.",
      "Since the sensors are built into the vest, nothing slides down when you sweat or squeezes tight around your ribs.",
      "Move freely. Know when to push and when to slow down.",
    ],
    linkLabel: "See the workout fit",
    linkHref: "/kavach-x",
    renderVisual: () => (
      <div className="relative h-full w-full">
        <Image
          src={cldImage("activity")}
          alt="Athlete training with battle ropes wearing Kavach X smart garment"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover object-[68%_32%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(17,17,17,0.9) 0%, rgba(17,17,17,0.62) 28%, rgba(17,17,17,0.16) 50%, rgba(17,17,17,0) 72%)",
          }}
        />
      </div>
    ),
  },
  {
    id: "benefits-rest",
    groupId: "benefits",
    subId: "benefits-rest",
    eyebrow: "Benefits · Who It Is For",
    headline: "Made For Every\nBody, Goal, And\nDaily Routine.",
    paragraphs: [
      "Built for runners, gym-goers, busy office workers, active adults, and coaches who want simple, clear updates from their body.",
      "Wear Kavach X during hard workouts, long desk hours, quiet evenings at home, or team wellness programs.",
      "Strong enough for training. Soft enough for everyday life.",
    ],
    linkLabel: "See fit and sizes",
    linkHref: "/kavach-x",
    renderVisual: () => (
      <div className="relative h-full w-full">
        <Image
          src={cldImage("usecases")}
          alt="Kavach X worn across work, strength training, running, and physiological research"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover object-[86%_50%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(17,17,17,0.92) 0%, rgba(17,17,17,0.58) 28%, rgba(17,17,17,0.12) 46%, rgba(17,17,17,0) 65%)",
          }}
        />
      </div>
    ),
  },
  {
    id: "benefits-patterns",
    groupId: "benefits",
    subId: "benefits-patterns",
    eyebrow: "Benefits · Daily Energy",
    headline: "Know When To\nFuel, Drink, And\nTake A Break.",
    paragraphs: [
      "Hot weather, long workouts, and stressful days all make your heart work a little harder.",
      "Seeing your sessions side by side helps you spot when you are worn out, drink enough water, and rest before you burn out.",
      "Simple daily habits. Better energy tomorrow.",
    ],
    linkLabel: "See what the app shows",
    linkHref: "/app",
    renderVisual: () => (
      <div className="relative h-full w-full">
        <Image
          src={cldImage("fueling")}
          alt="Athletes hydrating and recovering outdoors after a session"
          fill
          sizes="100vw"
          unoptimized
          className="object-cover object-[72%_20%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(17,17,17,0.96) 0%, rgba(17,17,17,0.88) 28%, rgba(17,17,17,0.45) 46%, rgba(17,17,17,0.08) 68%, rgba(17,17,17,0) 85%)",
          }}
        />
      </div>
    ),
  },
  {
    id: "insights-continuous",
    groupId: "insights",
    subId: "insights-continuous",
    eyebrow: "The App · All-Day Sync",
    headline: "Pairs In Seconds.\nFollows Your Day,\nNot Just A Moment.",
    paragraphs: [
      "Open the Dhritam app, tap Pair, and your vest connects to your phone over Bluetooth.",
      "It tracks full sessions through work, workouts, and cooldowns. If the vest ever shifts and breaks contact, the app clearly marks the gap.",
      "Real data you can actually trust.",
    ],
    linkLabel: "Explore the app",
    linkHref: "/app",
    renderVisual: (isActive) => (
      <IphoneVideoFrame
        videoSrc={cldVideo("mockup-1")}
        isActive={isActive}
        ariaLabel="Dhritam mobile app pairing and continuous vest sync preview"
      />
    ),
  },
  {
    id: "insights-multisignal",
    groupId: "insights",
    subId: "insights-multisignal",
    eyebrow: "The App · One Simple View",
    headline: "Every Body Signal\nTogether In\nOne Place.",
    paragraphs: [
      "No more switching between three different apps just to check how you feel.",
      "Kavach X brings your live heart beat together with readiness, breathing, and skin temperature tools we are building next.",
      "One clean screen. Easy to read at a glance.",
    ],
    linkLabel: "See upcoming features",
    linkHref: "/technology",
    renderVisual: (isActive) => (
      <IphoneVideoFrame
        videoSrc={cldVideo("mockup-2")}
        isActive={isActive}
        ariaLabel="Dhritam Readiness, Heart Rate, and Respiration holistic channels preview"
      />
    ),
  },
  {
    id: "insights-localfirst",
    groupId: "insights",
    subId: "insights-localfirst",
    eyebrow: "The App · Your Privacy",
    headline: "Built Around You.\nKept Private\nOn Your Phone.",
    paragraphs: [
      "Every body is different. Over time, your saved sessions show what is normal for you, not just an average stranger.",
      "In our first version, your recordings stay right on your own phone. You decide when to save a copy or delete them.",
      "Your body. Your data. Always yours.",
    ],
    linkLabel: "Read our privacy promise",
    linkHref: "/privacy",
    renderVisual: (isActive) => (
      <IphoneVideoFrame
        videoSrc={cldVideo("mockup-3")}
        isActive={isActive}
        ariaLabel="Dhritam Vitals view showing ECG Rhythm, Posture and Load, and Body Temp"
      />
    ),
  },
];

const TOTAL_STEPS = 1 + EDITORIAL_SCENES.length + 2; // 1 Hero + 9 chapters + 1 Ecosystem + 1 Footer = 12

const GROUP_FIRST_STEP: Record<string, number> = {
  initial: 0,
  benefits: 4,
  insights: 7,
  community: 10,
  footer: 11,
};

export function ScrollytellingHome() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dialFloat, setDialFloat] = useState(0);
  const [settleTick, setSettleTick] = useState(0);

  const dialFloatRef = useRef(0);
  const lockUntilRef = useRef(0);
  const isScrubbingRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  // Smooth circular interpolation for rotary dial rotation on each discrete shift
  useEffect(() => {
    if (isScrubbingRef.current) return;
    const target = activeIndex;
    const start = dialFloatRef.current;
    if (Math.abs(target - start) < 0.001) {
      dialFloatRef.current = target;
      return;
    }

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      dialFloatRef.current = target;
      const frame = requestAnimationFrame(() => setDialFloat(target));
      return () => cancelAnimationFrame(frame);
    }

    let rafId = 0;
    const duration = 520;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const nextValue = start + (target - start) * eased;
      dialFloatRef.current = nextValue;
      setDialFloat(nextValue);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        dialFloatRef.current = target;
        setDialFloat(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeIndex, settleTick]);

  const stepBy = useCallback((direction: 1 | -1) => {
    const now = performance.now();
    if (now < lockUntilRef.current) return;
    lockUntilRef.current = now + 560;
    setActiveIndex((prev) =>
      Math.max(0, Math.min(TOTAL_STEPS - 1, prev + direction))
    );
  }, []);

  const jumpToStep = useCallback((stepIndex: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_STEPS - 1, stepIndex));
    isScrubbingRef.current = false;
    lockUntilRef.current = performance.now() + 560;
    setActiveIndex(clamped);
  }, []);

  const handleDialScrub = useCallback((nextFloat: number) => {
    isScrubbingRef.current = true;
    const clamped = Math.max(0, Math.min(TOTAL_STEPS - 1, nextFloat));
    dialFloatRef.current = clamped;
    setDialFloat(clamped);
    const nearest = Math.round(clamped);
    setActiveIndex((prev) => (prev === nearest ? prev : nearest));
  }, []);

  const handleDialScrubEnd = useCallback((snapIndex: number) => {
    isScrubbingRef.current = false;
    const clamped = Math.max(0, Math.min(TOTAL_STEPS - 1, snapIndex));
    lockUntilRef.current = performance.now() + 300;
    setActiveIndex(clamped);
    setSettleTick((t) => t + 1);
  }, []);

  // Intercept wheel + keyboard globally on `/` so tiny scroll shifts move 1 chapter cleanly with no page scrollbar
  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;
      event.preventDefault();

      const now = performance.now();
      if (now < lockUntilRef.current) return;

      const deltaY =
        event.deltaMode === 1
          ? event.deltaY * 40
          : event.deltaMode === 2
            ? event.deltaY * window.innerHeight
            : event.deltaY;

      if (Math.abs(deltaY) < 6) return;
      stepBy(deltaY > 0 ? 1 : -1);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        stepBy(1);
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        stepBy(-1);
      } else if (event.key === "Home") {
        event.preventDefault();
        jumpToStep(0);
      } else if (event.key === "End") {
        event.preventDefault();
        jumpToStep(TOTAL_STEPS - 1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [stepBy, jumpToStep]);

  const handleSelectTarget = useCallback(
    (targetId: string) => {
      if (targetId === "initial") {
        jumpToStep(0);
        return;
      }
      const editorialIndex = EDITORIAL_SCENES.findIndex((s) => s.id === targetId);
      if (editorialIndex >= 0) {
        jumpToStep(editorialIndex + 1);
        return;
      }
      if (targetId in GROUP_FIRST_STEP) {
        jumpToStep(GROUP_FIRST_STEP[targetId]);
      }
    },
    [jumpToStep]
  );

  const scrollProgress = TOTAL_STEPS > 1 ? dialFloat / (TOTAL_STEPS - 1) : 0;

  return (
    <div
      onTouchStart={(e) => {
        touchStartYRef.current = e.touches[0]?.clientY ?? null;
      }}
      onTouchEnd={(e) => {
        const startY = touchStartYRef.current;
        const endY = e.changedTouches[0]?.clientY;
        touchStartYRef.current = null;
        if (startY === null || endY === undefined) return;
        const diff = startY - endY;
        if (Math.abs(diff) >= 24) {
          stepBy(diff > 0 ? 1 : -1);
        }
      }}
      className="relative h-svh w-full overflow-hidden bg-[#111111] text-[#ffffff]"
    >
      <TopNav heroSection={activeIndex === 0} />

      <ScrollTelemetryRail
        activeIndex={activeIndex}
        scrollProgress={scrollProgress}
        onSelectTarget={handleSelectTarget}
        onDialScrub={handleDialScrub}
        onDialScrubEnd={handleDialScrubEnd}
      />

      {/* LOCKED 100svh VIEWPORT STAGE: zero scrollbars, discrete 1-flick transitions */}
      <div className="relative h-full w-full overflow-hidden bg-[#111111] text-[#ffffff]">
        {/* SCENE 0: Opening DHRITAM Unmask Trail Hero */}
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            activeIndex === 0
              ? "z-20 opacity-100"
              : "pointer-events-none z-0 opacity-0"
          )}
        >
          <KavachXHero
            onContinue={() => jumpToStep(1)}
            isActive={activeIndex === 0}
          />
        </div>

        {/* CHAPTER SCENES 1-10: exact Performr split composition matching media_1797782384501_3f1e0af4.jpg */}
        {EDITORIAL_SCENES.map((scene, idx) => {
          const sceneStep = idx + 1;
          const isCurrent = activeIndex === sceneStep;
          const isPast = activeIndex > sceneStep;
          const hiddenShift = isPast ? "-translate-y-3" : "translate-y-4";
          const isVideoScene = scene.groupId === "insights";

          return (
            <div
              key={scene.id}
              aria-hidden={!isCurrent}
              className={cn(
                "absolute inset-0 transition-opacity duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isCurrent
                  ? "z-20 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              )}
            >
              {/* Full-bleed stage visual with subtle settle */}
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 bg-[#111111] transition-transform duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none",
                  !isVideoScene && (isCurrent ? "scale-100" : "scale-[1.035]")
                )}
              >
                {scene.renderVisual(isCurrent)}
              </div>

              {/* Left-aligned editorial column matching Performr section layout */}
              <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-center px-6 sm:px-8 lg:px-12">
                <div className="max-w-[460px]">
                  <div
                    className={cn(
                      "transition-[transform,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none",
                      isCurrent
                        ? "translate-y-0 opacity-100 duration-500 delay-75"
                        : cn(hiddenShift, "opacity-0 duration-300 delay-0")
                    )}
                  >
                    <p className="text-[13px] font-medium text-[#cacacb]">
                      {scene.eyebrow}
                    </p>
                    <div
                      className={cn(
                        "mt-3 mb-7 h-px w-full origin-left bg-[#ffffff]/85 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none",
                        isCurrent ? "scale-x-100 delay-100" : "scale-x-50 delay-0"
                      )}
                    />
                  </div>

                  <h2
                    className={cn(
                      "font-display text-[32px] leading-[1.12] font-semibold tracking-[-0.02em] whitespace-pre-line text-[#ffffff] transition-[transform,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none sm:text-[42px]",
                      isCurrent
                        ? "translate-y-0 opacity-100 duration-550 delay-125"
                        : cn(hiddenShift, "opacity-0 duration-300 delay-0")
                    )}
                  >
                    {scene.headline}
                  </h2>

                  <div
                    className={cn(
                      "mt-6 space-y-4 text-[14px] leading-[1.55] text-[#e5e5e5] transition-[transform,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none sm:text-[15px]",
                      isCurrent
                        ? "translate-y-0 opacity-100 duration-550 delay-175"
                        : cn(hiddenShift, "opacity-0 duration-300 delay-0")
                    )}
                  >
                    {scene.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <div
                    className={cn(
                      "mt-7 flex flex-wrap items-center gap-5 transition-[transform,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none",
                      isCurrent
                        ? "translate-y-0 opacity-100 duration-550 delay-225"
                        : cn(hiddenShift, "opacity-0 duration-300 delay-0")
                    )}
                  >
                    {scene.pillLabel && scene.pillHref ? (
                      <Link
                        href={scene.pillHref}
                        className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#ffffff] px-[32px] text-[16px] font-medium text-[#111111] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#f2f2f2] active:translate-y-0 active:scale-50 active:opacity-50"
                      >
                        {scene.pillLabel}
                      </Link>
                    ) : null}

                    <Link
                      href={scene.linkHref}
                      className="group inline-flex items-center gap-1.5 border-b border-[#ffffff] pb-0.5 text-[15px] font-medium text-[#ffffff] transition-opacity duration-200 hover:opacity-80"
                    >
                      <span>{scene.linkLabel}.</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* SCENE 10: Ecosystem animated reviews showcase on left; right side empty */}
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            activeIndex === TOTAL_STEPS - 2
              ? "z-20 opacity-100"
              : "pointer-events-none z-0 opacity-0"
          )}
        >
          <EcosystemReviews isActive={activeIndex === TOTAL_STEPS - 2} />
        </div>

        {/* FINAL SCENE 11: Monumental monochrome footer */}
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            activeIndex === TOTAL_STEPS - 1
              ? "z-20 opacity-100"
              : "pointer-events-none z-0 opacity-0"
          )}
        >
          <SiteFooter fullscreen />
        </div>

        {/* Mobile bottom dot strip (rail is md+ per Performr spec) */}
        <div className="fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#111111]/70 px-3 py-1.5 backdrop-blur-sm md:hidden">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Jump to chapter ${i + 1}`}
              onClick={() => jumpToStep(i)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === activeIndex ? "w-5 bg-[#ffffff]" : "w-1.5 bg-[#ffffff]/40"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
