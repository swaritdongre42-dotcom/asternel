import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const site = readJson("../src/config/site.json");
const pages = readJson("../src/data/pages.json");
const legal = readJson("../src/data/legal.json");
const releases = readJson("../src/data/releases.json");
const directories = {
  apps: readJson("../src/data/apps.json"),
  games: readJson("../src/data/games.json"),
  tools: readJson("../src/data/tools.json")
};

const base = (site.domain.startsWith("http://") || site.domain.startsWith("https://")
  ? site.domain
  : "https://" + site.domain).replace(/\/$/, "");
const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
const defaultImage = "/og-image.png";
const defaultImageAlt = "Asternel logo and wordmark on a black background";
const routes = new Map();

function addRoute(path, title, description, image = defaultImage, imageAlt = defaultImageAlt, schema = null, primaryImage = null) {
  routes.set(path, { title, description, image, imageAlt, schema, primaryImage });
}

addRoute("/", null, site.description);

for (const category of Object.keys(directories)) {
  const directory = directories[category];
  addRoute("/" + category, directory.seoTitle || directory.title, directory.seoDescription || directory.description);

  for (const item of directory.items) {
    const latest = releases
      .filter((release) => release.project === item.slug)
      .sort((a, b) => b.date.localeCompare(a.date))[0];

    const title = item.seoTitle || item.name;
    const description = item.seoDescription || item.summary;
    const image = item.shareImage || defaultImage;
    const imageAlt = item.shareImageAlt || defaultImageAlt;
    const featuredShot = item.media?.screenshots?.find((shot) => shot.featured) || item.media?.screenshots?.[0];
    const primaryImage = featuredShot
      ? base + item.media.dir + featuredShot.file
      : null;
    let schema = null;

    if (category === "tools" && item.slug === "asternel-code" && latest) {
      const downloadUrls = (latest.downloads || [])
        .filter((download) => /^https:\/\//i.test(download.url))
        .map((download) => download.url);
      const screenshots = (item.media?.screenshots || []).map((shot) => ({
        "@type": "ImageObject",
        "contentUrl": base + item.media.dir + shot.file,
        "caption": shot.caption || item.name
      }));

      schema = {
        "@type": "SoftwareApplication",
        "@id": base + "/tools/asternel-code#software",
        "name": item.name,
        "url": base + "/tools/asternel-code",
        "description": description,
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Windows",
        "softwareVersion": latest.version,
        "image": primaryImage || (base + image),
        "screenshot": screenshots,
        "downloadUrl": downloadUrls,
        "publisher": { "@id": base + "/#organization" }
      };
    }

    addRoute(
      "/" + category + "/" + item.slug,
      title,
      description,
      image,
      imageAlt,
      schema,
      primaryImage
    );
  }
}

for (const [key, page] of Object.entries(pages)) {
  if (page?.title && page?.description) addRoute("/" + key, page.seoTitle || page.title, page.seoDescription || page.description);
}

addRoute("/downloads", "Downloads", "Find official Asternel downloads. Available products are listed with their published versions and installer links.");
addRoute("/support", "Support", "Get help with Asternel apps, games, tools and operating-system projects. Browse support information or send a request.");
addRoute("/updates", "Updates", "Read official Asternel product announcements, release notes and development updates.");
addRoute("/legal", "Asternel Legal Center — Terms, Privacy and Policies", "Browse Asternel website terms, privacy information, cookie policy, security disclosure and other policy documents. These documents are draft frameworks and are not yet in effect.");
addRoute("/legal/cookie-preferences", "Asternel Cookie Preferences", "Review and change optional browser storage preferences for the Asternel website.");
routes.get("/legal/cookie-preferences").noIndex = true;

for (const document of legal.documents) {
  addRoute(
    "/legal/" + document.slug,
    document.seoTitle || document.title,
    document.seoDescription || document.summary
  );
}

function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function upsertMeta(html, attribute, name, value) {
  const tag = '<meta ' + attribute + '="' + name + '" content="' + escapeAttribute(value) + '" />';
  const pattern = new RegExp("<meta\\s+" + attribute + "=\"" + name + "\"[^>]*>", "i");
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace(/<\/head>/i, tag + "\n</head>");
}

function upsertCanonical(html, url) {
  const tag = '<link rel="canonical" href="' + escapeAttribute(url) + '" />';
  return /<link\s+rel="canonical"[^>]*>/i.test(html)
    ? html.replace(/<link\s+rel="canonical"[^>]*>/i, tag)
    : html.replace(/<\/head>/i, tag + "\n</head>");
}

for (const [path, metadata] of routes) {
  let html = template;
  const title = metadata.title
    ? (metadata.title.toLowerCase().includes(site.name.toLowerCase()) ? metadata.title : metadata.title + " | " + site.name)
    : site.name + ": " + site.tagline;
  const imageUrl = /^https?:\/\//i.test(metadata.image)
    ? metadata.image
    : base + (metadata.image.startsWith("/") ? "" : "/") + metadata.image;
  const imageType = imageUrl.toLowerCase().endsWith(".jpg") || imageUrl.toLowerCase().endsWith(".jpeg")
    ? "image/jpeg"
    : imageUrl.toLowerCase().endsWith(".webp")
      ? "image/webp"
      : imageUrl.toLowerCase().endsWith(".svg")
        ? "image/svg+xml"
        : "image/png";

  html = html.replace(/<title>[\s\S]*?<\/title>/i, "<title>" + escapeAttribute(title) + "</title>");
  html = upsertMeta(html, "name", "description", metadata.description);
  if (metadata.noIndex) html = upsertMeta(html, "name", "robots", "noindex, follow");
  html = upsertMeta(html, "property", "og:title", title);
  html = upsertMeta(html, "property", "og:description", metadata.description);
  html = upsertMeta(html, "property", "og:type", "website");
  html = upsertMeta(html, "property", "og:site_name", site.name);
  html = upsertMeta(html, "property", "og:url", base + path);
  html = upsertMeta(html, "property", "og:image", imageUrl);
  html = upsertMeta(html, "property", "og:image:secure_url", imageUrl);
  html = upsertMeta(html, "property", "og:image:alt", metadata.imageAlt);
  html = upsertMeta(html, "property", "og:image:type", imageType);
  html = upsertMeta(html, "name", "twitter:card", "summary_large_image");
  html = upsertMeta(html, "name", "twitter:title", title);
  html = upsertMeta(html, "name", "twitter:description", metadata.description);
  html = upsertMeta(html, "name", "twitter:image", imageUrl);
  html = upsertMeta(html, "name", "twitter:image:alt", metadata.imageAlt);
  html = upsertCanonical(html, base + path);

  const graph = [];
  if (metadata.primaryImage) {
    graph.push({
      "@type": "WebPage",
      "@id": base + path + "#webpage",
      "url": base + path,
      "name": title,
      "description": metadata.description,
      "primaryImageOfPage": metadata.primaryImage
    });
  }
  if (metadata.schema) graph.push(metadata.schema);

  if (graph.length) {
    const payload = {
      "@context": "https://schema.org",
      "@graph": graph
    };
    const schema = JSON.stringify(payload).replace(/</g, "\\u003c");
    html = html.replace(/<\/head>/i, '<script type="application/ld+json">' + schema + "</script>\n</head>");
  }

  const target = path === "/"
    ? join(dist, "index.html")
    : join(dist, path.slice(1), "index.html");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html, "utf8");
}

