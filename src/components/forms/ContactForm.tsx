"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { DHRITAM_EASE } from "@/components/ui/Reveal";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("general");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      setStatus(data);
      if (data.ok) {
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus({ ok: false, message: "Unable to send enquiry right now." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-none border border-[#cacacb] bg-[#ffffff] p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="type-body-strong block text-[#111111]">
            Name
          </label>
          <input
            id="c-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 h-[44px] w-full rounded-[24px] border border-transparent bg-[#f5f5f5] px-4 text-[16px] text-[#111111] transition-all duration-200 focus:border-2 focus:border-[#111111] focus:bg-[#ffffff] focus:ring-[8px] focus:ring-[#f5f5f5] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="c-email" className="type-body-strong block text-[#111111]">
            Email
          </label>
          <input
            id="c-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 h-[44px] w-full rounded-[24px] border border-transparent bg-[#f5f5f5] px-4 text-[16px] text-[#111111] transition-all duration-200 focus:border-2 focus:border-[#111111] focus:bg-[#ffffff] focus:ring-[8px] focus:ring-[#f5f5f5] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="c-topic" className="type-body-strong block text-[#111111]">
          Enquiry category
        </label>
        <select
          id="c-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 h-[44px] w-full rounded-[24px] border border-transparent bg-[#f5f5f5] px-4 text-[16px] text-[#111111] transition-all duration-200 focus:border-2 focus:border-[#111111] focus:bg-[#ffffff] focus:ring-[8px] focus:ring-[#f5f5f5] focus:outline-none"
        >
          <option value="general">General enquiries</option>
          <option value="partnership">Partnership enquiries</option>
          <option value="research">Research enquiries</option>
          <option value="support">Support enquiries</option>
        </select>
      </div>

      <div>
        <label htmlFor="c-message" className="type-body-strong block text-[#111111]">
          Message
        </label>
        <textarea
          id="c-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-[24px] border border-transparent bg-[#f5f5f5] px-4 py-3 text-[16px] text-[#111111] transition-all duration-200 focus:border-2 focus:border-[#111111] focus:bg-[#ffffff] focus:ring-[8px] focus:ring-[#f5f5f5] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#111111] px-[32px] text-[16px] font-medium text-[#ffffff] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#2a2a2d] active:translate-y-0 active:scale-50 active:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Sending..." : "Send enquiry"}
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
