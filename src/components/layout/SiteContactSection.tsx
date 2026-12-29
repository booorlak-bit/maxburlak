import { usePostHog } from "../../analytics/posthog";
import { ContactForm } from "../ContactForm";
import { SiteBookCallButton, SiteGhostAnchor } from "../site/SiteButtons";
import { getSiteTheme } from "../site/siteTheme";

type SiteContactSectionProps = {
  isDark: boolean;
  bookCallUrl: string;
  contactEmailUrl: string;
  contactEmail: string;
  linkedinUrl: string;
  dribbbleUrl: string;
};

const TITLE = "text-[clamp(26px,2.3vw,32px)] font-medium leading-[1.14] tracking-[-0.022em]";
const BODY = "text-[16px] leading-[1.55]";

/** Contact card: the pitch and direct links on the left, the form on the right. */
export function SiteContactSection({
  isDark,
  bookCallUrl,
  contactEmailUrl,
  contactEmail,
  linkedinUrl,
  dribbbleUrl,
}: SiteContactSectionProps) {
  const posthog = usePostHog();
  const theme = getSiteTheme(isDark);
  const text = `${theme.text} ${theme.transition}`;
  const muted = `${theme.muted} ${theme.transition}`;
  const social = (platform: string) => () => posthog?.capture("social_link_clicked", { platform });

  return (
    <div
      className={`${theme.font} ${theme.panel} ${theme.transition} grid w-full gap-x-12 gap-y-10 rounded-2xl p-6 md:p-10 lg:grid-cols-2 lg:p-12 xl:gap-x-20`}
      data-name="Contact CTA"
    >
      <div className="flex min-w-0 flex-col items-start">
        <p
          className={`m-0 flex items-center gap-2 rounded-full py-1.5 pl-3 pr-3.5 text-[14px] leading-[1.45] ${isDark ? "bg-white/[0.08]" : "bg-[#0a0c11]/[0.06]"} ${text}`}
        >
          <span aria-hidden className={`size-2 rounded-full ${isDark ? "bg-[#54cfa4]" : "bg-[#117a50]"}`} />
          Available for new projects
        </p>
        <h2 className={`${TITLE} m-0 mt-6 max-w-[22ch] text-balance ${text}`}>
          Book a discovery call and let’s create valuable digital experience together.
        </h2>
        <p className={`${BODY} m-0 mt-4 max-w-[50ch] text-pretty ${muted}`}>
          I work best with founders who value speed, clarity, and outcomes over pixel-perfect decks. If you’re building something real,
          let’s figure out how I can help.
        </p>
        <div className="mt-10 lg:mt-auto lg:pt-10">
          <p className={`${BODY} m-0 ${muted}`}>Skip the form</p>
          <a
            href={contactEmailUrl}
            className={`${TITLE} mt-1 inline-block underline decoration-1 underline-offset-[6px] ${isDark ? "decoration-white/30 hover:decoration-white" : "decoration-[#0a0c11]/25 hover:decoration-[#0a0c11]"} ${text}`}
          >
            {contactEmail}
          </a>
          <div className="mt-6 flex flex-wrap gap-2">
            <SiteBookCallButton
              isDark={isDark}
              href={bookCallUrl}
              onClick={() => posthog?.capture("book_call_clicked", { source: "contact_section" })}
            >
              Book a call
            </SiteBookCallButton>
            <SiteGhostAnchor isDark={isDark} href={linkedinUrl} onClick={social("linkedin")} newTab>
              LinkedIn
            </SiteGhostAnchor>
            <SiteGhostAnchor isDark={isDark} href={dribbbleUrl} onClick={social("dribbble")} newTab>
              Dribbble
            </SiteGhostAnchor>
          </div>
        </div>
      </div>
      <ContactForm isDark={isDark} />
    </div>
  );
}
