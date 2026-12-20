// Renders public/og/ahmad-hassan-v1.png (1200x630) from the real portrait point cloud.
// Run: node scripts/og-image.mjs. Use a new version in the file name when it changes, because social sites cache by URL.
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const data = (path, type) => `data:${type};base64,${readFileSync(new URL(`../${path}`, import.meta.url)).toString("base64")}`;
const font = name => data(`node_modules/@fontsource-variable/${name}`, "font/woff2");
const html = `<style>
@font-face { font-family: Grotesk; src: url(${font("space-grotesk/files/space-grotesk-latin-wght-normal.woff2")}); font-weight: 300 700; }
@font-face { font-family: Inter; src: url(${font("inter/files/inter-latin-wght-normal.woff2")}); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: radial-gradient(ellipse at 76% 45%, #5b3a8a66, transparent 55%), #08070c; color: #f0edf5; font-family: Inter; }
img { position: absolute; right: 10px; top: 22px; width: 620px; filter: brightness(1.2) drop-shadow(0 0 30px #7650b555); -webkit-mask-image: linear-gradient(#000 74%, transparent 97%); }
main { position: absolute; left: 72px; top: 0; height: 630px; display: flex; flex-direction: column; justify-content: center; }
h1 { font: 400 112px/.98 Grotesk; letter-spacing: -.055em; }
h1 span { color: #c1a3ff; }
.role { margin-top: 34px; font: 400 42px/1.2 Grotesk; letter-spacing: -.02em; }
.line { margin-top: 14px; font-size: 29px; color: #c9bfd8; }
.site { margin-top: 44px; font-size: 26px; color: #c1a3ff; }
</style><img src="${data("public/portraits/ahmad-particle-transparent-v1.png", "image/png")}"><main><h1>Ahmad<br><span>Hassan</span>.</h1><p class="role">AI Engineer</p><p class="line">Agents, automation and cloud.<br>Founder of LabHounds.</p><p class="site">ahmadhassanai.com</p></main>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: new URL("../public/og/ahmad-hassan-v1.png", import.meta.url).pathname });
await browser.close();
