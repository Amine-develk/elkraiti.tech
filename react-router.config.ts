import type { Config } from "@react-router/dev/config";

import { FLAGS } from "./app/flags.ts";

import fm from "front-matter";
import * as glob from "glob";
import fs from "node:fs";

const PROJECTS = glob
  .sync("./app/data/projects/**/project.mdx")
  .map((file) => {
    const post = fs.readFileSync(file, "utf-8");
    return fm(post).attributes as {
      slug?: unknown;
      published?: unknown;
    };
  });

const projectSlugs = PROJECTS.flatMap((project) => {
  if (project.published !== true) return [];
  if (
    typeof project.slug !== "string" ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug)
  ) {
    throw new Error("Published projects must have a valid kebab-case slug.");
  }
  return [project.slug];
});

if (new Set(projectSlugs).size !== projectSlugs.length) {
  throw new Error("Published projects must have unique slugs.");
}

export default {
  ssr: false,
  async prerender() {
    return [
      "/",
      "/cv",
      "/cv.pdf",

      "/projects",
      ...projectSlugs.map((slug) => `/projects/${slug}`),

      "/blog",
      ...projectSlugs.map((slug) => `/blog/${slug}`),

      "/atom.xml",
      "/feed.json",

      "/og-image.png",

      ...(FLAGS.WORKSHOP ? ["/workshop"] : []),
    ];
  },
} satisfies Config;
