import type { ReactNode } from "react";
import { getCaseStudyPageContent } from "../../content/caseStudyContent";
import { getOtherWorksProjects, getProjectByCaseStudySlug } from "../../content/worksPage";
import { getSiteTheme, SITE_FONT, type SiteTheme } from "../../components/site/siteTheme";
import { isCaseStudyPageVisible } from "../../sanity/mapCaseStudyContent";
import { useCms } from "../../sanity/CmsProvider";
import { resolveProjectBySlug, useWorksContent } from "../../sanity/useWorksContent";
import { DefaultCase } from "./default/DefaultCase";
import { CaseStudyBackLink, CaseStudyOtherProjects, CaseStudyPageContentView } from "./CaseStudyPageContent";

/** Case studies told with films. They have their own page and do not need a CMS entry. */
const FILM_CASES: Record<string, (props: { theme: SiteTheme }) => ReactNode> = {
  default: DefaultCase,
};

type ProjectCaseStudyPageProps = {
  isDark: boolean;
  slug: string;
};

export function ProjectCaseStudyPage({ isDark, slug }: ProjectCaseStudyPageProps) {
  const t = getSiteTheme(isDark);
  const worksContent = useWorksContent();
  const { caseStudies } = useCms();
  const { project: cmsResolvedProject, caseStudy } = resolveProjectBySlug(worksContent, caseStudies, slug);
  const project = cmsResolvedProject ?? getProjectByCaseStudySlug(slug);

  const FilmCase = Object.hasOwn(FILM_CASES, slug) ? FILM_CASES[slug] : undefined;

  if ((!project && !FilmCase) || (caseStudy && !isCaseStudyPageVisible(caseStudy))) {
    return (
      <div
        data-route="works-project"
        className={`w-full shrink-0 rounded-[20px] ${t.surface} ${t.transition} my-0 md:my-[24px]`}
      >
        <div className="mx-auto flex w-full max-w-[980px] flex-col px-4 py-20 md:px-8">
          <CaseStudyBackLink theme={t} />
          <p className={`${SITE_FONT} ${t.muted} ${t.body} mt-8`}>Project not found.</p>
        </div>
      </div>
    );
  }

  const otherProjects = getOtherWorksProjects(worksContent.allProjects, slug);

  return (
    <div
      data-route="works-project"
      className={`w-full shrink-0 rounded-[20px] ${t.surface} ${t.transition} my-0 md:my-[24px]`}
    >
      <div
        className={`mx-auto flex w-full flex-col gap-10 px-4 pb-20 pt-8 md:px-8 md:pb-28 md:pt-12 ${FilmCase ? "max-w-[1240px] md:gap-10" : "max-w-[980px] md:gap-16"}`}
      >
        <CaseStudyBackLink theme={t} />
        {FilmCase ? (
          <FilmCase theme={t} />
        ) : project ? (
          <CaseStudyPageContentView project={project} content={getCaseStudyPageContent(project, caseStudy)} theme={t} isDark={isDark} />
        ) : null}
        <CaseStudyOtherProjects
          projects={otherProjects}
          theme={t}
          isDark={isDark}
          title={worksContent.moreWorksTitle}
        />
      </div>
    </div>
  );
}
