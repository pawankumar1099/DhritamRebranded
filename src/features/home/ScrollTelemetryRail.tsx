"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { GlassIcons } from "@/components/ui/GlassIcons";
import { DHRITAM_EASE } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export interface DialStepItem {
  id: string;
  num: string;
  title: string;
  groupLabel: string;
  color: string;
  icon: ReactNode;
}

const DIAL_ITEMS: DialStepItem[] = [
  {
    id: "initial",
    num: "01",
    title: "Dhritam",
    groupLabel: "Kavach X",
    color: "silver",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 2.5 19.5 7v10L12 21.5 4.5 17V7L12 2.5Z" />
        <path d="M7.5 12h2l1.5-3 2 6 1.5-3h2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "overview-textile",
    num: "02",
    title: "Textile",
    groupLabel: "Dhritam",
    color: "silver",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M6 5.5 10 4h4l4 1.5 2 5.5-3 .8-.8-3V20H7.8V8.8l-.8 3-3-.8 2-5.5Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "overview-modular",
    num: "03",
    title: "Modular",
    groupLabel: "Dhritam",
    color: "blue",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="5" y="7" width="14" height="10" rx="2" />
        <circle cx="9.5" cy="12" r="1.5" fill="currentColor" />
        <circle cx="14.5" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "overview-sensors",
    num: "04",
    title: "Sensors",
    groupLabel: "Dhritam",
    color: "teal",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M3 12h4.5l2-4.5 3 9 2.5-7 1.5 2.5H21" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "benefits-activity",
    num: "05",
    title: "Performance",
    groupLabel: "Benefits",
    color: "orange",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="14.5" cy="5.5" r="2" />
        <path d="M10.5 10.5 14 8l2 3.5h3M9 20l2-5.5-2.5-2.5 2-3.5M14.5 14.5 17 20" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "benefits-rest",
    num: "06",
    title: "Use Cases",
    groupLabel: "Benefits",
    color: "indigo",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="7.5" />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "benefits-patterns",
    num: "07",
    title: "Fueling",
    groupLabel: "Benefits",
    color: "purple",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M4 17.5 9.5 12l4 3.5L20 7.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "insights-continuous",
    num: "08",
    title: "Continuous",
    groupLabel: "Insights",
    color: "blue",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M3.5 12H9M15 12h5.5" strokeLinecap="round" />
        <rect x="9" y="8.5" width="6" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: "insights-multisignal",
    num: "09",
    title: "Holistic",
    groupLabel: "Insights",
    color: "teal",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M4 8h16M4 12h16M4 16h16" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "insights-localfirst",
    num: "10",
    title: "Digital Twin",
    groupLabel: "Insights",
    color: "green",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="7" y="3.5" width="10" height="17" rx="2" />
        <circle cx="12" cy="17.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "community",
    num: "11",
    title: "Ecosystem",
    groupLabel: "Research",
    color: "silver",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <polygon points="12,3.5 20.5,12 12,20.5 3.5,12" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "footer",
    num: "12",
    title: "Footer",
    groupLabel: "Dhritam",
    color: "silver",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M4 14h16" strokeLinecap="round" />
      </svg>
    ),
  },
];

interface ScrollTelemetryRailProps {
  activeIndex?: number;
  scrollProgress?: number;
  lightSurface?: boolean;
  onSelectTarget: (targetId: string) => void;
  onDialScrub?: (nextFloat: number) => void;
  onDialScrubEnd?: (snapIndex: number) => void;
}

const STAGE_WIDTH = 296;
const STAGE_HEIGHT = 480;
const WHEEL_CX = 286;
const WHEEL_CY = 240;
const TICK_RADIUS_OUTER = 240;
const ITEM_RADIUS = 214;
const DEG_PER_ITEM = 24;

const TICK_ANGLES = Array.from({ length: 29 }, (_, i) => 264 - i * 6);

