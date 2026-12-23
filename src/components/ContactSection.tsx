/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FormEvent, useState } from "react";
import { collection, doc, setDoc } from "firebase/firestore";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { db, handleFirestoreError, OperationType } from "../firebase";
import { PortfolioData } from "../types";
import { safeExternalUrl } from "../utils/url";
import RotatingSeal from "./RotatingSeal";

interface ContactSectionProps {
  data: PortfolioData;
}

export default function ContactSection({ data }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");
  const [copied, setCopied] = useState(false);

  const linkedinHref = safeExternalUrl(data.linkedin);
  const portfolioHref = safeExternalUrl(data.portfolioUrl);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setErrorText("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      setErrorText("Please fill in your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setErrorText("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const ref = doc(collection(db, "messages"));
      await setDoc(ref, {
        id: ref.id,
        name: trimmedName.slice(0, 120),
        email: trimmedEmail.slice(0, 160),
        message: trimmedMessage.slice(0, 3000),
        createdAt: new Date().toISOString(),
      });
      setName("");
      setEmail("");
      setMessage("");
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorText(
        "Your message could not be sent right now. Please try emailing directly."
      );
      try {
        handleFirestoreError(error, OperationType.CREATE, "messages");
      } catch {
        // Error already logged with structured context
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#eba294] py-20 text-[#1a0c10] sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#1a0c10]/15 pb-12 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-[#1a0c10]/80">
              Get in Touch
            </p>
            <h2
              className="mt-2 font-display text-5xl font-bold leading-[0.9] tracking-[-0.01em] text-[#1a0c10] uppercase sm:text-6xl md:text-7xl"
              style={{ textWrap: "balance" }}
            >
              Let&apos;s Build Something Meaningful
            </h2>
          </div>

          <div className="shrink-0">
            <RotatingSeal
              variant="blush"
              size={104}
              href="#contact-form"
              text="SEND A MESSAGE · SAY HELLO · "
            />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <p className="text-base leading-relaxed text-[#1a0c10]/85">
              Open to internships, beginner-friendly collaborations, creative
              web projects, and opportunities to learn and contribute in
              Generative AI.
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between gap-3 border-b border-[#1a0c10]/15 pb-4">
                <a
                  href={`mailto:${data.email}`}
                  className="flex min-w-0 items-center gap-3 font-medium text-[#1a0c10] hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="truncate">{data.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md border border-[#1a0c10]/25 px-2.5 text-xs font-medium text-[#1a0c10] hover:bg-[#1a0c10] hover:text-[#f5f0d6] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${data.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 border-b border-[#1a0c10]/15 pb-4 font-medium tabular-nums text-[#1a0c10] hover:underline"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>{data.phone}</span>
              </a>

              <div className="flex items-center gap-3 border-b border-[#1a0c10]/15 pb-4 text-[#1a0c10]">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{data.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm font-semibold">
              {linkedinHref !== "#" && (
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#1a0c10] pb-0.5 text-[#1a0c10] hover:opacity-70"
                >
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {portfolioHref !== "#" && (
                <a
                  href={portfolioHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#1a0c10] pb-0.5 text-[#1a0c10] hover:opacity-70"
                >
                  Live Portfolio
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          <form
            id="contact-form"
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#1a0c10]/15 bg-[#f5f0d6] p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-3xl font-bold text-[#1a0c10]">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-[#5a3c42]">
              Messages are delivered directly to Piyush&apos;s inbox.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs font-medium text-[#1a0c10]">
                <span>Your Name</span>
                <input
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-md border border-[#1a0c10]/20 bg-white/80 px-3.5 py-2.5 text-sm text-[#1a0c10] placeholder:text-[#5a3c42]/60 focus:border-[#1a0c10] focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 text-xs font-medium text-[#1a0c10]">
                <span>Your Email</span>
                <input
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-[#1a0c10]/20 bg-white/80 px-3.5 py-2.5 text-sm text-[#1a0c10] placeholder:text-[#5a3c42]/60 focus:border-[#1a0c10] focus:outline-none"
                />
              </label>

              <label className="space-y-1.5 text-xs font-medium text-[#1a0c10] sm:col-span-2">
                <span>Message</span>
                <textarea
                  rows={5}
                  required
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, role, or idea..."
                  className="w-full rounded-md border border-[#1a0c10]/20 bg-white/80 px-3.5 py-2.5 text-sm text-[#1a0c10] placeholder:text-[#5a3c42]/60 focus:border-[#1a0c10] focus:outline-none"
                />
              </label>
            </div>

            {status === "success" && (
              <p
                role="status"
                className="mt-4 rounded-md border border-emerald-700/30 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900"
              >
                Message sent! Thank you for reaching out — I will reply soon.
              </p>
            )}

            {status === "error" && (
              <p
                role="alert"
                className="mt-4 rounded-md border border-red-700/30 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-900"
              >
                {errorText}
              </p>
            )}

            <div className="mt-6">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#14090c] px-6 py-3 text-sm font-semibold text-[#f5f0d6] transition-colors hover:bg-[#362026] disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
