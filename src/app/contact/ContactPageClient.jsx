"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Copy, Github, Linkedin, Mail, MapPin } from "lucide-react";
import useT from "../../i18n/useT";
import { CONTACT_LIMITS } from "../../lib/validation";
import { contactEmail } from "../../lib/contact";

const secondaryLink = "inline-flex min-h-11 items-center gap-2 rounded-md py-2 font-medium underline decoration-current/35 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4";
const field = "mt-1.5 block w-full rounded-lg border border-[#021C49]/20 bg-white px-3 py-2.5 font-sans text-base focus:outline-2 focus:outline-[#B99A68] dark:border-[#D4B98C]/35 dark:bg-[#031334]";

export default function ContactPageClient() {
  const txt = useT();
  const [copyStatus, setCopyStatus] = useState("");
  const [submissionError, setSubmissionError] = useState("");
  const [sending, setSending] = useState(false);
  const requestInFlight = useRef(false);
  const confirmationRef = useRef(null);
  const submitButtonRef = useRef(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Select the email address above to copy it.");
    }
  }

  async function sendMessage(event) {
    event.preventDefault();
    if (requestInFlight.current) return;

    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    requestInFlight.current = true;
    setSending(true);
    setSubmissionError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        const retryAfter = result?.retryAfter;
        const error = response.status === 429 && Number.isFinite(retryAfter)
          ? "Please try again in " + retryAfter + " seconds."
          : result?.error || "Could not send your message. Please try again.";
        setSubmissionError(error);
        return;
      }
    } catch {
      setSubmissionError("The connection was interrupted. Your message is still here, so you can try again.");
      return;
    } finally {
      requestInFlight.current = false;
      setSending(false);
    }

    form.reset();
    confirmationRef.current?.showModal();
  }

  return (
    <>
      <header className="mb-8 max-w-2xl sm:mb-10">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{txt("nav.contact")}</h1>
        <p className="mt-3 max-w-prose text-base leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80 sm:text-lg">
          I’d like to hear about AI/ML roles, engineering projects, and research collaborations.
        </p>
      </header>

      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section aria-labelledby="contact-email-title" className="min-w-0 rounded-2xl border border-[#021C49]/15 bg-white p-6 dark:border-[#D4B98C]/25 dark:bg-[#021C49] sm:p-8">
          <h2 id="contact-email-title" className="text-xl font-bold sm:text-2xl">Send a message</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#021C49]/80 dark:text-[#FAF6F0]/80 sm:text-base">{txt("contact.inquiryDescription")}</p>

          <form onSubmit={sendMessage} className="mt-5" aria-busy={sending}>
            <fieldset disabled={sending} className="min-w-0">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold">
                  Name
                  <input name="name" autoComplete="name" required minLength={CONTACT_LIMITS.name.min} maxLength={CONTACT_LIMITS.name.max} className={field} />
                </label>
                <label className="text-sm font-semibold">
                  Email
                  <input name="email" type="email" autoComplete="email" required maxLength={CONTACT_LIMITS.email.max} className={field} />
                </label>
                <label className="text-sm font-semibold sm:col-span-2">
                  Subject <span className="font-normal text-[#021C49]/70 dark:text-[#FAF6F0]/75">(optional)</span>
                  <input name="subject" maxLength={CONTACT_LIMITS.subject.max} className={field} />
                </label>
                <label className="text-sm font-semibold sm:col-span-2">
                  Message
                  <textarea name="message" rows={5} required minLength={CONTACT_LIMITS.message.min} maxLength={CONTACT_LIMITS.message.max} className={field + " resize-y"} />
                </label>
              </div>
              <div hidden aria-hidden="true">
                <input name="honeypot" tabIndex={-1} autoComplete="off" />
              </div>

              <button
                ref={submitButtonRef}
                type="submit"
                className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#021C49] px-4 py-2 font-semibold text-[#FAF6F0] hover:bg-[#06265E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#021C49] disabled:cursor-wait disabled:opacity-70 dark:bg-[#D4B98C] dark:text-[#031334] dark:focus-visible:outline-[#D4B98C]"
              >
                <Mail size={17} aria-hidden="true" />
                {sending ? "Sending…" : "Send message"}
              </button>
            </fieldset>
            {submissionError && (
              <p role="alert" className="mt-3 text-sm leading-relaxed text-red-700 dark:text-red-300">{submissionError}</p>
            )}
          </form>
        </section>

        <section aria-labelledby="contact-links-title" className="min-w-0 rounded-2xl border border-[#021C49]/15 bg-[#FAF6F0] p-6 dark:border-[#D4B98C]/25 dark:bg-[#0D2B58] sm:p-8">
          <h2 id="contact-links-title" className="text-xl font-bold sm:text-2xl">Direct contact</h2>
          <p className="mt-3 break-all font-sans text-base font-medium">{contactEmail}</p>
          <button type="button" onClick={copyEmail} className={secondaryLink + " cursor-pointer"}>
            <Copy size={16} aria-hidden="true" />
            Copy email
          </button>
          <p role="status" className="text-sm font-medium">{copyStatus}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 border-t border-[#021C49]/15 pt-3 dark:border-[#D4B98C]/25">
            <a className={secondaryLink} href={txt("contact.githubLink")} target="_blank" rel="noopener noreferrer">
              <Github size={17} aria-hidden="true" />
              {txt("contact.github")}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a className={secondaryLink} href={txt("contact.linkedinLink")} target="_blank" rel="noopener noreferrer">
              <Linkedin size={17} aria-hidden="true" />
              {txt("contact.linkedin")}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm text-[#021C49]/80 dark:text-[#FAF6F0]/80">
            <MapPin size={17} aria-hidden="true" />
            {txt("contact.address")}
          </p>
        </section>
      </div>

      <dialog
        ref={confirmationRef}
        aria-labelledby="contact-confirmation-title"
        aria-describedby="contact-confirmation-description"
        onClose={() => submitButtonRef.current?.focus({ preventScroll: true })}
        className="group fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-sm overflow-y-auto rounded-2xl border border-muted-gold/45 bg-soft-ivory p-7 text-center text-royal-navy shadow-xl backdrop:bg-deep-navy/45 motion-safe:open:animate-contact-sent dark:border-champagne-gold/45 dark:bg-deep-navy dark:text-soft-ivory dark:backdrop:bg-black/60 sm:p-8"
      >
        <div className="mx-auto grid size-16 place-items-center rounded-full border border-muted-gold/55 bg-warm-ivory dark:border-champagne-gold/55 dark:bg-royal-navy dark:text-champagne-gold">
          <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 4 4L19 6" pathLength="1" strokeDasharray="1" className="motion-safe:group-open:animate-contact-check" />
          </svg>
        </div>
        <h2 id="contact-confirmation-title" className="mt-5 text-2xl font-bold tracking-tight">Message sent</h2>
        <p id="contact-confirmation-description" className="mt-2 text-sm leading-relaxed opacity-80">Thank you for reaching out.</p>
        <form method="dialog" className="mt-6">
          <button
            type="submit"
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg bg-royal-navy px-6 py-2 font-semibold text-soft-ivory hover:bg-deep-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal-navy dark:bg-champagne-gold dark:text-deep-navy dark:hover:bg-warm-ivory dark:focus-visible:outline-champagne-gold"
          >
            Done
          </button>
        </form>
      </dialog>
    </>
  );
}
