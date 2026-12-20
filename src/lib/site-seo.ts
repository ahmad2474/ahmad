import type { Metadata } from "next";

export const SITE_URL = "https://ahmadhassanai.com";
export const SITE_HOST = new URL(SITE_URL).hostname;
export const SITE_NAME = "Ahmad Hassan";
export const HOME_TITLE = "Ahmad Hassan - AI Engineer for Agents, n8n & Cloud";
export const HOME_DESCRIPTION = "Ahmad Hassan is an AI engineer in Lahore, Pakistan, who builds AI agents, RAG systems, n8n automations and AWS infrastructure. Founder of LabHounds.";
export const SHARE_IMAGE = { url: "/og/ahmad-hassan-v1.png", width: 1200, height: 630, alt: "Ahmad Hassan, AI Engineer. Agents, automation and cloud. Founder of LabHounds." };

/** Fail closed for local, preview and custom review environments. */
export function isIndexableDeployment(environment = process.env.VERCEL_ENV) {
  return environment === "production";
}

/**
 * Title, description, canonical and share tags for one page. Next replaces the
 * whole openGraph object per page, so every page must state its own URL and image.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website", locale: "en_US", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

export const PERSON_ID = `${SITE_URL}/#ahmad`;

/** Public identity facts also represented in the visible portfolio. */
export const PROFILE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profile`,
  url: `${SITE_URL}/`,
  name: HOME_TITLE,
  mainEntity: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Ahmad Hassan",
    url: `${SITE_URL}/`,
    jobTitle: ["AI Engineer", "DevOps Engineer"],
    description: "AI engineer based in Lahore, Pakistan, building AI agents, RAG pipelines, n8n automations and cloud infrastructure. Founder of LabHounds.",
    homeLocation: { "@type": "Place", name: "Lahore, Pakistan" },
    knowsAbout: ["Agentic AI", "Retrieval-augmented generation", "n8n", "Workflow automation", "AWS", "DevOps", "Terraform", "SEO"],
    worksFor: { "@type": "Organization", "@id": "https://labhounds.com/#organization", name: "LabHounds", url: "https://labhounds.com", founder: { "@id": PERSON_ID } },
    sameAs: ["https://github.com/ahmad2474", "https://linkedin.com/in/ahmadhassan102", "https://labhounds.com/author/ahmad-hassan/", "https://about.me/ahmadhassanai"],
  },
} as const;

/** Preferred site name for Google's site-name system, separate from page titles. */
export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
} as const;

/** Serialise JSON-LD without letting a value close the script element. */
export const jsonLd = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");
