import { test, expect } from "@playwright/test";
import { SITE_NAME, SITE_URL, SITE_HOST, isIndexableDeployment } from "../src/lib/site-seo";

const production = process.env.VERCEL_ENV === "production";

test("only the production environment opts into indexing", () => {
  expect(isIndexableDeployment("production")).toBe(true);
  for (const environment of ["preview", "development", "staging", ""]) expect(isIndexableDeployment(environment)).toBe(false);
});

test("homepage metadata matches the deployment policy and canonical site", async ({ request }) => {
  const response = await request.get("/", { headers: { host: SITE_HOST, "user-agent": "Googlebot" } });
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toMatch(new RegExp(`<link rel="canonical" href="${SITE_URL.replaceAll(".", "\\.")}/?"`));
  expect(html).toContain(production ? 'name="robots" content="index, follow"' : 'name="robots" content="noindex, nofollow"');
  expect(response.headers()["x-robots-tag"]).toBeUndefined();
  expect(html).toContain("Lahore, Pakistan");
});

test("alternate hosts and the assistant API cannot be indexed", async ({ request }) => {
  const alternate = await request.get("/", { headers: { host: "portfolio-review.vercel.app" } });
  expect(alternate.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  const api = await request.get("/api/ahmad", { headers: { host: SITE_HOST } });
  expect(api.headers()["x-robots-tag"]).toBe("noindex, nofollow");
});

test("the former vercel.app host redirects to the canonical domain, except the verification file", async ({ request }) => {
  const home = await request.get("/projects", { headers: { host: "ahmad-umber.vercel.app" }, maxRedirects: 0 });
  expect(home.status()).toBe(308);
  expect(home.headers()["location"]).toBe(`${SITE_URL}/projects`);
  const verification = await request.get("/google9a20f096034427a6.html", { headers: { host: "ahmad-umber.vercel.app" }, maxRedirects: 0 });
  expect(verification.status()).toBe(200);
});

test("robots permits public pages and sitemap contains canonical indexable routes", async ({ request }) => {
  const robots = await request.get("/robots.txt", { headers: { host: SITE_HOST } });
  expect(robots.status()).toBe(200);
  const rules = await robots.text();
  expect(rules).toContain("Allow: /");
  expect(rules).toContain("Disallow: /api/");
  if (production) expect(rules).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  else expect(rules).not.toContain("Sitemap:");
  const sitemap = await request.get("/sitemap.xml", { headers: { host: SITE_HOST } });
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml.match(/<loc>/g)?.length ?? 0).toBe(production ? 6 : 0);
  if (production) for (const path of ["/", "/projects", "/projects/opspilot-ai", "/projects/insightloop", "/projects/cloudops-knowledge-assistant", "/projects/n8n-lead-routing"]) expect(xml).toContain(`<loc>${SITE_URL}${path}</loc>`);
  expect(xml).not.toContain(`<loc>${SITE_URL}/blog</loc>`);
  expect(xml).not.toMatch(/#identity|#projects|\/api\//);
});

test("public profile and every project are represented in server-rendered HTML", async ({ request }) => {
  const response = await request.get("/", { headers: { host: SITE_HOST, "user-agent": "Googlebot" } });
  const html = await response.text();
  expect(html).toContain("<title>Ahmad Hassan - AI Engineer for Agents, n8n &amp; Cloud</title>");
  expect(html).toContain(`<meta property="og:site_name" content="${SITE_NAME}"`);
  expect(html).toContain('class="hero-location">Based in Lahore, Pakistan.</p>');
  const websiteScript = html.match(/<script id="ahmad-website" type="application\/ld\+json">([\s\S]*?)<\/script>/);
  expect(websiteScript).not.toBeNull();
  const website = JSON.parse(websiteScript![1]);
  expect(website).toMatchObject({ "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` });
  const script = html.match(/<script id="ahmad-profile" type="application\/ld\+json">([\s\S]*?)<\/script>/);
  expect(script).not.toBeNull();
  const profile = JSON.parse(script![1]);
  expect(profile["@type"]).toBe("ProfilePage");
  expect(profile.mainEntity["@type"]).toBe("Person");
  expect(profile.mainEntity.name).toBe("Ahmad Hassan");
  expect(profile.mainEntity.sameAs).toEqual(["https://github.com/ahmad2474", "https://linkedin.com/in/ahmadhassan102", "https://labhounds.com/author/ahmad-hassan/", "https://about.me/ahmadhassanai"]);
  expect(profile.mainEntity.jobTitle).toEqual(["AI Engineer", "DevOps Engineer"]);
  expect(profile.mainEntity.worksFor).toMatchObject({ "@type": "Organization", name: "LabHounds", founder: { "@id": profile.mainEntity["@id"] } });
  for (const key of ["opspilot", "insightloop", "cloudops", "leadflow"]) expect(html).toContain(`id="project-panel-${key}"`);
  expect(html).toContain("A Next.js data agent explores a synthetic retail warehouse");
  expect(html).toContain("An in-development RAG system for on-call cloud and DevOps questions");
});

test("visible portfolio copy uses no em dashes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/", "/projects", "/projects/opspilot-ai", "/projects/n8n-lead-routing", "/blog"]) {
    await page.goto(path);
    expect(await page.locator("body").innerText()).not.toContain("—");
  }
});

