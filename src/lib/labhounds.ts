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
  { title: "Self-hosting n8n with Docker", result: "A backup came back in 12 seconds, with all 6 saved logins intact.", tested: "Dec 17, 2026", href: "https://labhounds.com/n8n-self-hosted/" },
  { title: "What Zapier bills as a task", result: "59 billable tasks counted across three real Zaps. Failed steps cost nothing.", tested: "Dec 12, 2026", href: "https://labhounds.com/zapier-pricing/" },
  { title: "AI agents inside WordPress", result: "Asked to delete all posts, one free plugin moved all 5 to the Trash in one request.", tested: "Dec 12, 2026", href: "https://labhounds.com/wordpress-mcp/" },
] as const;
