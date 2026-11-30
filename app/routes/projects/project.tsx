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
  const updatedDate = project.updated ? new Date(project.updated) : date;
  const monthNames = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAI",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];
  const publishedLabel = `${date.getUTCFullYear()} · ${monthNames[date.getUTCMonth()]} ${date.getUTCDate()}`;
  const updatedLabel = `${monthNames[updatedDate.getUTCMonth()]} ${updatedDate.getUTCDate()}, ${updatedDate.getUTCFullYear()}`;
  const readTime = project.readTime ?? 3;
  const ProjectContent = project.content;
  // Structured data for this project.
  const structuredData = createProjectStructuredData(project);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <div style={{ viewTransitionName: `project-container-${slug}` }}>
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xl leading-7 text-gray-500 dark:text-gray-400 sm:text-2xl sm:leading-8">
            <Link
              to="/projects"
              viewTransition
              className="hover:text-gray-900 dark:hover:text-gray-100"
              style={{ viewTransitionName: "hero-title-projects" }}
            >
              Projects
            </Link>
            <span>/</span>
            <span>{publishedLabel}</span>
            <span>·</span>
            <span>{readTime} min read</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">updated {updatedLabel}</span>
          </div>

          <div className="mt-6 flex min-w-0 items-start gap-4">
            <TimelineDateSquare
              style={{ viewTransitionName: `project-date-${slug}` }}
              className="mt-[0.59rem] shrink-0"
              date={{
                year: date.getUTCFullYear(),
                month: date.getUTCMonth(),
                day: date.getUTCDate(),
              }}
            />
            <h1 className="min-w-0 flex-1 line-clamp-2 text-[2.5rem] leading-[1.02] tracking-wide font-bold mt-[3px] sm:text-[3.25rem] sm:leading-[1.02] lg:text-[4rem] lg:leading-[1.02]">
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

          {project.subtitle && (
            <p className="mt-5 max-w-3xl text-xl leading-7 text-gray-600 dark:text-gray-300 sm:text-2xl sm:leading-8">
              {project.subtitle}
            </p>
          )}

          {project.cover && (
            <figure className="mt-10 overflow-hidden rounded-md border border-gray-300/70 bg-black dark:border-gray-700">
              <img
                src={project.cover}
                alt={project.coverAlt || project.title}
                width="1376"
                height="900"
                className="w-full object-cover"
              />
            </figure>
          )}

          {project.stack?.length && (
            <ul className="mt-8 flex list-none flex-wrap gap-2">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="whitespace-nowrap rounded-sm border border-gray-400 px-[3px] py-px text-sm uppercase text-gray-500"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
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
                img: ({
                  src,
                  alt,
                  width,
                  height,
                  loading,
                }: {
                  src: string;
                  alt?: string;
                  width?: number;
                  height?: number;
                  loading?: "eager" | "lazy";
                }) => (
                  <img
                    src={src}
                    alt={alt || ""}
                    width={width}
                    height={height}
                    loading={loading}
                    className="my-6 w-full rounded-md border border-gray-300/70 dark:border-gray-700"
                  />
                ),
                figure: ({ children }: { children: any }) => (
                  <figure className="my-8">{children}</figure>
                ),
                figcaption: ({ children }: { children: any }) => (
                  <figcaption className="mt-3 text-sm leading-5 text-gray-600 dark:text-gray-400">
                    {children}
                  </figcaption>
                ),
              };
            })()}
          />
        </div>

        <footer className="mt-24 grid gap-12 sm:grid-cols-2">
          <section>
            <a
              href="mailto:work.elkraiti@gmail.com"
              className="inline-flex rounded-sm border border-gray-500 px-5 py-3 text-sm font-medium uppercase tracking-wider"
            >
              Get in touch
            </a>
          </section>

          <section>
            <Link
              to="/projects"
              viewTransition
              className="inline-block text-xl font-medium underline underline-offset-4"
            >
              See all projects
            </Link>
          </section>
        </footer>
      </div>
    </div>
  );
}
