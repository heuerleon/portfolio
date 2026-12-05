import type { APIRoute } from "astro";

const pages = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/legal", changeFrequency: "yearly", priority: 0.3 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
];

export const GET: APIRoute = ({ site }) => {
  const lastModified = new Date().toISOString();
  const urls = pages.map(
    ({ path, changeFrequency, priority }) => `  <url>
    <loc>${new URL(path, site)}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>${changeFrequency}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  );

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
