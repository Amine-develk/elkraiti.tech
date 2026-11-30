import type { ProjectMetadata } from "../data/projects";

export interface MetaConfig {
  title: string;
  description: string;
  url: string;
  image?: string;
  type?: "website" | "article" | "profile";
  publishDate?: string;
  modifiedDate?: string;
}

export const DEFAULT_META = {
  siteName: "elkraiti.tech",
  author: "amine",
  twitterHandle: "",
  locale: "en_US",
  defaultImage: "https://elkraiti.tech/og-image.png",
};

export function createMetaTags(config: MetaConfig) {
  const {
    title,
    description,
    url,
    image = DEFAULT_META.defaultImage,
    type = "website",
    publishDate,
    modifiedDate,
  } = config;

  const tags = [
    { title },
    { name: "description", content: description },

    // Canonical URL
    { tagName: "link", rel: "canonical", href: url },

    // OpenGraph
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: type },
    { property: "og:site_name", content: DEFAULT_META.siteName },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: title },
    { property: "og:locale", content: DEFAULT_META.locale },

    // Twitter Card
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: title },

    // Additional meta
    { name: "author", content: DEFAULT_META.author },
    { name: "robots", content: "index, follow" },
    { name: "language", content: "en" },
  ];

  if (DEFAULT_META.twitterHandle) {
    tags.push(
      { name: "twitter:site", content: DEFAULT_META.twitterHandle },
      { name: "twitter:creator", content: DEFAULT_META.twitterHandle },
    );
  }

  // Add article-specific meta
  if (type === "article" && publishDate) {
    tags.push(
      { property: "article:published_time", content: publishDate },
      {
        property: "article:author",
        content: `https://${DEFAULT_META.siteName}`,
      },
      { property: "article:section", content: "Technology" },
      { property: "article:tag", content: "Web Development" },
    );

    if (modifiedDate) {
      tags.push({ property: "article:modified_time", content: modifiedDate });
    }
  }

  return tags;
}

export function createProjectMeta(project: ProjectMetadata) {
  const url = `https://${DEFAULT_META.siteName}/projects/${project.slug}`;
  const publishDate = new Date(project.date).toISOString();
  const modifiedDate = project.updated
    ? new Date(project.updated).toISOString()
    : publishDate;
  const title = `${project.seoTitle || project.title} — ${DEFAULT_META.siteName}`;

  const ogImageUrl = `https://${DEFAULT_META.siteName}/projects/${project.slug}/og-image.png`;

  return createMetaTags({
    title,
    description: project.description,
    url,
    image: project.image || ogImageUrl,
    type: "article",
    publishDate,
    modifiedDate,
  });
}

export function createProjectStructuredData(project: ProjectMetadata) {
  const ogImageUrl = `https://${DEFAULT_META.siteName}/projects/${project.slug}/og-image.png`;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: project.image || ogImageUrl,
    author: {
      "@type": "Person",
      name: DEFAULT_META.author,
      url: `https://${DEFAULT_META.siteName}`,
    },
    publisher: {
      "@type": "Organization",
      name: DEFAULT_META.siteName,
      logo: {
        "@type": "ImageObject",
        url: `https://${DEFAULT_META.siteName}/logo.png`,
      },
    },
    dateCreated: project.date,
    dateModified: project.updated || project.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://${DEFAULT_META.siteName}/projects/${project.slug}`,
    },
  };
}
