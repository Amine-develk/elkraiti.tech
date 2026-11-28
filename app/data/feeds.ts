import { getAllProjects } from "./projects";

export interface FeedConfig {
  title: string;
  description: string;
  origin: string;
  author: {
    name: string;
    email: string;
    url?: string;
  };
}

export function getFeedData() {
  const projects = getAllProjects();
  const config: FeedConfig = {
    title: "elkraiti.tech",
    description: "Projects and case studies",
    origin: "https://elkraiti.tech",
    author: {
      name: "amine",
      email: "work.elkraiti@gmail.com",
      url: "https://elkraiti.tech",
    },
  };

  return { projects, config };
}

export function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
