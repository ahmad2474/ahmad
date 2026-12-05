import type { NextConfig } from "next";
import { SITE_HOST, SITE_URL } from "./src/lib/site-seo";

/** Former production host. Redirected so links and search signals move to the canonical domain. */
const FORMER_HOST = "ahmad-umber.vercel.app";
/** Search Console verification file; left reachable on the former host so ownership stays verified for Change of address. */
const VERIFICATION_FILE = "google9a20f096034427a6\\.html";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: `/:path((?!${VERIFICATION_FILE}$).*)`,
        has: [{ type: "host", value: FORMER_HOST.replaceAll(".", "\\.") }],
        destination: `${SITE_URL}/:path`,
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/portraits/ahmad-particles-v1.bin",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:path*",
        missing: [{ type: "host", value: SITE_HOST.replaceAll(".", "\\.") }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};
export default nextConfig;
