import { type FormEvent, useEffect, useId, useState } from "react";
import { usePostHog } from "../analytics/posthog";
import { DEFAULT_FORM_ID } from "../integrations/default";
import { getSiteTheme } from "./site/siteTheme";

const THANK_YOU_DURATION_MS = 10_000;

const LOOKING_FOR_OPTIONS = [
  "Product design",
  "Design systems",
  "AI integration",
  "Founding designer role",
  "Consulting / advisory",
  "Other",
] as const;

type ContactFormProps = {
  isDark?: boolean;
};

function fieldClass(isDark: boolean) {
  return `w-full rounded-xl border border-solid px-4 text-[16px] leading-[1.55] outline-none transition-[border-color,box-shadow,background-color] duration-200 ${
    isDark
      ? "border-white/[0.12] bg-[#1d1d1d] text-white placeholder:text-[#b8bcc4] hover:border-white/30 focus:border-white focus:shadow-[0_0_0_1px_#fff]"
      : "border-[#0a0c11]/[0.12] bg-white text-[#0a0c11] placeholder:text-[#5b616d] hover:border-[#0a0c11]/30 focus:border-[#0a0c11] focus:shadow-[0_0_0_1px_#0a0c11]"
  }`;
}

function ThankYou({ isDark }: { isDark: boolean }) {
  const theme = getSiteTheme(isDark);
  return (
    <div role="status" aria-live="polite" className="flex min-h-[420px] animate-in flex-col items-start justify-center fade-in duration-500">
      <svg aria-hidden viewBox="0 0 48 48" fill="none" className="size-12">
        <circle cx="24" cy="24" r="24" fill={isDark ? "#54cfa4" : "#117a50"} />
        <path d="M15 24.5l6.2 6L33 18.5" stroke={isDark ? "#151515" : "#ffffff"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p className={`m-0 mt-6 text-[clamp(26px,2.3vw,32px)] font-medium leading-[1.14] tracking-[-0.022em] ${theme.text}`}>Your request has been sent!</p>
      <p className={`m-0 mt-2 text-[16px] leading-[1.55] ${theme.muted}`}>Thank you — we&apos;ll be in touch soon.</p>
    </div>
  );
}

/** Bottom-of-page contact form. Submissions go to Default.com, which listens to this form by id and field name. */
export function ContactForm({ isDark = false }: ContactFormProps) {
  const id = useId();
  const posthog = usePostHog();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [lookingFor, setLookingFor] = useState("");
  const [message, setMessage] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    if (!showThankYou) return;
    const timer = window.setTimeout(() => {
      setShowThankYou(false);
      setName("");
      setEmail("");
      setLookingFor("");
      setMessage("");
    }, THANK_YOU_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [showThankYou]);

  const theme = getSiteTheme(isDark);
  const FIELD = fieldClass(isDark);
  const LABEL = `mb-2 block text-[14px] font-medium leading-[1.45] ${theme.text} ${theme.transition}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    posthog?.capture("contact_form_submitted", { inquiry_type: lookingFor });
    setShowThankYou(true);
  };

  return (
    <form
      className={`${theme.font} w-full min-w-0`}
      data-default-form-id={String(DEFAULT_FORM_ID)}
      data-name="Contact form"
      onSubmit={handleSubmit}
    >
      {showThankYou ? (
        <ThankYou isDark={isDark} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={LABEL} htmlFor={`${id}-name`}>
              Name
            </label>
            <input
              autoComplete="name"
              className={`${FIELD} h-12`}
              id={`${id}-name`}
              name="name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              required
              type="text"
              value={name}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor={`${id}-email`}>
              Email
            </label>
            <input
              autoComplete="email"
              className={`${FIELD} h-12`}
              id={`${id}-email`}
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email"
              required
              type="email"
              value={email}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={LABEL} htmlFor={`${id}-looking-for`}>
              What are you looking for?
            </label>
            <div className="relative">
              <select
                className={`${FIELD} h-12 cursor-pointer appearance-none pr-11 ${lookingFor ? "" : isDark ? "!text-[#b8bcc4]" : "!text-[#5b616d]"}`}
                id={`${id}-looking-for`}
                name="lookingFor"
                onChange={(event) => setLookingFor(event.target.value)}
                required
                value={lookingFor}
              >
                <option disabled value="">
                  Select an option
                </option>
                {LOOKING_FOR_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 ${theme.muted}`}>
                <path d="M3.5 6 8 10.5 12.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div className="sm:col-span-2">
            <label className={LABEL} htmlFor={`${id}-message`}>
              What&apos;s the situation?
            </label>
            <textarea
              className={`${FIELD} block min-h-[148px] resize-y py-3`}
              id={`${id}-message`}
              name="message"
              onChange={(event) => setMessage(event.target.value)}
              placeholder="What's the challenge? What outcomes are you hoping for?"
              required
              value={message}
            />
          </div>
          <button
            type="submit"
            className={`h-12 w-full cursor-pointer rounded-full border-0 text-[16px] font-medium transition-colors duration-200 sm:col-span-2 ${
              isDark ? "bg-white text-[#0a0c11] hover:bg-white/85" : "bg-[#0a0c11] text-white hover:bg-[#0a0c11]/85"
            }`}
          >
            Send message
          </button>
        </div>
      )}
    </form>
  );
}
