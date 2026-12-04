import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3100);
/** En local sous Windows : PW_CHANNEL=msedge utilise Edge déjà installé (pas de téléchargement de navigateur). */
const channel = process.env.PW_CHANNEL || undefined;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  reporter: [["list"]],
  grepInvert: process.env.CAPTURES ? undefined : /@captures/,
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "ordinateur", use: { ...devices["Desktop Chrome"], channel, viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel } },
  ],
  webServer: {
    // Lancement direct (sans npm) : Playwright arrête alors le serveur de façon fiable, y compris sous Windows.
    command: `node node_modules/next/dist/bin/next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Jamais de réutilisation : un serveur oublié servirait un ancien build.
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
