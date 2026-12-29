import backdropLake from "figma:asset/1723dc30a26c292e8e261d058957a5d86a08aba4.png";
import backdropRock from "figma:asset/90682fed47874abb2c36bd36539f03379d0ebf93.png";
import backdropMeadow from "figma:asset/23002981bf65eaf079e10c00c34adf2ce3ed84a4.png";
import backdropValley from "figma:asset/0b0719796a2d94b9b9adee712494181dc484dcbb.png";
import screenBuilder from "figma:asset/3b4613d13d275b7dbaf4a7a2106f20c0163fec1a.png";
import screenRecords from "figma:asset/home-records-screen.png";
import screenQuality from "figma:asset/a5471198fada2ad0c4d341dba7cd2666fc7898ba.png";
import screenCrowd from "figma:asset/a8154bba40fd1019b262715b7a3bbd1009a33013.png";

export type HomeWork = {
  meta: string;
  title: string;
  text: string;
  tradeoffs?: string;
  metrics: readonly (readonly [value: string, label: string])[];
  /** Where the figures come from, when they need a qualifier. */
  source?: string;
  backdrop: string;
  screen: string;
  alt: string;
  /** Takes the full row instead of half of it. */
  wide?: boolean;
};

/** Order matters: the index picks the case study path in MainV2. */
export const HOME_WORKS: readonly HomeWork[] = [
  {
    meta: "Default · B2B SaaS · 2023–2026",
    title: "3 iterations of workflow builder for Default.com based on user feedback and confirmed hypotheses",
    text: "Designed and refined Default’s workflow builder for revenue teams. No PRD, no dedicated research, hands-on design.",
    metrics: [["3", "workflow builder iterations"], ["6 weeks", "to ship"]],
    backdrop: backdropLake,
    screen: screenBuilder,
    alt: "Default.com workflow builder screens",
    wide: true,
  },
  {
    meta: "Default · B2B SaaS · 2023–2026",
    title: "Made the shift from list of records to system of records and central data storage place",
    text: "Led design through multiple platform iterations and built foundations for scalable design systems.",
    tradeoffs: "Kanban, calendar view and opportunities waited. Shipped core value first.",
    metrics: [["+34%", "trial to paid"], ["1.8×", "dev velocity"], ["$2.5M", "ARR impact"]],
    source: "Company-level figures reported by the team. Trial to paid moved from 18% to 24% over 90 days.",
    backdrop: backdropRock,
    screen: screenRecords,
    alt: "Default.com records and pipeline views",
  },
  {
    meta: "Apollo.io · B2B SaaS · 2021–2023",
    title: "Started as a small question about data quality, ended as a separate team project",
    text: "I picked up a small task, spotted signals that the functionality needed to expand, and turned it into a fully staffed squad and a standalone feature.",
    tradeoffs: "Service outside the platform waited. Focused on data quality on platform first.",
    metrics: [["+18%", "data accuracy"], ["+12%", "satisfaction"], ["−16%", "bounce rate"]],
    backdrop: backdropMeadow,
    screen: screenQuality,
    alt: "Apollo.io data quality feature screens",
  },
  {
    meta: "NDA project · B2C · B2B SaaS · 2020–2021",
    title: "250+ screens, 4 user roles, under 6 months to reshape the crowdfunding experience",
    text: "Led the product design and reshaped the way people support people. Direction changed three times.",
    tradeoffs: "Dropped the crypto direction, gamification and achievements.",
    metrics: [["250+", "screens"], ["4", "roles"], ["<6", "months"]],
    backdrop: backdropValley,
    screen: screenCrowd,
    alt: "Crowdfunding platform screens (NDA project)",
    wide: true,
  },
];
