"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HERO_DATA } from "@/data/dhritam";
import { CircularText } from "@/components/ui/CircularText";
import { RotatingText } from "@/components/ui/RotatingText";
import { cldImage, cldVideo } from "@/lib/media";
import styles from "./KavachXHero.module.css";

const HERO_METRICS = [
  "heart health",
  "sleep recovery",
  "ECG rhythm",
  "SpO2 trends",
  "breathing",
  "skin temp",
  "daily strain",
];

const HERO_IMAGE_URL = cldImage("hero-transparent-graded");
const HERO_VIDEO_URL = cldVideo("hero-video");

interface KavachXHeroProps {
  onContinue: () => void;
  isActive?: boolean;
}

export function KavachXHero({ onContinue, isActive = true }: KavachXHeroProps) {
  const stageRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const frameMetricsRef = useRef({ s: 1, fx: 0, fy: 0 });

  const [ready, setReady] = useState(false);
  const [bandVisible, setBandVisible] = useState(false);
  const [wmStyle, setWmStyle] = useState<CSSProperties>({
    left: "74px",
    top: "146px",
    fontSize: "204px",
  });

  // Play ambient hero background video only while Scene 0 is active and motion is permitted
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !isActive) {
      video.pause();
      return;
    }
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Autoplay may be blocked by strict browser policies; video stays on first frame cleanly.
      });
    }
  }, [isActive]);

  // Intro reveal timing synchronized with initial splash or instant resume
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      const reducedTimer = window.setTimeout(() => {
        setReady(true);
        setBandVisible(true);
      }, 0);
      return () => window.clearTimeout(reducedTimer);
    }

    const introRemaining =
      typeof performance !== "undefined" && performance.now() < 3200
        ? Math.max(80, 2900 - performance.now())
        : 60;

    const startTimer = window.setTimeout(() => {
      setReady(true);
      setBandVisible(true);
    }, introRemaining);

    const failsafeTimer = window.setTimeout(() => {
      setReady(true);
      setBandVisible(true);
    }, 5000);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(failsafeTimer);
    };
  }, []);

  // Responsive 3-tier layout scaler (L / S / P) + wordmark fit
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const recompute = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const ratio = vw / Math.max(1, vh);

      let tier: "L" | "S" | "P" = "L";
      let s = vw / 1440;
      let fx = 0;
      let fy = 0;
      let k = Math.min(vw / 1440, vh / 900);
      let colw = 300;

      if (ratio >= 1.05 && vh >= 560) {
        tier = "L";
        s = vw / 1440;
        fx = 0;
        fy = ratio > 1.6 ? 0 : vh - 900 * s;
        k = Math.min(vw / 1440, vh / 900);
      } else if (ratio >= 1.05) {
        tier = "S";
        s = vh / 900;
        fx = 0.64 * vw - 700 * s;
        fy = 0;
        k = s;
        colw = Math.max(190, Math.min(330, fx + 300 * s - 32));
      } else {
        tier = "P";
        const cardH = cardRef.current?.offsetHeight ?? 110;
        const stackBottom = 74 + cardH + 20;
        s = Math.min(
          vw / 420,
          Math.max(0.35, (vh - stackBottom) / 780),
          (vw / 900) * 1.9
        );
        fx = vw / 2 - 705 * s;
        fy = vh - 900 * s;
        k = Math.min(1, vw / 900);
      }

      const clx = tier === "L" ? 0 : -fx / s;
      const winR = (vw - fx) / s;
      const colR = tier === "S" ? 16 + colw : 0;
      const winL = tier === "L" ? 0 : Math.max(0, (colR - fx) / s);

      /* Fit entire athlete silhouette (head at 19.6% -> chest/vest bottom at 100%) inside visible viewport height */
      const visBottom = Math.min(900, (vh - fy) / s);
      const hairY = tier === "P" ? Math.min(240, visBottom * 0.30) : Math.min(245, visBottom * 0.34);
      const mh = Math.max(280, (visBottom - hairY) / 0.804);
      const mw = mh * (16 / 9);
      const ml = (tier === "S" ? (winL + winR) * 0.5 : 720) - mw * 0.5;
      const mt = visBottom - mh;

      stage.dataset.tier = tier;
      stage.style.setProperty("--s", `${s}`);
      stage.style.setProperty("--fx", `${fx}px`);
      stage.style.setProperty("--fy", `${fy}px`);
      stage.style.setProperty("--k", `${k}`);
      stage.style.setProperty("--colw", `${colw}px`);
      stage.style.setProperty("--clx", `${clx}px`);
      stage.style.setProperty("--mw", `${mw}px`);
      stage.style.setProperty("--mh", `${mh}px`);
      stage.style.setProperty("--ml", `${ml}px`);
      stage.style.setProperty("--mt", `${mt}px`);

      frameMetricsRef.current = { s, fx, fy };

      if (tier === "L") {
        setWmStyle({
          left: "720px",
          top: "152px",
          fontSize: "190px",
          transform: "translateX(-50%)",
        });
      } else {
        const avail = Math.max(220, winR - winL - 40);
        const font = 190 * Math.min(1, avail / 1280);
        const left = (winL + winR) * 0.5;
        const top = 178 - 0.1 * font;
        setWmStyle({
          left: `${left}px`,
          top: `${top}px`,
          fontSize: `${font}px`,
          transform: "translateX(-50%)",
        });
      }
    };

    recompute();
    window.addEventListener("resize", recompute);
    return () => window.removeEventListener("resize", recompute);
  }, []);

  // Magnetic repel parallax (paused when hero inactive or reduced motion)
  useEffect(() => {
    if (!isActive) return;
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const layers = Array.from(stage.querySelectorAll<HTMLElement>("[data-depth]")).map(
      (element) => ({
        element,
        depth: Number(element.dataset.depth ?? 0),
        viewportScaled: element.dataset.depthUnit === "k",
      })
    );

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let lastTick = 0;

    const tick = (now: number) => {
      const dt = lastTick === 0 ? 16 : Math.min(48, now - lastTick);
      lastTick = now;

      currentX += (targetX - currentX) * (1 - Math.exp(-dt / 220));
      currentY += (targetY - currentY) * (1 - Math.exp(-dt / 220));

      const k = Number(stage.style.getPropertyValue("--k").replace("px", "")) || 1;
      for (const layer of layers) {
        const mult = layer.viewportScaled ? k : 1;
        layer.element.style.translate = `${(-currentX * layer.depth * mult).toFixed(2)}px ${(-currentY * layer.depth * 0.7 * mult).toFixed(2)}px`;
      }

      const moving =
        Math.abs(targetX - currentX) > 0.005 ||
        Math.abs(targetY - currentY) > 0.005;

      if (moving) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTick = 0;
      }
    };

    const requestFrame = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const normX = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const normY = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, normX));
      targetY = Math.max(-1, Math.min(1, normY));
      requestFrame();
    };

    const onPointerRelease = () => {
      targetX = 0;
      targetY = 0;
      requestFrame();
    };

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerRelease);
    stage.addEventListener("pointercancel", onPointerRelease);
    stage.addEventListener("pointerleave", onPointerRelease);

    return () => {
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerRelease);
      stage.removeEventListener("pointercancel", onPointerRelease);
      stage.removeEventListener("pointerleave", onPointerRelease);
      if (rafId) window.cancelAnimationFrame(rafId);
      for (const layer of layers) layer.element.style.translate = "";
    };
  }, [isActive]);

  return (
    <section
      ref={stageRef}
      className={styles.stage}
      data-ready={ready ? "true" : "false"}
      data-band={bandVisible ? "true" : "false"}
      aria-label="Dhritam Kavach X hero"
    >
      {/* Looping atmospheric telemetry video backdrop */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className={styles.bgVideo}
      >
        <source src={HERO_VIDEO_URL} type="video/mp4" />
      </video>
      <div className={styles.bgScrim} aria-hidden="true" />

      {/* Scaled 1440x900 design frame */}
      <div className={styles.frame}>
        {/* Bottom-left architectural yellow accent plane */}
        <div className={styles.chevWrap} data-depth="24" aria-hidden="true">
          <svg
            className={`${styles.chevL} ${styles.chevLAnim}`}
            viewBox="0 0 1440 900"
          >
            <polygon points="-90,695 8,695 195,920 97,920" />
          </svg>
        </div>

        {/* Clean giant white KAVACH X wordmark + small left-aligned by DHRITAM lockup */}
        <div
          className={styles.wm}
          data-depth="14"
          style={wmStyle}
          aria-hidden="true"
        >
          <span className={styles.band}>KAVACH X</span>
          <span className={styles.byDhritam}>
            <span className={styles.byPrefix}>by</span>
            <span className={styles.byBrand}>DHRITAM</span>
          </span>
        </div>

        {/* Hero model image */}
        <div className={styles.model}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={HERO_IMAGE_URL}
            alt="Athlete wearing the black Dhritam smart sensing garment"
            className={styles.modelImg}
          />
        </div>
      </div>

      {/* Hero tag below floating navbar and above KAVACH X wordmark */}
      <div className={styles.heroTag}>
        <span className={styles.heroTagIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
            <path
              d="M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z"
              fill="currentColor"
            />
            <path
              d="m3.5 12 8.5 4.5 8.5-4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="m3.5 16.5 8.5 4.5 8.5-4.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className={styles.heroTagText}>
          SMART INNERWEAR FOR DAILY WELLBEING
        </span>
      </div>

      {/* Bottom-left sculpted editorial copy card */}
      <div
        ref={cardRef}
        className={styles.card}
        data-depth="7"
        data-depth-unit="k"
      >
        <span className={styles.cardBadge} aria-hidden="true" />
        <p className={styles.cardEyebrow}>SMART INNERWEAR</p>
        <h1 className={styles.cardHeadline}>
          A regular-feeling inner vest that monitors your{" "}
          <RotatingText
            texts={HERO_METRICS}
            effect="blur"
            direction="up"
            highlight
            highlightColor="#facc15"
            staggerFrom="first"
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-0.5"
            rotationInterval={2400}
            auto={isActive}
            pauseOnHover
            mainClassName="font-semibold align-baseline mt-1"
          />
        </h1>
      </div>

      {/* Bottom-right visible half circular professions ring */}
      <div className={styles.circularDock}>
        <CircularText
          text="ATHLETES • GYM GOERS • RUNNERS • COACHES • PROS • DAILY WEAR • "
          spinDuration={24}
          onHover="slowDown"
          direction="clockwise"
          size={280}
          fontSize={16}
          fontWeight={700}
          color="rgba(255, 255, 255, 0.85)"
          ring
          ringColor="rgba(250, 204, 21, 0.4)"
          hoverTilt={14}
          draggable
        >
          <span className={styles.circularCenter}>USED BY</span>
        </CircularText>
      </div>

      {/* Centered animated mouse-wheel scroll indicator */}
      <button
        type="button"
        onClick={onContinue}
        className={styles.scrollCue}
      >
        <span aria-hidden="true" className={styles.scrollMouse}>
          <span className={styles.scrollWheel} />
        </span>
        <span className={styles.scrollText}>{HERO_DATA.scrollLabel}</span>
      </button>
    </section>
  );
}
