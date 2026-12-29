import { useEffect, useState } from "react";
import { Link } from "react-router";
import backdrop from "figma:asset/1723dc30a26c292e8e261d058957a5d86a08aba4.png";
import { PortfolioImage } from "../PortfolioImage";
import { SITE_FONT } from "../site/siteTheme";

type SiteFooterProps = {
  isDark: boolean;
};

const COLUMNS: { title: string; links: [string, string][] }[] = [
  {
    title: "Work",
    links: [["Works", "/works"], ["Approach", "/approach"], ["Ventures", "/ventures"], ["Playground", "/playground"]],
  },
  {
    title: "More",
    links: [["Feed", "/feed"], ["About", "/about"], ["FAQ", "/faq"], ["Privacy", "/privacy"]],
  },
  {
    title: "Elsewhere",
    links: [
      ["LinkedIn", "https://www.linkedin.com/in/maxburlak/"],
      ["Dribbble", "https://dribbble.com/maxburlak"],
      ["Medium", "https://medium.com/@booorlak"],
      ["Email", "mailto:hey@maxburlak.com"],
    ],
  },
];

const BODY = "m-0 text-[16px] leading-[1.55]";
const LINK = "text-[16px] leading-[1.55] flex min-h-9 items-center text-white/75 no-underline transition-colors hover:text-white";

/** Current time in Barcelona. Rendered after mount so the prerendered HTML stays stable. */
function LocalTime() {
  const [now, setNow] = useState<string>();
  useEffect(() => {
    const tick = () =>
      setNow(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Madrid" }));
    tick();
    const timer = window.setInterval(tick, 15_000);
    return () => window.clearInterval(timer);
  }, []);
  return <>Barcelona{now ? <span className="tabular-nums">, {now}</span> : null}</>;
}

export function SiteFooter(_props: SiteFooterProps) {
  return (
    <footer
      data-site-footer
      className={`${SITE_FONT} relative mt-3 w-full overflow-hidden rounded-2xl bg-[#0d1216] text-white md:mt-5`}
    >
      <PortfolioImage alt="" src={backdrop} className="absolute inset-0 size-full object-cover object-[50%_60%]" sizes="100vw" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/80" />
      <div className="relative flex min-h-[420px] flex-col justify-between gap-16 p-6 md:p-10 lg:min-h-[480px] lg:p-12">
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-2 xl:gap-x-20">
          <p className="m-0 max-w-[20ch] text-[clamp(26px,2.3vw,32px)] font-medium leading-[1.14] tracking-[-0.022em] text-balance">Product Designer &amp; Design Engineer for B2B SaaS and AI Products.</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className={`${BODY} !mb-1.5 font-medium`}>{column.title}</p>
                {column.links.map(([label, href]) =>
                  href.startsWith("/") ? (
                    <Link key={label} to={href} className={LINK}>
                      {label}
                    </Link>
                  ) : (
                    <a
                      key={label}
                      href={href}
                      className={LINK}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {label}
                    </a>
                  ),
                )}
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2 text-[16px] leading-[1.55] text-white/75">
          <p className="m-0">© 2026 Max Burlak</p>
          <p className="m-0">
            <LocalTime />
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="min-h-11 cursor-pointer text-[16px] border-0 bg-transparent p-0 text-white transition-colors hover:text-white/75"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
