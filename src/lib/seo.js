import { articles } from "./data.js";

// The live domain. Change this one line if the site moves.
export const SITE_URL = "https://www.abellmanuell.dev";

const NAME = "Abel Emmanuel";
const PERSON_ID = `${SITE_URL}/#person`;
const abs = (path) => `${SITE_URL}${path}`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: NAME,
  alternateName: "abellmanuell",
  url: abs("/"),
  image: abs("/abel-emmanuel.jpg"),
  jobTitle: ["Software Developer", "Founder of Foodrive"],
  nationality: { "@type": "Country", name: "Nigeria" },
  knowsAbout: [
    "Web development",
    "Mobile app development",
    "JavaScript",
    "React",
    "Flutter",
    "Dart",
    "Landing pages",
    "Sales funnels",
  ],
  sameAs: [
    "https://x.com/abellmanuell",
    "https://www.linkedin.com/in/abellmanuell/",
    "https://github.com/abellmanuell",
    "https://dev.to/abellmanuell",
  ],
};

const breadcrumbs = (...items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(path),
  })),
});

const staticPages = [
  {
    path: "/",
    title: "Abel Emmanuel | Software Developer & Landing Page Builder",
    description:
      "Abel Emmanuel is a mobile and web app developer from Nigeria who also builds high-converting sales funnels and landing pages. See projects and articles.",
    schema: [
      person,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: NAME,
        url: abs("/"),
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
    ],
  },
  {
    path: "/software-developer",
    title: "Mobile & Web App Developer in Nigeria | Abel Emmanuel",
    description:
      "Abel Emmanuel builds mobile and web apps with React, Flutter and JavaScript. Founder of Foodrive and Paau Market, and maker of Zaid, Fab3 and Digit.",
    ogType: "profile",
    schema: [
      {
        "@type": "ProfilePage",
        url: abs("/software-developer"),
        mainEntity: person,
      },
      breadcrumbs(["Home", "/"], ["Software Developer", "/software-developer"]),
    ],
  },
  {
    path: "/funnel-builder",
    title: "Sales Funnel & Landing Page Builder | Abel Emmanuel",
    description:
      "Get a sales page or landing page built to convert. Abel Emmanuel has built 20+ pages for affiliate marketers, ad specialists, authors and consultants.",
    schema: [
      {
        "@type": "Service",
        name: "Sales funnel and landing page design",
        serviceType: "Landing page design",
        url: abs("/funnel-builder"),
        provider: person,
      },
      breadcrumbs(["Home", "/"], ["Funnel Builder", "/funnel-builder"]),
    ],
  },
  {
    path: "/blog",
    title: "Blog: Flutter, React & Building in Public | Abel Emmanuel",
    description:
      "Articles by Abel Emmanuel on learning Dart and Flutter, building SaaS products in public, frontend development and growing as a developer in Nigeria.",
    schema: [
      {
        "@type": "Blog",
        name: "Abel Emmanuel's Blog",
        url: abs("/blog"),
        author: person,
      },
      breadcrumbs(["Home", "/"], ["Blog", "/blog"]),
    ],
  },
];

const articlePages = articles
  .filter((article) => article.link?.startsWith("/blog/"))
  .map((article) => {
    const image = article.image ?? "/og/default.jpg";
    return {
      path: article.link,
      title: `${article.seoTitle} | ${NAME}`,
      description: article.description,
      ogType: "article",
      image,
      published: article.published,
      schema: [
        {
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          datePublished: article.published,
          image: abs(image),
          url: abs(article.link),
          mainEntityOfPage: abs(article.link),
          inLanguage: "en",
          author: person,
        },
        breadcrumbs(
          ["Home", "/"],
          ["Blog", "/blog"],
          [article.title, article.link]
        ),
      ],
    };
  });

// Every indexable page. Prerendering and the sitemap are generated from this.
export const pages = [...staticPages, ...articlePages];

const escape = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

/** Returns the <head> tags for a path, used at build time and on navigation. */
export function renderHead(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = pages.find((p) => p.path === path);

  if (!page) {
    return [
      `<title data-seo>Page not found | ${NAME}</title>`,
      `<meta data-seo name="robots" content="noindex" />`,
    ].join("\n    ");
  }

  const meta = (key, name, content) =>
    `<meta data-seo ${key}="${name}" content="${escape(content)}" />`;
  const url = abs(page.path);
  const image = abs(page.image ?? "/og/default.jpg");
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": page.schema,
  }).replace(/</g, "\\u003c");

  return [
    `<title data-seo>${escape(page.title)}</title>`,
    meta("name", "description", page.description),
    meta("name", "author", NAME),
    meta("name", "robots", "index, follow, max-image-preview:large"),
    `<link data-seo rel="canonical" href="${url}" />`,
    meta("property", "og:site_name", NAME),
    meta("property", "og:type", page.ogType ?? "website"),
    meta("property", "og:title", page.title),
    meta("property", "og:description", page.description),
    meta("property", "og:url", url),
    meta("property", "og:image", image),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    ...(page.published
      ? [meta("property", "article:published_time", page.published)]
      : []),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:creator", "@abellmanuell"),
    meta("name", "twitter:title", page.title),
    meta("name", "twitter:description", page.description),
    meta("name", "twitter:image", image),
    `<script data-seo type="application/ld+json">${jsonLd}</script>`,
  ].join("\n    ");
}
