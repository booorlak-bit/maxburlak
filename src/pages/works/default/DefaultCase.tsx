import type { SiteTheme } from "../../../components/site/siteTheme";
import { CaseFilm } from "../case/CaseFilm";
import { Beside, BODY, H1, H2, H3, Head, LEAD, Part, SMALL, VisitButton } from "../case/caseLayout";

const FACTS = [
  ["Role", "Design Lead"],
  ["Time", "January 2023 to January 2026"],
  ["Team", "2 designers, 8 engineers"],
  ["Stage", "Series A to Series B"],
] as const;

const PLAN = [
  ["Weeks 1 and 2", "Audit", "Mapped every screen and found the 20% of features that 80% of users touched. Wrote a cut list and took the tradeoffs to leadership."],
  ["Weeks 3 and 4", "Foundation", "Built tokens and core components while the new pricing flow was still being designed."],
  ["Week 5", "Build", "Designed in the morning, reviewed the implementation in the afternoon. Issues were fixed on the spot, without waiting for QA."],
  ["Week 6", "Ship", "Launched to 50% of new trials with tracking on the key flows."],
] as const;

const CUT = [
  ["Custom analytics", "Users could already export to their own BI tools."],
  ["AI recommendations", "A good demo with no validated use case. Moved to v2."],
  ["Three admin views", "Became one settings page."],
  ["Dark mode", "Two weeks of work. It shipped in month three."],
] as const;

const REPORTED = [
  ["1.8×", "development velocity"],
  ["$2.5M", "ARR impact"],
  ["−40%", "support tickets"],
] as const;

const EARLIER = [
  ["The design system", "I formalized tokens in week three. In week one they would have saved the parallel work."],
  ["Decision memos", "I started writing them in week four, to settle five stakeholders. They belong on day one."],
  ["A feature freeze", "Scope kept growing because nobody had set a cutoff. Week four should have been a hard stop."],
] as const;