export function ScrollTelemetryRail({
  activeIndex = 0,
  scrollProgress = 0,
  lightSurface = false,
  onSelectTarget,
  onDialScrub,
  onDialScrubEnd,
}: ScrollTelemetryRailProps) {
  const [quickModalOpen, setQuickModalOpen] = useState(false);
  const [isGrabbing, setIsGrabbing] = useState(false);
  const asideRef = useRef<HTMLElement>(null);
  const suppressClickRef = useRef(false);

  const totalItems = DIAL_ITEMS.length;
  const activeFloat = scrollProgress * (totalItems - 1);
  const tickSpinOffset = -(activeFloat * DEG_PER_ITEM) % DEG_PER_ITEM;

  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    startAngleDeg: number;
    startFloat: number;
    latestFloat: number;
  }>({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    startAngleDeg: 0,
    startFloat: 0,
    latestFloat: 0,
  });

  useEffect(() => {
    const getPointerAngleDeg = (clientX: number, clientY: number) => {
      const box = asideRef.current?.getBoundingClientRect();
      if (!box) return 0;
      const cxScreen = box.left + WHEEL_CX;
      const cyScreen = box.top + WHEEL_CY;
      return (Math.atan2(clientY - cyScreen, -(clientX - cxScreen)) * 180) / Math.PI;
    };

    const onPointerMove = (event: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag.active) return;

      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;

      if (!drag.moved) {
        drag.moved = true;
        suppressClickRef.current = true;
        setIsGrabbing(true);
      }

      const currentAngle = getPointerAngleDeg(event.clientX, event.clientY);
      let deltaDeg = currentAngle - drag.startAngleDeg;
      if (deltaDeg > 180) deltaDeg -= 360;
      if (deltaDeg < -180) deltaDeg += 360;

      const nextFloat = Math.max(
        0,
        Math.min(totalItems - 1, drag.startFloat - deltaDeg / DEG_PER_ITEM)
      );
      drag.latestFloat = nextFloat;
      onDialScrub?.(nextFloat);
    };

    const onPointerEnd = () => {
      const drag = dragStateRef.current;
      if (!drag.active) return;
      const didMove = drag.moved;
      const snapIndex = Math.max(
        0,
        Math.min(totalItems - 1, Math.round(drag.latestFloat))
      );
      drag.active = false;
      drag.moved = false;
      setIsGrabbing(false);

      if (didMove) {
        onDialScrubEnd?.(snapIndex);
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 60);
      }
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
    };
  }, [onDialScrub, onDialScrubEnd, totalItems]);

  const handleDialPointerDown = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    const box = asideRef.current?.getBoundingClientRect();
    if (!box) return;
    const cxScreen = box.left + WHEEL_CX;
    const cyScreen = box.top + WHEEL_CY;
    const startAngleDeg =
      (Math.atan2(event.clientY - cyScreen, -(event.clientX - cxScreen)) * 180) /
      Math.PI;

    dragStateRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startY: event.clientY,
      startAngleDeg,
      startFloat: activeFloat,
      latestFloat: activeFloat,
    };
  };

  return (
    <>
      {/* Compact half-on-page rotary dial scroller with React Bits GlassIcons */}
      <aside
        ref={asideRef}
        aria-label="Rotary dial section scroller"
        aria-hidden={activeIndex === 0 || activeIndex === totalItems - 1}
        onPointerDown={handleDialPointerDown}
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            event.stopPropagation();
            event.preventDefault();
            suppressClickRef.current = false;
          }
        }}
        className={cn(
          "fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 touch-none select-none transition-opacity duration-500 md:block",
          activeIndex === 0 || activeIndex === totalItems - 1
            ? "pointer-events-none opacity-0"
            : "pointer-events-auto opacity-100",
          isGrabbing ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{
          width: `${STAGE_WIDTH}px`,
          height: `${STAGE_HEIGHT}px`,
          maxHeight: "100svh",
          maskImage:
            "linear-gradient(transparent 0%, rgb(0, 0, 0) 13%, rgb(0, 0, 0) 87%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(transparent 0%, rgb(0, 0, 0) 13%, rgb(0, 0, 0) 87%, transparent 100%)",
        }}
      >
        <div className="relative h-full w-full">
          {/* Outer tick ring */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div
              style={{
                position: "absolute",
                left: `${WHEEL_CX}px`,
                top: `${WHEEL_CY}px`,
                width: 0,
                height: 0,
              }}
            >
              {TICK_ANGLES.map((baseDeg) => {
                const isMajor = (264 - baseDeg) % 24 === 0;
                const width = isMajor ? 18 : 9;
                const deg = baseDeg + tickSpinOffset;
                return (
                  <div
                    key={baseDeg}
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      width: `${width}px`,
                      height: "1px",
                      background: lightSurface
                        ? "rgba(17, 16, 18, 0.72)"
                        : "rgba(255, 255, 255, 0.85)",
                      opacity: isMajor ? 0.95 : 0.45,
                      transformOrigin: "0px 50%",
                      transform: `rotate(${deg}deg) translateX(${TICK_RADIUS_OUTER - width}px)`,
                    }}
                  />
                );
              })}
            </div>

            {/* Active needle bar at 180deg */}
            <div
              style={{
                position: "absolute",
                top: `${WHEEL_CY - 1}px`,
                left: `${WHEEL_CX - TICK_RADIUS_OUTER - 8}px`,
                width: "28px",
                height: "2px",
                background: lightSurface ? "#111012" : "#ffffff",
              }}
            />
          </div>

          {/* Rotating Menu Nodes along inner left circular arc */}
          {DIAL_ITEMS.map((item, idx) => {
            let delta = idx - activeFloat;
            if (delta > totalItems / 2) delta -= totalItems;
            if (delta < -totalItems / 2) delta += totalItems;

            const angleRad = (delta * DEG_PER_ITEM * Math.PI) / 180;
            const x = WHEEL_CX - ITEM_RADIUS * Math.cos(angleRad);
            const y = WHEEL_CY + ITEM_RADIUS * Math.sin(angleRad);

            const absDelta = Math.abs(delta);
            const opacity = Math.max(0, 1 - absDelta * 0.36);
            const scale = Math.max(0.82, 1 - absDelta * 0.06);
            const rotateDeg = -(delta * DEG_PER_ITEM * 0.72);
            const isActive = idx === activeIndex;
            const visible = opacity > 0.04 && absDelta < 2.6;

            return (
              <div
                key={item.id}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  transformOrigin: "0px 0px",
                  willChange: "transform, opacity",
                  opacity,
                  pointerEvents: visible ? "auto" : "none",
                  transform: `translateX(${x.toFixed(2)}px) translateY(${y.toFixed(2)}px) scale(${scale.toFixed(3)}) rotate(${rotateDeg.toFixed(2)}deg)`,
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectTarget(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group absolute top-0 left-0 flex -translate-y-1/2 cursor-pointer flex-row items-center gap-3 px-2 py-2 whitespace-nowrap text-inherit select-none focus-visible:outline-2 focus-visible:outline-offset-2",
                    lightSurface
                      ? "focus-visible:outline-[#111012]"
                      : "focus-visible:outline-[#ffffff]"
                  )}
                >
                  <span
                    className={cn(
                      "w-[34px] flex-none text-left font-mono text-[10.5px] font-medium tracking-[0.12em] transition-colors duration-200",
                      lightSurface
                        ? isActive
                          ? "text-[#1151ff]"
                          : "text-[#4d4a4e] group-hover:text-[#111012]"
                        : isActive
                          ? "text-[#1151ff] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
                          : "text-[#ffffff]/55 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)] group-hover:text-[#ffffff]"
                    )}
                  >
                    {item.num}
                  </span>

                  <span
                    className={cn(
                      "font-display min-w-[88px] text-left text-[17px] leading-[1.05] tracking-normal transition-colors duration-200",
                      lightSurface
                        ? isActive
                          ? "font-semibold text-[#111012]"
                          : "font-normal text-[#4d4a4e] group-hover:text-[#111012]"
                        : isActive
                          ? "font-semibold text-[#ffffff] drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]"
                          : "font-normal text-[#ffffff]/80 drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)] group-hover:text-[#ffffff]"
                    )}
                  >
                    {item.title}
                  </span>

                  {/* Clear liquid-glass icon using React Bits GlassIcons, visible only on active section */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative flex h-[46px] w-[46px] flex-none items-center justify-center transition-all duration-300",
                      isActive ? "scale-100 opacity-100" : "pointer-events-none scale-75 opacity-0"
                    )}
                  >
                    {isActive ? (
                      <GlassIcons
                        items={[{ icon: item.icon, label: item.title, color: item.color }]}
                        size={46}
                        gap={0}
                        columns={1}
                        roundness={1}
                        refraction={0.9}
                        bevel={0.6}
                        dispersion={0.6}
                        frost={0.15}
                        shine={0.85}
                        tint={lightSurface ? "#1151ff" : "#dfdfdf"}
                        tintOpacity={lightSurface ? 0.14 : 0.06}
                        iconColor={lightSurface ? "#111012" : "#ffffff"}
                        plate="none"
                        tilt={30}
                        spread={0.5}
                        hover="none"
                        parallax={1}
                        labels="none"
                        intro={false}
                        theme={lightSurface ? "light" : "dark"}
                        interactive={false}
                      />
                    ) : null}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </aside>

      {/* DESIGN-nike.md button-icon-circular (40px rounded-full) quick action trigger */}
      <button
        type="button"
        aria-label="Open quick navigation & early access"
        aria-expanded={quickModalOpen}
        onClick={() => setQuickModalOpen((prev) => !prev)}
        className="fixed right-6 bottom-6 z-40 inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#cacacb] bg-[#ffffff] text-[#111111] transition-[transform,border-color,background-color] duration-200 hover:border-[#111111] hover:bg-[#f5f5f5] active:scale-50 active:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className={cn(
            "h-4 w-4 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]",
            quickModalOpen && "rotate-45"
          )}
        >
          <path strokeLinecap="round" d="M8 3v10M3 8h10" />
        </svg>
      </button>

      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {quickModalOpen ? (
            <motion.div
              role="dialog"
              aria-label="Quick actions"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: DHRITAM_EASE }}
              className="fixed right-6 bottom-20 z-40 w-64 origin-bottom-right rounded-none border border-[#cacacb] bg-[#ffffff] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
            >
              <p className="type-caption-sm text-[#707072]">Quick Actions</p>
              <div className="mt-3 flex flex-col gap-2">
                <Link
                  href="/early-access"
                  onClick={() => setQuickModalOpen(false)}
                  className="rounded-full bg-[#111111] px-[16px] py-[10px] text-center text-[14px] font-medium text-[#ffffff] transition-all duration-200 hover:bg-[#2a2a2d] active:scale-50 active:opacity-50"
                >
                  Join early access
                </Link>
                <Link
                  href="/kavach-x"
                  onClick={() => setQuickModalOpen(false)}
                  className="rounded-full bg-[#f5f5f5] px-[16px] py-[10px] text-center text-[14px] font-medium text-[#111111] transition-all duration-200 hover:bg-[#e8e8e9] active:scale-50 active:opacity-50"
                >
                  Kavach X specifications
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setQuickModalOpen(false)}
                  className="rounded-full border border-[#cacacb] bg-[#ffffff] px-[16px] py-[10px] text-center text-[14px] font-medium text-[#111111] transition-all duration-200 hover:border-[#111111] active:scale-50 active:opacity-50"
                >
                  Contact the team
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </MotionConfig>
    </>
  );
}
