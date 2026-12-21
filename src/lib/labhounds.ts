/**
 * LabHounds facts shown on the homepage. Every figure comes from the linked
 * article's published test results; add new tests at the top and keep three.
 */
export const LABHOUNDS = {
  name: "LabHounds",
  url: "https://labhounds.com",
  author: "https://labhounds.com/author/ahmad-hassan/",
  tools: "https://labhounds.com/tools/",
  templates: "https://github.com/labhoundsai/n8n-templates",
} as const;

export const LAB_TESTS = [
  { title: "n8n vs Zapier vs Make: the real cost", result: "The same 3 workflows on each. At list prices, 1,000 runs a month would cost $58.50 to $133.50 on Zapier and $16 on Make.", tested: "Dec 20, 2026", href: "https://labhounds.com/n8n-vs-zapier-vs-make/" },
  { title: "Self-hosting n8n with Docker", result: "A backup came back in 12 seconds, with all 6 saved logins intact.", tested: "Dec 17, 2026", href: "https://labhounds.com/n8n-self-hosted/" },
  { title: "AI agents inside WordPress", result: "Asked to delete all posts, one free plugin moved all 5 to the Trash in one request.", tested: "Dec 12, 2026", href: "https://labhounds.com/wordpress-mcp/" },
] as const;
