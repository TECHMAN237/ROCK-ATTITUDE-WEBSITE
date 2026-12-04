import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/** Audit automatique WCAG 2.1 A et AA (axe-core). */
const PAGES = [
  "/",
  "/realisations",
  "/contact",
  "/mentions-legales",
  "/savoir-faire/amenagement-paysager",
  "/savoir-faire/cascades-jeux-d-eau",
  "/savoir-faire/reproduction-artificielle-nature",
  "/savoir-faire/piscines",
  "/page-introuvable",
];

async function audit(page: Page, include?: string) {
  // Le logotype (gris #808080 de la charte) est exempté des exigences de contraste (WCAG 1.4.3, « logotypes »).
  let builder = new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).exclude("[data-logotype]");
  if (include) builder = builder.include(include);
  const { violations } = await builder.analyze();
  return violations.map((v) => ({
    regle: v.id,
    impact: v.impact,
    description: v.help,
    elements: v.nodes.slice(0, 4).map((n) => `${n.target.join(" ")} — ${n.failureSummary?.split("\n")[1]?.trim() ?? ""}`),
  }));
}

test.describe("Accessibilité", () => {
  test.use({ reducedMotion: "reduce" });

  for (const path of PAGES) {
    test(`${path} : aucune violation WCAG A/AA`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      expect(await audit(page)).toEqual([]);
    });
  }

  test("menu mobile ouvert", async ({ page, isMobile }) => {
    test.skip(!isMobile, "menu mobile uniquement");
    await page.goto("/");
    await page.getByRole("button", { name: "Ouvrir le menu" }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
    expect(await audit(page, "#menu-mobile")).toEqual([]);
  });

  test("visionneuse vidéo ouverte", async ({ page }) => {
    await page.goto("/realisations");
    await page.getByRole("button", { name: /Lire la vidéo/ }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    expect(await audit(page, "[role=dialog]")).toEqual([]);
  });

  test("formulaire avec erreurs affichées", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Envoyer ma demande" }).click();
    await expect(page.locator("#err-nom")).toBeVisible();
    expect(await audit(page, "form")).toEqual([]);
  });
});
