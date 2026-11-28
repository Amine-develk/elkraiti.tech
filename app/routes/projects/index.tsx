import { Link } from "react-router";
import { H1 } from "../../components/Typography";

import { TimelineDateSquare } from "../../components/DateSquare";
import { type Project, getAllProjects } from "../../data/projects";
import { createMetaTags } from "../../utils/meta";

export const meta = () => {
  return createMetaTags({
    title: "Projects — elkraiti.tech",
    description: "Software development projects",
    url: "https://elkraiti.tech/projects",
    image: "https://elkraiti.tech/og-image.png",
  });
};

const ProjectItem: React.FC<{ project: Project }> = ({ project }) => {
  const { slug } = project;
  const href = `./${slug}`;

  const date = new Date(project.date);

  return (
    <li style={{ viewTransitionName: `project-container-${slug}` }}>
      <Link to={href} viewTransition className="flex gap-6">
        <TimelineDateSquare
          style={{ viewTransitionName: `project-date-${slug}` }}
          date={{
            year: date.getUTCFullYear(),
            month: date.getUTCMonth(),
            day: date.getUTCDate(),
          }}
        />

        <div className="flex flex-col gap-4">
          <h2 className="text-[2.7rem] leading-[2.5rem] font-semibold">
            <span style={{ viewTransitionName: `project-title-${slug}` }}>
              {project.title}
            </span>
          </h2>

          {project.description}
        </div>
      </Link>
    </li>
  );
};

export default function ProjectsIndex() {
  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <H1 id="projects">Projects</H1>
      </div>

      <ol className="flex flex-col gap-12 mt-8">
        {getAllProjects().map((project) => (
          <ProjectItem key={project.slug} project={project} />
        ))}
      </ol>
    </>
  );
}
