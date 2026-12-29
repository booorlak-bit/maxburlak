import { Link } from "react-router";
import { PortfolioImage } from "../../components/PortfolioImage";
import { ArrowRightIcon } from "../../components/site/ArrowRightIcon";
import { SiteGhostLink } from "../../components/site/SiteButtons";
import { getSiteTheme, type SiteTheme } from "../../components/site/siteTheme";
import { HOME_WORKS, type HomeWork } from "./homeWorks";

const TITLE = "m-0 text-[clamp(26px,2.3vw,32px)] font-medium leading-[1.14] tracking-[-0.022em] text-balance";
const CARD_TITLE = "m-0 text-[20px] font-medium leading-[1.3] tracking-[-0.012em] text-balance";
const BODY = "m-0 text-[16px] leading-[1.55] text-pretty";
const SMALL = "m-0 text-[14px] leading-[1.45]";

function WorkCard({ work, to, theme }: { work: HomeWork; to: string; theme: SiteTheme }) {
  const text = `${theme.text} ${theme.transition}`;
  const muted = `${theme.muted} ${theme.transition}`;
  return (
    <Link to={to} className="group/card block w-full rounded-2xl no-underline">
      <div className={`relative overflow-hidden rounded-2xl ${theme.panel} ${work.wide ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[4/3]"}`}>
        <PortfolioImage alt="" src={work.backdrop} className="absolute inset-0 size-full object-cover" />
        <PortfolioImage
          alt={work.alt}
          src={work.screen}
          className={`absolute left-1/2 top-[9%] max-w-none -translate-x-1/2 rounded-t-xl shadow-[0_24px_60px_rgba(0,0,0,0.35)] transition-transform duration-500 ease-out group-hover/card:-translate-y-1.5 ${work.wide ? "w-[84%]" : "w-[88%]"}`}
        />
      </div>
      <div className={`mt-5 grid gap-x-10 gap-y-4 ${work.wide ? "md:grid-cols-2" : ""}`}>
        <div>
          <p className={`${SMALL} ${muted}`}>{work.meta}</p>
          <h3 className={`${CARD_TITLE} mt-1.5 max-w-[38ch] ${text}`}>{work.title}</h3>
        </div>
        <div className="flex flex-col items-start gap-4">
          <p className={`${BODY} max-w-[54ch] ${muted}`}>
            {work.text}
            {work.tradeoffs ? <span className="mt-2 block">{work.tradeoffs}</span> : null}
          </p>
          <div>
            <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-2 p-0">
              {work.metrics.map(([value, label]) => (
                <li key={label} className={`${BODY} ${muted}`}>
                  <span className={`font-medium ${text}`}>{value}</span> {label}
                </li>
              ))}
            </ul>
            {work.source ? <p className={`${SMALL} mt-2 max-w-[54ch] ${muted}`}>{work.source}</p> : null}
          </div>
          <div className={`flex min-h-8 items-center gap-1 text-[15px] font-medium ${text}`}>
            View case study
            <ArrowRightIcon className="transition-transform duration-200 group-hover/card:translate-x-0.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}

/** Home page works: one wide card, two halves, one wide card. */
export function SelectedWorks({ isDark, paths }: { isDark: boolean; paths: readonly string[] }) {
  const theme = getSiteTheme(isDark);
  return (
    <div className={`${theme.font} w-full min-w-0`}>
      <div className="mb-7 flex flex-col items-start gap-x-10 gap-y-5 md:mb-9 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className={`${TITLE} ${theme.text} ${theme.transition}`}>Selected works</h2>
          <p className={`${BODY} mt-3 max-w-[60ch] ${theme.muted} ${theme.transition}`}>
            Real outcomes from B2B SaaS engagements. Each started with constraints and ended with measurable change.
          </p>
        </div>
        <SiteGhostLink isDark={isDark} to="/works" icon="arrow">
          View more projects
        </SiteGhostLink>
      </div>
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        {HOME_WORKS.map((work, index) => (
          <div key={work.title} className={`min-w-0 ${work.wide ? "md:col-span-2" : ""}`}>
            <WorkCard work={work} to={paths[index] ?? "/works"} theme={theme} />
          </div>
        ))}
      </div>
    </div>
  );
}
