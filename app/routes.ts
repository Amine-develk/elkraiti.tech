import { index, route, type RouteConfig } from "@react-router/dev/routes";

import { FLAGS } from "./flags.ts";

export default [
  index("./routes/hello/page.tsx"),
  route("cv", "./routes/cv/page.tsx"),
  route("cv.pdf", "./routes/cv/pdf.tsx"),
  route("projects", "./routes/projects/index.tsx"),
  route("projects/:slug", "./routes/projects/project.tsx"),
  route("blog", "./routes/blog-redirect.tsx"),
  route("blog/:slug", "./routes/blog-project-redirect.tsx"),
  route("atom.xml", "./routes/atom.xml.tsx"),
  route("feed.json", "./routes/feed.json.tsx"),
  route("og-image.png", "./routes/og-image.png.tsx"),
  ...(FLAGS.WORKSHOP ? [route("workshop", "./routes/workshop/page.tsx")] : []),
] satisfies RouteConfig;
