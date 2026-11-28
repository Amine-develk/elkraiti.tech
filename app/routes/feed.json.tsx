import type { LoaderFunctionArgs } from "react-router";
import { getFeedData } from "../data/feeds";

export async function loader(_: LoaderFunctionArgs) {
  const { projects, config } = getFeedData();

  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: config.title,
    home_page_url: config.origin,
    feed_url: `${config.origin}/feed.json`,
    description: config.description,
    author: {
      name: config.author.name,
      url: config.author.url,
    },
    items: projects.map((project) => ({
      id: `${config.origin}/projects/${project.slug}`,
      url: `${config.origin}/projects/${project.slug}`,
      title: project.title,
      content_text: project.description || "",
      date_published: new Date(project.date).toISOString(),
      date_modified: new Date(project.date).toISOString(), // Assuming publish date = modified date
    })),
  };

  return new Response(JSON.stringify(feed, null, 2), {
    headers: {
      "Content-Type": "application/feed+json; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
