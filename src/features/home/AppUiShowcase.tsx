"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { DHRITAM_EASE } from "@/components/ui/Reveal";
import { APP_TABS } from "@/data/dhritam";
import { cn } from "@/lib/cn";

export function AppUiShowcase() {
  const [activeId, setActiveId] = useState<string>(APP_TABS[0].id);
  const current = APP_TABS.find((t) => t.id === activeId) ?? APP_TABS[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="rounded-none border border-[#cacacb] bg-[#ffffff]">
        {/* Top strip with filter-chip pill tabs per DESIGN-nike.md */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#cacacb] bg-[#f5f5f5] px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[13px] font-medium text-[#111111]">
              dhritam-app-v1
            </span>
            <span className="type-caption-sm inline-flex items-center gap-2 rounded-full border border-[#cacacb] bg-[#ffffff] px-[12px] py-[4px] text-[#111111]">
              <span className="live-status-pulse h-2 w-2 rounded-full bg-[#007d48] text-[#007d48]" />
              Sample / Demo Data
            </span>
          </div>

          <div role="tablist" aria-label="App V1 Views" className="flex flex-wrap gap-2">
            {APP_TABS.map((tab) => {
              const selected = tab.id === current.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(tab.id)}
                  className={cn(
                    "relative cursor-pointer rounded-full border px-[16px] py-[8px] text-[14px] leading-[1.2] font-medium transition-colors duration-200 active:scale-50 active:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]",
                    selected
                      ? "border-[#111111] text-[#ffffff]"
                      : "border-[#cacacb] bg-[#ffffff] text-[#111111] hover:border-[#111111]/50"
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="app-tab-pill"
                      transition={{ duration: 0.25, ease: DHRITAM_EASE }}
                      className="absolute inset-0 rounded-full bg-[#111111]"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Zero-radius flat product grid */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: DHRITAM_EASE }}
            className="grid divide-y divide-[#cacacb] lg:grid-cols-12 lg:divide-x lg:divide-y-0"
          >
            {/* Left: Waveform on #f5f5f5 Soft Cloud stage */}
            <div className="p-6 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#cacacb] pb-3">
                <div>
                  <p className="type-caption-sm text-[#707072]">Active View</p>
                  <h3 className="type-heading-lg mt-0.5 text-[#111111]">
                    {current.title}
                  </h3>
                </div>
                <span className="font-mono text-[12px] font-medium text-[#0a7281]">
                  LOCAL_STORAGE
                </span>
              </div>

              <p className="type-body-md mt-3 text-[#39393b]">
                {current.description}
              </p>

              {/* Technical ECG trace on #f5f5f5 Soft Cloud stage */}
              <div className="mt-5 rounded-none bg-[#f5f5f5] p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] text-[#707072]">
                  <span>ECG_CH1 (mV scaled · demo trace)</span>
                  <span>gap rendered at 4.2s–4.8s</span>
                </div>
                <svg
                  aria-label="Sample prototype ECG waveform showing an explicit data gap"
                  viewBox="0 0 560 96"
                  className="h-24 w-full"
                >
                  <path
                    d="M0 48 H560 M0 24 H560 M0 72 H560"
                    stroke="#e5e5e5"
                    strokeWidth="1"
                  />
                  <path
                    d="M8 54 L48 54 L56 44 L63 62 L71 20 L80 74 L88 54 L132 54 L140 44 L147 62 L155 20 L164 74 L172 54 L216 54 L224 44 L231 62 L239 20 L248 74 L256 54 L286 54"
                    fill="none"
                    stroke="#111111"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ecg-trace-draw"
                  />
                  <rect
                    x="292"
                    y="14"
                    width="68"
                    height="68"
                    fill="#ffffff"
                    stroke="#cacacb"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="326"
                    y="52"
                    textAnchor="middle"
                    fill="#707072"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    DATA GAP
                  </text>
                  <path
                    d="M366 54 L402 54 L410 44 L417 62 L425 20 L434 74 L442 54 L488 54 L496 44 L503 62 L511 20 L520 74 L528 54 L554 54"
                    fill="none"
                    stroke="#111111"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="ecg-trace-draw"
                    style={{ animationDelay: "180ms" }}
                  />
                </svg>
              </div>
            </div>

            {/* Right: Structured telemetry readout rows */}
            <div className="p-6 lg:col-span-5">
              <p className="font-mono text-[13px] text-[#707072]">
                {`// telemetry.snapshot`}
              </p>
              <dl className="mt-4 divide-y divide-[#cacacb]">
                {current.telemetryRows.map((row) => (
                  <div
                    key={row.key}
                    className="flex items-start justify-between gap-4 py-3 text-[13px] transition-colors duration-150 hover:bg-[#f5f5f5]/60"
                  >
                    <div>
                      <dt className="font-mono text-[#707072]">{row.key}</dt>
                      {row.note ? (
                        <p className="mt-0.5 text-[12px] text-[#707072]">
                          {row.note}
                        </p>
                      ) : null}
                    </div>
                    <dd className="font-mono font-medium text-[#111111]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
