import { test } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

/**
 * Captures d'écran par section, pour la relecture visuelle (non exécutées par défaut).
 * Lancement : CAPTURES=1 npx playwright test --grep @captures
 */
const SHOTS: { name: string; path: string; target?: string }[] = [
  { name: "01-hero", path: "/" },
  { name: "02-univers", path: "/", target: "#univers" },
  { name: "03-savoir-faire", path: "/", target: "#savoir-faire" },
  { name: "04-savoir-faire-carte", path: "/", target: "#savoir-faire ol" },
  { name: "05-vrai-ou-faux", path: "/", target: "#vrai-ou-faux" },
  { name: "06-realisations", path: "/", target: "#realisations" },
  { name: "07-methode", path: "/", target: "#methode-titre" },
  { name: "08-bureaux", path: "/", target: "#bureaux-titre" },
  { name: "09-footer", path: "/", target: "footer" },
  { name: "10-page-realisations", path: "/realisations" },
  { name: "11-page-realisations-grille", path: "/realisations", target: "main ul" },
  { name: "12-page-piscines", path: "/savoir-faire/piscines" },
  { name: "13-page-piscines-prestations", path: "/savoir-faire/piscines", target: "#prestations-titre" },
  { name: "14-page-contact", path: "/contact" },
  { name: "15-page-contact-form", path: "/contact", target: "form" },
];

test.describe("@captures", () => {
  test.use({ reducedMotion: "reduce" });

  test("mesure performance accueil (4G lente, CPU ×4)", async ({ page, browser }, info) => {
    test.skip(info.project.name !== "mobile");
    test.setTimeout(120_000);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await cdp.send("Page.enable");
    let loadTs = Infinity;
    cdp.on("Page.loadEventFired", (e) => (loadTs = e.timestamp));
    const types = new Map<string, string>();
    const done: { type: string; bytes: number; ts: number }[] = [];
    cdp.on("Network.responseReceived", (e) => types.set(e.requestId, e.type));
    cdp.on("Network.loadingFinished", (e) => done.push({ type: types.get(e.requestId) ?? "", bytes: e.encodedDataLength, ts: e.timestamp }));
    await page.goto("/", { waitUntil: "load" });
    await page.waitForTimeout(4000);
    const sum = (f: (d: (typeof done)[number]) => boolean) => Math.round(done.filter(f).reduce((a, d) => a + d.bytes, 0) / 1024);
    const jsBytes = sum((d) => d.type === "Script" && d.ts <= loadTs) * 1024;
    const totalBytes = sum((d) => d.ts <= loadTs) * 1024;
    console.log(`PERF JS préchargé après load (autres pages) : ${sum((d) => d.type === "Script" && d.ts > loadTs)} Ko`);
    const metrics = await page.evaluate(
      () =>
        new Promise<{ lcp: number; cls: number; lcpEl: string }>((resolve) => {
          let lcp = 0;
          let lcpEl = "";
          let cls = 0;
          new PerformanceObserver((l) => {
            for (const e of l.getEntries() as (PerformanceEntry & { element?: Element })[]) {
              lcp = e.startTime;
              lcpEl = e.element?.tagName ?? "";
            }
          }).observe({ type: "largest-contentful-paint", buffered: true });
          new PerformanceObserver((l) => {
            for (const e of l.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) if (!e.hadRecentInput) cls += e.value;
          }).observe({ type: "layout-shift", buffered: true });
          setTimeout(() => resolve({ lcp, cls, lcpEl }), 500);
        }),
    );
    console.log(
      `PERF accueil mobile : LCP ${Math.round(metrics.lcp)} ms (${metrics.lcpEl}), CLS ${metrics.cls.toFixed(3)}, JS ${Math.round(jsBytes / 1024)} Ko compressés, total ${Math.round(totalBytes / 1024)} Ko`,
    );
    void browser;
  });

  test("capture image Open Graph", async ({ request }, info) => {
    test.skip(info.project.name !== "ordinateur");
    const res = await request.get("/opengraph-image");
    await mkdir("test-results/captures", { recursive: true });
    await writeFile("test-results/captures/opengraph.png", await res.body());
  });
  for (const shot of SHOTS) {
    test(`capture ${shot.name}`, async ({ page }, info) => {
      await page.goto(shot.path);
      await page.waitForLoadState("networkidle");
      if (shot.target) {
        await page.locator(shot.target).first().scrollIntoViewIfNeeded();
        await page.evaluate(() => window.scrollBy(0, -90));
      }
      await page.waitForTimeout(900);
      await page.screenshot({ path: `test-results/captures/${info.project.name}-${shot.name}.png` });
    });
  }
});
