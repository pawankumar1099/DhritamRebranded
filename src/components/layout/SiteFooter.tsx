import Link from "next/link";
import { ShinyText } from "@/components/ui/ShinyText";
import { FOOTER_COLUMNS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/cn";

interface SiteFooterProps {
  fullscreen?: boolean;
}

/**
 * Full-width dark monochrome footer styled with full-column solid white bar headers,
 * status + link bar, monumental shiny lowercase wordmark, and fine-print bottom baseline.
 */
export function SiteFooter({ fullscreen = false }: SiteFooterProps = {}) {
  return (
    <footer
      className={cn(
        "w-full bg-[#000000] text-[#ffffff]",
        fullscreen
          ? "flex h-svh flex-col justify-between px-0 pt-[74px] pb-10 md:pb-4"
          : "border-t border-[#27272a] pt-14 pb-6"
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1440px] flex-col px-6 sm:px-8 lg:px-12",
          fullscreen && "h-full justify-between"
        )}
      >
        {/* Top 4-column directory with solid full-width white header bars */}
        <div
          className={cn(
            "grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-8",
            fullscreen && "gap-y-5"
          )}
        >
          {FOOTER_COLUMNS.map((col, colIdx) => (
            <div key={col.title} className="flex flex-col">
              <h2 className="mb-4 block w-full bg-[#f4f4f5] px-2 py-[3px] font-mono text-[10px] font-medium tracking-[0.06em] text-[#000000] uppercase">
                {col.title}
              </h2>

              <ul className={cn("space-y-2.5", fullscreen && "space-y-1.5")}>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] leading-snug text-[#e4e4e7] transition-colors hover:text-[#ffffff]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {colIdx === FOOTER_COLUMNS.length - 1 ? (
                <div
                  className={cn(
                    "mt-auto border-t border-white/15 pt-4",
                    fullscreen ? "pt-3" : "mt-8 pt-5"
                  )}
                >
                  <div className="flex flex-wrap items-center gap-5 text-[#a1a1aa]">
                    <div className="inline-flex items-center gap-2">
                      <svg
                        viewBox="0 0 36 36"
                        fill="none"
                        aria-hidden="true"
                        className="h-8 w-8 text-[#a1a1aa]"
                      >
                        <circle
                          cx="18"
                          cy="18"
                          r="16"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="11.5"
                          stroke="currentColor"
                          strokeWidth="0.9"
                          strokeDasharray="2 2"
                        />
                        <path
                          d="M11 18h3l2-4.5 3 9 2-4.5h4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="font-mono text-[9px] leading-tight tracking-[0.08em] uppercase">
                        ECG Lead I
                        <br />
                        Prototype
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2">
                      <svg
                        viewBox="0 0 36 36"
                        fill="none"
                        aria-hidden="true"
                        className="h-8 w-8 text-[#a1a1aa]"
                      >
                        <path
                          d="M18 4 6 9v8c0 7.6 5.1 13.7 12 15 6.9-1.3 12-7.4 12-15V9L18 4Z"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M13.5 18.2 16.5 21.2 22.5 15.2"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="font-mono text-[9px] leading-tight tracking-[0.08em] uppercase">
                        Local-First
                        <br />
                        On-Device
                      </span>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {/* Middle status + utility link bar */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3.5",
            fullscreen ? "mt-3 py-2.5" : "mt-12"
          )}
        >
          <div className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-[6px] w-[6px] bg-[#22c55e]"
            />
            <span className="text-[12.5px] font-medium text-[#22c55e]">
              Kavach X · Smart vest in early access
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[12.5px] text-[#e4e4e7]">
            <Link href="/organizations" className="transition-colors hover:text-[#ffffff]">
              Organizations
            </Link>
            <Link href="/support" className="transition-colors hover:text-[#ffffff]">
              Support
            </Link>
            <Link href="/early-access" className="transition-colors hover:text-[#ffffff]">
              Early Access
            </Link>
          </div>
        </div>

        {/* Monumental shiny lowercase wordmark seated cleanly above the bottom baseline */}
        <div
          className={cn(
            "flex w-full items-end justify-center select-none",
            fullscreen ? "mt-auto pt-4 pb-1" : "mt-10 pt-4 pb-1"
          )}
        >
          <ShinyText
            text="dhritam"
            color="#b5b5b5"
            shineColor="#ffffff"
            speed={2.2}
            delay={0.4}
            shineWidth={40}
            softness={0.85}
            glow={0.25}
            trigger="loop"
            followPointer
            className="font-display px-[0.04em] text-center text-[clamp(4.4rem,21vw,20rem)] leading-[0.94] font-bold tracking-[-0.045em]"
          />
        </div>

        {/* Bottom fine-print tagline & copyright row */}
        <div className="flex flex-col gap-2 border-t border-white/15 pt-2.5 text-[12px] text-[#71717a] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Your body has a rhythm. Start understanding it.
          </p>
          <p>© 2026 {SITE_CONFIG.name}</p>
        </div>
      </div>
    </footer>
  );
}
