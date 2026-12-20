import { projects } from "./projects.ts";

// Share previews need absolute URLs, so this must match the live domain.
export const SITE_URL = "https://sano-rodrigue-official-portfolio.vercel.app";

const SITE_NAME = "Sano Rodrigue";

const HEADLINE = "Full-stack developer who stays with a problem until it works";

const defaultImage = {
  image: "/share/home.jpg",
  imageAlt: `${SITE_NAME}. ${HEADLINE}. Beside it, SharijaVuba's station board with sample data.`,
};

const pages = {
  "/": {
    title: `${SITE_NAME} | ${HEADLINE}`,
    description:
      "I'm Sano Rodrigue, based in Rwanda. I build web apps and backends with React, Node.js, PostgreSQL and Python. Software Engineering student at African Leadership University, specialising in Machine Learning.",
    ...defaultImage,
  },
  "/projects": {
    title: `Projects | ${SITE_NAME}`,
    description:
      "Web apps, backends and interface design by Sano Rodrigue.",
    ...defaultImage,
  },
};

for (const project of projects) {
  pages[`/projects/${project.slug}`] = {
    title: `${project.title} | ${SITE_NAME}`,
    description: project.description,
    // A project without its own picture shares the site image
    ...(project.heroImage
      ? {
          image: project.shareImage ?? project.heroImage,
          imageAlt: project.heroImageAlt ?? project.title,
        }
      : defaultImage),
  };
}

export const pagePaths = Object.keys(pages);

// Used by the build (static HTML for crawlers) and by <SEO> (client navigation).
export const getPageMeta = (path) => {
  const { title, description, image, imageAlt } = pages[path];
  const url = new URL(path, SITE_URL).href;
  const imageUrl = new URL(image, SITE_URL).href;

  return {
    title,
    tags: [
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: imageAlt },
    ],
  };
};
