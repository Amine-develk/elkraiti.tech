import type { ComponentType } from "react";

export type ProjectMetadata = {
  slug: string;
  title: string;
  date: string;
  description: string;
  repositoryUrl?: string;
  titleMobileSizeRatio?: number;
  cardTitleOffsetY?: number;
  image?: string;
  published?: boolean;
};

export type Project = ProjectMetadata & {
  published: true;
  content: ComponentType<{ components?: Record<string, unknown> }>;
};

type ProjectModule = {
  default: Project["content"];
  frontmatter?: Partial<ProjectMetadata>;
};

const projectModules = Object.entries(
  import.meta.glob<ProjectModule>("./**/project.mdx", { eager: true }),
);

let projects: Project[] | undefined;

export function getAllProjects() {
  if (projects) return projects;

  const loadedProjects = projectModules
    .flatMap(([path, module]) => {
      const metadata = module.frontmatter;
      if (metadata?.published !== true) return [];

      if (
        typeof metadata.slug !== "string" ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(metadata.slug) ||
        typeof metadata.title !== "string" ||
        typeof metadata.date !== "string" ||
        typeof metadata.description !== "string" ||
        Number.isNaN(new Date(metadata.date).getTime())
      ) {
        throw new Error(`Published project has invalid frontmatter: ${path}`);
      }

      return [
        {
          slug: metadata.slug,
          title: metadata.title,
          date: metadata.date,
          description: metadata.description,
          ...(typeof metadata.repositoryUrl === "string" && {
            repositoryUrl: metadata.repositoryUrl,
          }),
          ...(typeof metadata.titleMobileSizeRatio === "number" && {
            titleMobileSizeRatio: metadata.titleMobileSizeRatio,
          }),
          ...(typeof metadata.cardTitleOffsetY === "number" && {
            cardTitleOffsetY: metadata.cardTitleOffsetY,
          }),
          ...(typeof metadata.image === "string" && {
            image: metadata.image,
          }),
          published: true as const,
          content: module.default,
        },
      ];
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const slugs = new Set<string>();
  for (const project of loadedProjects) {
    if (slugs.has(project.slug)) {
      throw new Error(`Duplicate project slug: ${project.slug}`);
    }
    slugs.add(project.slug);
  }

  projects = loadedProjects;
  return loadedProjects;
}

export function getProject(slug: string | undefined) {
  return getAllProjects().find((project) => project.slug === slug);
}
