"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface IphoneProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  videoSrc?: string;
  videoActive?: boolean;
  children?: ReactNode;
}

/**
 * Hardware iPhone 15/16 Pro SVG-framed mockup matching Magic UI dimensions (433x882).
 * Renders children, image `src`, or looping `videoSrc` inside the OLED bezel aperture.
 */
export function Iphone({
  src,
  videoSrc,
  videoActive = true,
  children,
  className,
  ...props
}: IphoneProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !videoActive) {
      video.pause();
      return;
    }
    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Ignore strict browser autoplay rejections cleanly.
      });
    }
  }, [videoSrc, videoActive]);

  return (
    <div
      className={cn(
        "relative inline-block aspect-[433/882] select-none",
        className ?? "w-[240px]"
      )}
      {...props}
    >
      {/* Inner OLED screen cutout aligned strictly to SVG bezel aperture */}
      <div className="absolute top-[2.15%] right-[4.85%] bottom-[2.15%] left-[4.85%] overflow-hidden rounded-[11.5%/5.6%] bg-[#09090b]">
        {videoSrc ? (
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="size-full object-cover"
          />
        ) : src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt=""
            className="size-full object-cover"
          />
        ) : null}

        {/* Foreground live UI layer */}
        {children ? <div className="relative z-10 size-full">{children}</div> : null}
      </div>

      {/* Hardware Titanium Outer Bezel + Side Buttons + Dynamic Island */}
      <svg
        viewBox="0 0 433 882"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none relative z-20 size-full"
      >
        {/* Outer frame with inner OLED aperture subtracted so screen media/children show through */}
        <path
          d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73ZM21.25 74.75C21.25 43.9601 46.2101 19 77 19H355.5C386.29 19 411.25 43.9601 411.25 74.75V807.25C411.25 838.04 386.29 863 355.5 863H77C46.2101 863 21.25 838.04 21.25 807.25V74.75Z"
          fill="#262629"
          fillRule="evenodd"
          clipRule="evenodd"
        />
        {/* Inner stepped bezel cutout via evenodd */}
        <path
          d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74ZM21.25 74.75C21.25 43.9601 46.2101 19 77 19H355.5C386.29 19 411.25 43.9601 411.25 74.75V807.25C411.25 838.04 386.29 863 355.5 863H77C46.2101 863 21.25 838.04 21.25 807.25V74.75Z"
          fill="#141416"
          fillRule="evenodd"
          clipRule="evenodd"
        />
        {/* Subtle outer metallic specular highlight */}
        <rect
          x="3"
          y="1"
          width="426"
          height="880"
          rx="72"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.2"
        />
        {/* Side Hardware Buttons (Left: Action + Vol Up/Down, Right: Power) */}
        <path d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z" fill="#3a3a3e" />
        <path d="M0 234C0 233.448 0.447715 233 1 233H3V295H1C0.447715 295 0 294.552 0 294V234Z" fill="#3a3a3e" />
        <path d="M0 315C0 314.448 0.447715 314 1 314H3V376H1C0.447715 376 0 375.552 0 375V315Z" fill="#3a3a3e" />
        <path d="M429 272H431C431.552 272 432 272.448 432 273V370C432 370.552 431.552 371 431 371H429V272Z" fill="#3a3a3e" />
        {/* Dynamic Island Pill */}
        <rect x="155" y="30" width="122" height="35" rx="17.5" fill="#000000" />
        <circle cx="249" cy="47.5" r="7" fill="#12141a" />
        <circle cx="249" cy="47.5" r="3" fill="#1d2438" />
      </svg>
    </div>
  );
}
