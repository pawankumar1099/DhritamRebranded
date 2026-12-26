"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { DHRITAM_EASE } from "@/components/ui/Reveal";

export function EarlyAccessForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, organization, consent }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      setStatus(data);
      if (data.ok) {
        setName("");
        setEmail("");
        setOrganization("");
        setConsent(false);
      }
    } catch {
      setStatus({ ok: false, message: "Unable to submit right now." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-none border border-[#cacacb] bg-[#ffffff] p-6 sm:p-8"
    >
      <div>
        <label htmlFor="ea-name" className="type-body-strong block text-[#111111]">
          Name
        </label>
        <input
          id="ea-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 h-[44px] w-full rounded-[24px] border border-transparent bg-[#f5f5f5] px-4 text-[16px] text-[#111111] transition-all duration-200 focus:border-2 focus:border-[#111111] focus:bg-[#ffffff] focus:ring-[8px] focus:ring-[#f5f5f5] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="ea-email" className="type-body-strong block text-[#111111]">
          Email
        </label>
        <input
          id="ea-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1.5 h-[44px] w-full rounded-[24px] border border-transparent bg-[#f5f5f5] px-4 text-[16px] text-[#111111] transition-all duration-200 focus:border-2 focus:border-[#111111] focus:bg-[#ffffff] focus:ring-[8px] focus:ring-[#f5f5f5] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="ea-org" className="type-body-strong block text-[#111111]">
          Organization or role <span className="font-normal text-[#707072]">(optional)</span>
        </label>
        <input
          id="ea-org"
          type="text"
          value={organization}
          onChange={(e) => setOrganization(e.target.value)}
          className="mt-1.5 h-[44px] w-full rounded-[24px] border border-transparent bg-[#f5f5f5] px-4 text-[16px] text-[#111111] transition-all duration-200 focus:border-2 focus:border-[#111111] focus:bg-[#ffffff] focus:ring-[8px] focus:ring-[#f5f5f5] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-3 rounded-none bg-[#f5f5f5] p-4 text-[14px] leading-[1.5] text-[#39393b]">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[#111111]"
        />
        <span>
          I consent to receive Kavach X milestone updates. Registration does not
          guarantee a device, price, or delivery date.
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#111111] px-[32px] text-[16px] font-medium text-[#ffffff] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#2a2a2d] active:translate-y-0 active:scale-50 active:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Submitting..." : "Join early access"}
      </button>

      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {status ? (
            <motion.p
              role="status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: DHRITAM_EASE }}
              className={`rounded-none border border-[#cacacb] bg-[#ffffff] px-4 py-3 text-[14px] ${
                status.ok ? "text-[#007d48]" : "text-[#d30005]"
              }`}
            >
              {status.message}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </MotionConfig>
    </form>
  );
}