for (const document of legal.documents) {
  const routeHtml = readFileSync(join(dist, "legal", document.slug, "index.html"), "utf8");
  const expectedDescription = document.seoDescription || document.summary;
  if (
    !routeHtml.includes("<title>" + escapeAttribute(document.seoTitle || document.title) + "</title>") ||
    !routeHtml.includes('name="description" content="' + escapeAttribute(expectedDescription) + '"')
  ) {
    throw new Error("Legal page metadata was not generated correctly: " + document.slug);
  }
}

const aboutHtml = readFileSync(join(dist, "about", "index.html"), "utf8");
const aboutPage = pages.about;
if (
  !aboutPage ||
  !aboutHtml.includes("<title>" + escapeAttribute(aboutPage.seoTitle || aboutPage.title) + "</title>") ||
  !aboutHtml.includes('name="description" content="' + escapeAttribute(aboutPage.seoDescription || aboutPage.description) + '"')
) {
  throw new Error("About page metadata was not generated correctly.");
}

const cookiePreferencesHtml = readFileSync(join(dist, "legal", "cookie-preferences", "index.html"), "utf8");
if (!cookiePreferencesHtml.includes('name="robots" content="noindex, follow"')) {
  throw new Error("Cookie preferences page must be marked noindex.");
}

const expectedProductRoute = join(dist, "tools", "asternel-code", "index.html");
const productHtml = readFileSync(expectedProductRoute, "utf8");
if (
  !productHtml.includes("Asternel Code 2.1.0") ||
  !productHtml.includes("SoftwareApplication") ||
  !productHtml.includes("/screenshots/asternel-code/editor.png") ||
  !productHtml.includes("primaryImageOfPage")
) {
  throw new Error("Asternel Code route metadata was not generated correctly.");
}

console.log("[seo] Generated static metadata for " + routes.size + " routes.");
