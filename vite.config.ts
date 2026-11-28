import mdx from "@mdx-js/rollup";
import { reactRouter } from "@react-router/dev/vite";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { reactCompilerPreset } from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import rehypeKatex from "rehype-katex";
import rehypeMermaid from "rehype-mermaid";
import rehypePrettyCode from "rehype-pretty-code";
import remarkFrontmatter from "remark-frontmatter";
import remarkMath from "remark-math";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig, type Plugin } from "vite";

import fm from "front-matter";
import * as glob from "glob";
import { createProjectOgImage } from "./app/utils/projectOgImage.tsx";
import { createFavicon } from "./createFavicon.ts";
import faviconsPlugin from "./faviconsPlugin.ts";

function projectOgImagesPlugin(): Plugin {
  let clientOutputDirectory: string | undefined;

  return {
    name: "project-og-images",
    configResolved(config) {
      if (config.command === "build") {
        clientOutputDirectory = resolve(config.root, "build/client");
      }
    },
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const url = new URL(request.url ?? "/", "http://localhost");
        const match = url.pathname.match(
          /^\/projects\/([a-z0-9]+(?:-[a-z0-9]+)*)\/og-image\.png$/,
        );
        if (request.method !== "GET" || !match) {
          next();
          return;
        }

        const project = readProjectMetadata().find(
          (metadata) => metadata.slug === match[1],
        );
        if (!project) {
          response.statusCode = 404;
          response.end("Project not found");
          return;
        }

        const image = createProjectOgImage(project);
        response.statusCode = 200;
        response.setHeader("Content-Type", "image/png");
        response.setHeader("Cache-Control", "public, max-age=3600");
        response.end(image);
      });
    },
    closeBundle() {
      if (!clientOutputDirectory) return;

      for (const project of readProjectMetadata()) {
        const outputPath = resolve(
          clientOutputDirectory,
          "projects",
          project.slug,
          "og-image.png",
        );
        mkdirSync(dirname(outputPath), { recursive: true });
        writeFileSync(outputPath, createProjectOgImage(project));
      }
    },
  };
}

function readProjectMetadata() {
  return glob
    .sync("./app/data/projects/**/project.mdx")
    .flatMap((file) => {
      const source = readFileSync(file, "utf8");
      const metadata = fm(source).attributes as {
        slug?: unknown;
        title?: unknown;
        cardTitleOffsetY?: unknown;
        published?: unknown;
      };
      if (metadata.published !== true) return [];

      if (
        typeof metadata.slug !== "string" ||
        typeof metadata.title !== "string" ||
        (metadata.cardTitleOffsetY !== undefined &&
          typeof metadata.cardTitleOffsetY !== "number")
      ) {
        throw new Error(`Published project has invalid metadata: ${file}`);
      }

      return [
        {
          slug: metadata.slug,
          title: metadata.title,
          ...(typeof metadata.cardTitleOffsetY === "number" && {
            cardTitleOffsetY: metadata.cardTitleOffsetY,
          }),
        },
      ];
    });
}

export default defineConfig({
  oxc: {
    jsx: {
      runtime: "automatic",
      refresh: false,
    },
  },
  plugins: [
    tailwindcss(),
    mdx({
      remarkPlugins: [remarkMath, remarkFrontmatter, remarkMdxFrontmatter],
      rehypePlugins: [
        rehypeKatex,
        [
          rehypeMermaid,
          {
            mermaidConfig: {
              theme: "default",
              flowchart: {
                subGraphTitleMargin: { top: 3, bottom: 5 },
              },
              themeVariables: {
                fontFamily: "var(--font-mono)",
                lineColor: "var(--palette-mermaid-line-color)",
                nodeBorder:
                  "var(--palette-mermaid-flowchart-node-border-color)",
                clusterBkg:
                  "var(--palette-mermaid-flowchart-cluster-background-color)",
                clusterBorder:
                  "var(--palette-mermaid-flowchart-cluster-border-color)",
              },
              themeCSS: `
                .node rect { rx: 2px; }
                .cluster rect { rx: 2px; }
                .node.database .label div {
                  translate: 1px -2px;
                }
                .cluster-label .nodeLabel {
                  opacity: 0.7;
                  color: var(--palette-mermaid-flowchart-cluster-label-color);
                }
                g.edgeLabel {
                  backdrop-filter: blur(8px);
                  .labelBkg {
                    border-radius: 3px;
                    padding: 0px 3px;
                    background-color: var(--palette-mermaid-flowchart-edge-label-background-color);
                  }
                  span.edgeLabel {
                    background-color: transparent;
                    p {
                      background-color: transparent;
                      color: var(--palette-mermaid-flowchart-edge-label-color);
                    }
                  }
                }
              `,
            },
          } satisfies Parameters<typeof rehypeMermaid>[0],
        ],
        [
          rehypePrettyCode,
          {
            theme: JSON.parse(readFileSync("./kay-theme-dark.json", "utf-8")),
          } satisfies Parameters<typeof rehypePrettyCode>[0],
          ,
        ],
      ],
    }),
    vanillaExtractPlugin(),
    projectOgImagesPlugin(),
    reactRouter(),
    babel({
      presets: [reactCompilerPreset()],
    }),
    faviconsPlugin(createFavicon(), {
      background: "#000000",
      appName: "KUBE",
      path: "/favicons",
    }),
  ],
});