for (const width of [1440, 390]) {
  test(`location introduction and project tabs retain the compact layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 960 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator(".hero-location")).toBeVisible();
    await expect(page.getByRole("tab", { name: /OpsPilot/ })).toHaveAttribute("aria-controls", "project-panel-opspilot");
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    await expect(page.locator(".project-panel")).toHaveCount(4);
    await expect(page.locator(".narrative-section,.hero")).toHaveCount(7);
    await page.screenshot({ path: `/tmp/ahmad-seo-hero-${width}.png` });
    await page.getByRole("tab", { name: /InsightLoop/ }).click();
    await expect(page.getByRole("tabpanel")).toHaveAttribute("id", "project-panel-insightloop");
    await page.getByRole("tab", { name: /CloudOps/ }).click();
    await expect(page.getByRole("tabpanel")).toHaveAttribute("id", "project-panel-cloudops");
    await expect(page.getByRole("tabpanel")).toContainText("IN DEVELOPMENT");
    await page.screenshot({ path: `/tmp/ahmad-seo-project-${width}.png` });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test("every indexable page has its own title, description, share URL and a working share image", async ({ request }) => {
  const paths = ["/", "/projects", "/projects/opspilot-ai", "/projects/insightloop", "/projects/cloudops-knowledge-assistant", "/projects/n8n-lead-routing"];
  const titles = new Set<string>(), descriptions = new Set<string>();
  for (const path of paths) {
    const html = await (await request.get(path, { headers: { host: SITE_HOST, "user-agent": "Googlebot" } })).text();
    const decode = (text = "") => text.replaceAll("&amp;", "&").replaceAll("&#x27;", "'");
    const meta = (key: string) => decode(html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`))?.[1]);
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1]);
    titles.add(title); descriptions.add(meta("description"));
    expect(title.length, path).toBeLessThanOrEqual(60);
    expect(meta("description").length, path).toBeLessThanOrEqual(155);
    expect(meta("og:title")).toBe(title);
    expect(meta("og:url").replace(/\/$/, "")).toBe(`${SITE_URL}${path}`.replace(/\/$/, ""));
    expect(meta("og:image")).toBe(`${SITE_URL}/og/ahmad-hassan-v1.png`);
    expect(meta("twitter:card")).toBe("summary_large_image");
    expect(html).not.toContain('name="keywords"');
  }
  expect(titles.size).toBe(paths.length); expect(descriptions.size).toBe(paths.length);
  const image = await request.get("/og/ahmad-hassan-v1.png");
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toBe("image/png");
});
