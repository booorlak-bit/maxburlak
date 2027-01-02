import type { ReactNode } from "react";
import type { SiteTheme } from "../../../components/site/siteTheme";
import { CaseFilm } from "./CaseFilm";

export const H1 = "m-0 text-[clamp(32px,4.4vw,56px)] font-medium leading-[1.06] tracking-[-0.03em] text-balance";
export const H2 = "m-0 text-[clamp(26px,2.5vw,34px)] font-medium leading-[1.14] tracking-[-0.022em] text-balance";
export const H3 = "m-0 text-[20px] font-medium leading-[1.3] tracking-[-0.012em] text-balance";
export const LEAD = "m-0 text-[clamp(18px,1.6vw,21px)] leading-[1.5] tracking-[-0.008em] text-pretty";
export const BODY = "m-0 text-[16px] leading-[1.55] text-pretty";
export const SMALL = "m-0 text-[14px] leading-[1.45]";

export function Head({ title, children, theme: t }: { title: string; children: ReactNode; theme: SiteTheme }) {
  return (
    <div className="mb-7 grid gap-x-10 gap-y-3 md:mb-9 md:grid-cols-12 md:items-end">
      <h2 className={`${H2} ${t.text} md:col-span-6`}>{title}</h2>
      <p className={`${BODY} ${t.muted} max-w-[56ch] md:col-span-5 md:col-start-8`}>{children}</p>
    </div>
  );
}

/** Text next to a film. The text stays in view while the film scrolls past. */
export function Beside({ title, children, film, theme: t, flip = false }: { title: string; children: ReactNode; film: ReactNode; theme: SiteTheme; flip?: boolean }) {
  return (
    <section className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
      <div className={`lg:col-span-4 ${flip ? "lg:order-2" : ""}`}>
        <div className="lg:sticky lg:top-[120px]">
          <h2 className={`${H2} ${t.text}`}>{title}</h2>
          <p className={`${BODY} ${t.muted} mt-4 max-w-[46ch]`}>{children}</p>
        </div>
      </div>
      <div className="min-w-0 lg:col-span-8">{film}</div>
    </section>
  );
}

export function Part({ name, label, title, ratio, start, theme: t, className = "" }: { name: string; start?: number; label: string; title: string; ratio: string; theme: SiteTheme; className?: string }) {
  return (
    <figure className={`m-0 min-w-0 ${className}`}>
      <CaseFilm name={name} label={label} ratio={ratio} start={start} theme={t} />
      <figcaption className={`${SMALL} ${t.muted} mt-3`}>{title}</figcaption>
    </figure>
  );
}

/** Link to the product itself, drawn like the site's other pill buttons. */
export function VisitButton({ href, children, theme: t }: { href: string; children: ReactNode; theme: SiteTheme }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${t.pill} ${t.text} mt-6 inline-flex h-[44px] w-fit items-center rounded-full px-5 text-[14px] font-medium leading-none no-underline transition-transform duration-200 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100`}
    >
      {children}
    </a>
  );
}