export function DefaultCase({ theme: t }: { theme: SiteTheme }) {
  const line = `border-0 border-t border-solid ${t.borderHairline}`;
  return (
    <article className={`${t.font} flex flex-col gap-20 pb-10 md:gap-32 md:pb-20`}>
      <header>
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h1 className={`${H1} ${t.text} lg:col-span-7`}>One window for leads, records and workflows</h1>
          <p className={`${LEAD} ${t.muted} max-w-[46ch] lg:col-span-5`}>
            Default is software for revenue teams. I joined as the founding designer and led design for three years.
          </p>
        </div>
        <CaseFilm
          eager
          name="default/reel"
          start={4.7}
          className="mt-9 md:mt-12"
          theme={t}
          label="A run through the product: a table fills with leads, a record opens, a workflow is built, two views sit side by side, fields sync with Salesforce"
        />
        <dl className="m-0 mt-7 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
          {FACTS.map(([term, value]) => (
            <div key={term}>
              <dt className={`${SMALL} ${t.muted}`}>{term}</dt>
              <dd className={`${BODY} ${t.text} m-0 mt-1 max-w-[24ch]`}>{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section id="challenge" className="scroll-mt-28 grid gap-x-10 gap-y-6 lg:grid-cols-12">
        <h2 className={`${H2} ${t.text} lg:col-span-5`}>A working prototype, 12 beta customers, no design system</h2>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className={`${LEAD} ${t.text}`}>
            That was January 2023. Default wanted to replace the five to seven separate tools a revenue team works in.
          </p>
          <p className={`${BODY} ${t.muted} mt-5 max-w-[60ch]`}>
            The brief changed three times. There was no research budget, so I worked from Gong calls, support tickets and 15-minute customer check-ins. And the Series B depended on shipping the enterprise tier in six weeks.
          </p>
        </div>
      </section>

      <section id="solution" className="scroll-mt-28">
        <Head theme={t} title="Build a view from the CRM you already use">
          Pick the source, name the view, choose the fields. The table fills with records from Salesforce, HubSpot or Attio.
        </Head>
        <CaseFilm name="default/create" start={10.3} theme={t} label="Creating a view: choosing CRM objects, naming the view, picking fields, the table fills with leads" />
      </section>

      <Beside
        theme={t}
        title="Every mapping is visible before the sync"
        film={<CaseFilm name="default/sync" start={4.5} theme={t} label="Syncing changes: two columns have empty values, the mapping is approved, fields sync, a result appears" />}
      >
        Default lists the fields it found and the Salesforce field each one goes to. You approve it, watch the sync run and get a result you can undo.
      </Beside>

      <section className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        <div className="min-w-0">
          <CaseFilm name="default/filter" start={5.95} theme={t} label="Filtering leads by stage and saving the result as a new view" />
          <h2 className={`${H3} ${t.text} mt-5`}>A filter worth keeping becomes a view</h2>
          <p className={`${BODY} ${t.muted} mt-2 max-w-[54ch]`}>Set a condition, see the table change, save it under a name.</p>
        </div>
        <div className="min-w-0">
          <CaseFilm name="default/enrich" start={2.8} theme={t} label="Requesting a missing first name from a data provider inside the table cell" />
          <h2 className={`${H3} ${t.text} mt-5`}>Missing data is requested in the cell</h2>
          <p className={`${BODY} ${t.muted} mt-2 max-w-[54ch]`}>An empty cell offers to find the value. Pick a provider field and it lands in the same row.</p>
        </div>
      </section>

      <Beside
        flip
        theme={t}
        title="Drag a tab to the edge, get two views"
        film={<CaseFilm name="default/split" start={5.7} theme={t} label="Dragging a tab to the right edge splits the window into two tables" />}
      >
        The window splits and both tables stay open, each with its own filters. Select a few rows and the bulk actions appear at the bottom.
      </Beside>

      <section>
        <Head theme={t} title="The record opens on top of the table">
          The side panel has the short version: meetings, forms, recent activity. One click opens the full record with its history, its data sources and the company behind the person.
        </Head>
        <CaseFilm name="default/lead" start={11.5} theme={t} label="A lead opens in a side panel, then as a full record with activity, sources and company sessions" />
      </section>

      <section className="-mx-4 rounded-[20px] bg-[#0a0c11] px-4 py-12 md:-mx-8 md:px-8 md:py-16 lg:px-12 lg:py-20">
        <div className="mb-9 grid gap-x-10 gap-y-4 md:grid-cols-12 md:items-end">
          <h2 className={`${H2} text-white md:col-span-6`}>Test the workflow, then publish it</h2>
          <p className={`${BODY} max-w-[56ch] text-[#b8bcc4] md:col-span-5 md:col-start-8`}>
            Add a node, branch on a condition, run a test and read what happened at each step. The builder took three iterations and six weeks to ship.
          </p>
        </div>
        <CaseFilm name="default/workflow" start={5.9} theme={t} label="Building a workflow from the node library, running a test and publishing it" />
      </section>

      <section>
        <Head theme={t} title="The parts underneath">
          The tokens and core components came in weeks three and four. Here are six parts up close.
        </Head>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-12">
          <Part theme={t} name="default/el-nodes" ratio="3 / 4" title="Node library" label="Node library with logic, action, AI and record nodes" className="lg:col-span-4" />
          <Part theme={t} name="default/el-peek" ratio="3 / 4" title="Side panel" label="Side panel of a lead with meetings, form fills and activity" className="lg:col-span-4" />
          <div className="col-span-2 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1 lg:content-between lg:gap-y-0">
            <Part theme={t} name="default/el-map" start={2.3} ratio="1440 / 852" title="Field mapping" label="Choosing which Salesforce field a column maps to" />
            <Part theme={t} name="default/el-cmd" start={2.6} ratio="1440 / 852" title="Field search" label="Searching for a field across connected sources" />
          </div>
          <Part theme={t} name="default/el-chart" start={3.2} ratio="16 / 9" title="Company sessions" label="Bar chart of website sessions for a company" className="col-span-2 lg:col-span-6" />
          <Part theme={t} name="default/el-start" start={3.2} ratio="16 / 9" title="Starting from a file" label="Dropping a CSV file to start a new view" className="col-span-2 lg:col-span-6" />
        </div>
      </section>

      <section id="approach" className="scroll-mt-28">
        <h2 className={`${H2} ${t.text} max-w-[20ch]`}>Six weeks to the enterprise tier</h2>
        <ol className="m-0 mt-8 list-none p-0">
          {PLAN.map(([when, what, text]) => (
            <li key={when} className={`${line} grid gap-x-10 gap-y-1 py-5 md:grid-cols-12`}>
              <span className={`${BODY} ${t.muted} md:col-span-3`}>{when}</span>
              <span className={`${BODY} font-medium ${t.text} md:col-span-3`}>{what}</span>
              <span className={`${BODY} ${t.muted} max-w-[60ch] md:col-span-6`}>{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="cut" className="scroll-mt-28 grid gap-x-10 gap-y-7 lg:grid-cols-12">
        <h2 className={`${H2} ${t.text} lg:col-span-4`}>What we left out to make it</h2>
        <dl className="m-0 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8">
          {CUT.map(([name, why]) => (
            <div key={name}>
              <dt className={`${H3} ${t.text}`}>{name}</dt>
              <dd className={`${BODY} ${t.muted} m-0 mt-1.5 max-w-[40ch]`}>{why}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="results" className="scroll-mt-28 grid gap-x-10 gap-y-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className={`${BODY} ${t.muted}`}>Trial to paid, over 90 days</h2>
          <p className={`${t.text} m-0 mt-3 text-[clamp(56px,9vw,124px)] font-medium leading-[0.95] tracking-[-0.045em] tabular-nums`}>
            18% <span className={`${t.muted} text-[0.42em] tracking-[-0.02em]`}>to</span> 24%
          </p>
          <p className={`${BODY} ${t.muted} mt-5 max-w-[52ch]`}>
            Published as +34% relative. There was no control group, so I don't credit design alone for it.
          </p>
        </div>
        <div className="lg:col-span-5">
          <ul className="m-0 list-none p-0">
            {REPORTED.map(([value, label]) => (
              <li key={label} className={`${line} flex items-baseline justify-between gap-6 py-4`}>
                <span className={`${BODY} ${t.muted}`}>{label}</span>
                <span className={`${t.text} text-[26px] font-medium leading-none tracking-[-0.02em] tabular-nums`}>{value}</span>
              </li>
            ))}
          </ul>
          <p className={`${SMALL} ${t.muted} mt-3 max-w-[48ch]`}>Reported by the company. Baseline and method are not documented.</p>
        </div>
      </section>

      <section id="learnings" className="scroll-mt-28">
        <h2 className={`${H2} ${t.text}`}>What I would start earlier</h2>
        <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-3">
          {EARLIER.map(([name, text]) => (
            <div key={name}>
              <h3 className={`${H3} ${t.text}`}>{name}</h3>
              <p className={`${BODY} ${t.muted} mt-1.5 max-w-[42ch]`}>{text}</p>
            </div>
          ))}
        </div>
        <p className={`${SMALL} ${t.muted} mt-10 max-w-[70ch]`}>
          The films are animated from the project Figma files. People and companies in them are sample records.
        </p>
        <VisitButton theme={t} href="https://default.com">
          Visit default.com
        </VisitButton>
      </section>
    </article>
  );
}
