import { type Route } from "./+types/project";

import GithubIcon from "../../components/icons/Github";
import { Link } from "react-router";
import { TimelineDateSquare } from "../../components/DateSquare";
import { getProject } from "../../data/projects";
import {
  createProjectMeta,
  createProjectStructuredData,
} from "../../utils/meta";

export const meta: Route.MetaFunction = ({ params }) => {
  const project = getProject(params.slug);
  if (project) return createProjectMeta(project);

  return [
    { title: "Project not found — elkraiti.tech" },
    {
      name: "description",
      content: "The requested project could not be found.",
    },
    { name: "robots", content: "noindex, nofollow" },
  ];
};

export default function ProjectPage({ params }: Route.ComponentProps) {
  const project = getProject(params.slug);
  if (!project) return <div>Project not found</div>;

  const { slug } = project;
  const date = new Date(project.date);
  const ProjectContent = project.content;
  const titleFontSizeMobile = `${4 * (project.titleMobileSizeRatio ?? 1)}rem`;

  // Structured data for this project.
  const structuredData = createProjectStructuredData(project);

  return (
    <div
      style={
        {
          "--titleFontSizeMobile": titleFontSizeMobile,
        } as React.CSSProperties
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <h1
        className={`text-[1.8rem] sm:text-[2rem] tracking-wide font-light mb-1`}
      >
        <Link to="/projects" viewTransition>
          <span
            style={{ viewTransitionName: "hero-title-projects" }}
            className="[view-transition-class:herotitle]"
          >
            Projects
          </span>
        </Link>
      </h1>

      <div style={{ viewTransitionName: `project-container-${slug}` }}>
        <div className="flex gap-6 mb-14">
          <TimelineDateSquare
            style={{ viewTransitionName: `project-date-${slug}` }}
            className="mt-[0.59rem]"
            date={{
              year: date.getUTCFullYear(),
              month: date.getUTCMonth(),
              day: date.getUTCDate(),
            }}
          />
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <h1 className="min-w-0 flex-1 text-(size:--titleFontSizeMobile) leading-(--titleFontSizeMobile) sm:text-[4rem] sm:leading-[4rem] lg:text-[5rem] lg:leading-[4.7rem] md:text-[4rem] md:leading-[3.9rem] tracking-wide font-bold mt-[3px]">
              <span
                style={{ viewTransitionName: `project-title-${slug}` }}
                className="[view-transition-class:project-title]"
              >
                {project.title}
              </span>
            </h1>
            {project.repositoryUrl && (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                className="ml-auto mt-2 shrink-0 rounded-sm text-gray-500 hover:text-gray-900 dark:hover:text-gray-100"
              >
                <GithubIcon className="h-7 w-7 fill-current sm:h-8 sm:w-8" />
              </a>
            )}
          </div>
        </div>

        <div className="space-y-6 text-[16px] leading-[22px]">
          {/**
           * Auto‑slug + id for level-1 headings so they can be linked via #fragment.
           * Keeps track of used ids to ensure uniqueness when duplicate titles appear.
           */}
          <ProjectContent
            components={(() => {
              const slugify = (text: string) =>
                text
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9\s-]/g, "")
                  .replace(/\s+/g, "-")
                  .replace(/-+/g, "-");

              const extractText = (node: any): string => {
                if (node == null) return "";
                if (typeof node === "string" || typeof node === "number")
                  return String(node);
                if (Array.isArray(node)) return node.map(extractText).join("");
                if (node.props && node.props.children)
                  return extractText(node.props.children);
                return "";
              };

              const withId = (children: any) => slugify(extractText(children));

              return {
                h1: ({ children }: { children: any }) => {
                  const id = withId(children);
                  return (
                    <h1
                      id={id}
                      className="group scroll-mt-36 relative text-[36px] sm:text-[40px] leading-[38px] mt-[180px] font-bold font-sans"
                    >
                      <a
                        href={`#${id}`}
                        className="absolute -left-8 top-0 opacity-0 group-hover:opacity-70 transition focus:opacity-100"
                        aria-label="Permalink"
                      >
                        #
                      </a>
                      {children}
                    </h1>
                  );
                },
                h2: ({ children }: { children: any }) => {
                  const id = withId(children);
                  return (
                    <h2
                      id={id}
                      className="group scroll-mt-30 relative text-[27px] leading-[30px] mt-10 font-bold font-sans"
                    >
                      <a
                        href={`#${id}`}
                        className="absolute -left-7 top-0 opacity-0 group-hover:opacity-70 transition focus:opacity-100"
                        aria-label="Permalink"
                      >
                        #
                      </a>
                      {children}
                    </h2>
                  );
                },
                h3: ({ children }: { children: any }) => (
                  <h3 className="text-[24px] leading-[26px] mt-[40px] font-semibold font-sans">
                    {children}
                  </h3>
                ),
                p: ({ children }: { children: any }) => (
                  <p className="text-left sm:text-justify">{children}</p>
                ),
                ul: ({ children }: { children: any }) => (
                  <ul className="list-disc pl-6 space-y-3">{children}</ul>
                ),
                li: ({ children }: { children: any }) => (
                  <li className="text-left">{children}</li>
                ),
                pre: ({ children }: { children: any }) => {
                  const isCodeBlock = (children as any).type === "code";
                  if (isCodeBlock) {
                    return (
                      <pre className="bg-gray-900/85 dark:bg-gray-800/70 rounded-md py-4 px-5 overflow-x-auto font-mono text-[13px]">
                        {children}
                      </pre>
                    );
                  }
                  return <pre>{children}</pre>;
                },
                blockquote: ({ children }: { children: any }) => (
                  <blockquote className="border-l-4 py-4 border-gray-300 dark:border-gray-600 pl-5 italic text-gray-700 dark:text-gray-300">
                    {children}
                  </blockquote>
                ),
              };
            })()}
          />
        </div>
      </div>
    </div>
  );
}
