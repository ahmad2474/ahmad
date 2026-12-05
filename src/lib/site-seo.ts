export const SITE_URL = "https://ahmadhassanai.com";
export const SITE_HOST = new URL(SITE_URL).hostname;
export const SITE_NAME = "Ahmad Hassan";

/** Fail closed for local, preview and custom review environments. */
export function isIndexableDeployment(environment = process.env.VERCEL_ENV) {
  return environment === "production";
}


/** Public identity facts also represented in the visible portfolio. */
export const PROFILE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profile`,
  url: `${SITE_URL}/`,
  name: "Ahmad Hassan | Agentic AI Developer in Lahore",
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#ahmad`,
    name: "Ahmad Hassan",
    url: `${SITE_URL}/`,
    jobTitle: ["Agentic AI Developer", "DevOps Engineer"],
    description: "Agentic AI Developer and DevOps Engineer based in Lahore, Pakistan, building AI agents, RAG pipelines and cloud infrastructure.",
    homeLocation: { "@type": "Place", name: "Lahore, Pakistan" },
    knowsAbout: ["Agentic AI", "Retrieval-augmented generation", "AWS", "DevOps", "Terraform", "SEO"],
    worksFor: { "@type": "Organization", name: "LabHounds", url: "https://labhounds.com" },
    sameAs: ["https://github.com/ahmad2474", "https://linkedin.com/in/ahmadhassan102"],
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
