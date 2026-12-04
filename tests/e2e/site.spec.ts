import { expect, test, type Page } from "@playwright/test";

const PAGES = [
  "/",
  "/realisations",
  "/contact",
  "/mentions-legales",
  "/savoir-faire/amenagement-paysager",
  "/savoir-faire/cascades-jeux-d-eau",
  "/savoir-faire/reproduction-artificielle-nature",
  "/savoir-faire/piscines",
];

const WHATSAPP = "https://wa.me/237658201367";

/** Collecte les erreurs JavaScript et console d'une page. */
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  return errors;
}

test.describe("Pages (mouvement réduit)", () => {
  test.use({ reducedMotion: "reduce" });

  for (const path of PAGES) {
    test(`${path} : statut, SEO de base, aucune erreur`, async ({ page }) => {
      const errors = trackErrors(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Rock Atitude/);
      const description = await page.locator('meta[name="description"]').getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThan(50);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /opengraph-image/);
      // Toutes les images ont un attribut alt.
      expect(await page.locator("img:not([alt])").count()).toBe(0);
      await page.waitForLoadState("networkidle");
      expect(errors).toEqual([]);
    });
  }

  test("tous les liens internes répondent", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const path of PAGES) {
      await page.goto(path);
      const hrefs = await page.locator("a[href^='/']").evaluateAll((els) => els.map((e) => e.getAttribute("href")!));
      hrefs.forEach((h) => seen.add(h.split("#")[0] || "/"));
    }
    for (const href of seen) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });

  test("liens externes : WhatsApp, téléphone, Facebook", async ({ page }) => {
    await page.goto("/");
    const wa = await page.locator("a[href*='wa.me']").evaluateAll((els) => els.map((e) => e.getAttribute("href")!));
    expect(wa.length).toBeGreaterThan(2);
    wa.forEach((h) => expect(h.startsWith(WHATSAPP)).toBe(true));
    await expect(page.locator("a[href='tel:+237658201367']").first()).toBeAttached();
    await expect(page.locator("a[href='https://www.facebook.com/rockatitudeofficiel']").first()).toBeAttached();
    const external = page.locator("a[target='_blank']");
    for (const rel of await external.evaluateAll((els) => els.map((e) => e.getAttribute("rel")))) {
      expect(rel).toContain("noopener");
    }
  });

  test("page inexistante : 404", async ({ page }) => {
    const res = await page.goto("/cette-page-n-existe-pas");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("chemin de pierres");
  });

  test("fichiers SEO", async ({ request }) => {
    for (const path of ["/sitemap.xml", "/robots.txt", "/manifest.webmanifest", "/opengraph-image", "/icon.svg", "/apple-icon"]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/savoir-faire/piscines");
  });

  test("données structurées valides (JSON)", async ({ page }) => {
    await page.goto("/savoir-faire/piscines");
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(blocks.length).toBeGreaterThanOrEqual(3);
    const types = blocks.map((b) => JSON.parse(b)["@type"]);
    expect(types).toEqual(expect.arrayContaining(["HomeAndConstructionBusiness", "Service", "BreadcrumbList"]));
  });
});

test.describe("Interactions", () => {
  test.use({ reducedMotion: "reduce" });

  test("galerie : filtres et visionneuse vidéo", async ({ page }) => {
    await page.goto("/realisations");
    const cards = page.locator("main ul li article");
    await expect(cards).toHaveCount(6);
    await page.getByRole("button", { name: /^Piscines/ }).click();
    await expect(cards).toHaveCount(3);
    await page.getByRole("button", { name: /^Tout voir/ }).click();
    await expect(cards).toHaveCount(6);

    await page.getByRole("button", { name: /Lire la vidéo : Piscine privée à Odza/ }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("video")).toHaveAttribute("src", "/media/videos/piscine-privee-odza.mp4");
    await dialog.getByRole("button", { name: "Vidéo suivante" }).click();
    await expect(dialog.locator("video")).not.toHaveAttribute("src", "/media/videos/piscine-privee-odza.mp4");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("vidéos servies avec le bon type", async ({ request }) => {
    const res = await request.get("/media/videos/entretien-eau-piscine.mp4");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("video/mp4");
  });

  test("quiz « Vrai ou faux ? »", async ({ page }) => {
    await page.goto("/#vrai-ou-faux");
    const section = page.locator("#vrai-ou-faux");
    const groups = section.getByRole("group");
    await expect(groups).toHaveCount(3);
    for (let i = 0; i < 3; i++) await groups.nth(i).getByRole("button", { name: "Reproduit" }).click();
    await expect(section.getByText("3 sur 3.")).toBeVisible();
    await section.getByRole("button", { name: "Rejouer" }).click();
    await expect(section.getByText("3 sur 3.")).toBeHidden();
  });

  test("formulaire : validation puis repli WhatsApp si l'e-mail n'est pas configuré", async ({ page }) => {
    await page.goto("/contact?prestation=piscines");
    await expect(page.locator("#prestation")).toHaveValue("Piscines");
    await page.getByRole("button", { name: "Envoyer ma demande" }).click();
    await expect(page.locator("#err-nom")).toBeVisible();
    await expect(page.locator("#err-telephone")).toBeVisible();
    await expect(page.locator("#err-message")).toBeVisible();
    await expect(page.locator("#err-consentement")).toBeVisible();
    await expect(page.locator("#nom")).toBeFocused();

    await page.fill("#nom", "Test Automatisé");
    await page.fill("#telephone", "699 00 00 00");
    await page.fill("#message", "Construction d'une piscine de 8 m sur 4 m à Yaoundé.");
    await page.check("#consentement");
    await page.waitForTimeout(3100); // l'anti-robot écarte les envois en moins de 3 s
    await page.getByRole("button", { name: "Envoyer ma demande" }).click();

    // Avec Resend : « Merci ». Sans : étape finale WhatsApp, message déjà rédigé. Jamais de mention « non activé ».
    const panel = page
      .locator("main")
      .locator("[role=status], [role=alert]")
      .filter({ hasText: /Plus qu'une étape|Merci/ })
      .first();
    await expect(panel).toBeVisible();
    await expect(page.locator("main")).not.toContainText(/pas encore activé|non configuré/i);
    const href = await panel.getByRole("link", { name: /WhatsApp/ }).getAttribute("href");
    expect(href).toContain("wa.me/237658201367?text=");
    expect(decodeURIComponent(href!)).toContain("Test Automatisé");
  });

  test("contact : plans d'accès intégrés, sans étape à déclencher", async ({ page }) => {
    await page.goto("/contact");
    const maps = page.locator('iframe[src^="https://www.google.com/maps"]');
    await expect(maps).toHaveCount(2);
    await expect(page.getByText("Afficher la carte")).toHaveCount(0);
  });

  test("API contact : rejet des données invalides, robots ignorés", async ({ request }) => {
    const invalid = await request.post("/api/contact", { data: { nom: "a" } });
    expect(invalid.status()).toBe(422);
    const bot = await request.post("/api/contact", {
      data: { nom: "Robot", telephone: "699000000", message: "spam spam spam", consentement: true, site_web: "http://spam", ouvert_a: 0 },
    });
    expect(bot.status()).toBe(200);
  });
});

test.describe("Navigation", () => {
  test.use({ reducedMotion: "reduce" });

  test("menu mobile", async ({ page, isMobile }) => {
    test.skip(!isMobile, "menu mobile uniquement");
    await page.goto("/");
    await page.getByRole("button", { name: "Ouvrir le menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole("button", { name: "Fermer le menu" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await page.getByRole("button", { name: "Ouvrir le menu" }).click();
    await menu.getByRole("link", { name: "Réalisations" }).click();
    await expect(page).toHaveURL(/\/realisations$/);
    await expect(menu).toBeHidden();
  });

  test("menu Savoir-faire (ordinateur)", async ({ page, isMobile }) => {
    test.skip(isMobile, "ordinateur uniquement");
    await page.goto("/contact");
    await page.getByRole("button", { name: "Savoir-faire" }).click();
    await page.locator("#menu-savoir-faire").getByRole("link", { name: /Piscines/ }).click();
    await expect(page).toHaveURL(/\/savoir-faire\/piscines$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Piscines sur mesure");
  });
});

test.describe("Mouvement complet", () => {
  test("intro, hero et défilement sans erreur", async ({ page }) => {
    test.setTimeout(120_000);
    const errors = trackErrors(page);
    await page.goto("/");
    await expect(page.locator(".intro-loader")).toBeHidden({ timeout: 6000 });
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("h1")).toHaveCSS("opacity", "1");
    // Tous les éléments du hero (accroche, boutons, lien) doivent être réellement visibles après l'entrée.
    await expect
      .poll(() => page.locator("[data-hero]").evaluateAll((els) => els.map((e) => getComputedStyle(e).opacity)), { timeout: 8000 })
      .toEqual(expect.arrayContaining(["1"]));
    await expect
      .poll(() => page.locator("[data-hero]").evaluateAll((els) => els.every((e) => getComputedStyle(e).opacity === "1")), { timeout: 8000 })
      .toBe(true);

    // Navigation côté client (transition en dalles) depuis le bouton du hero.
    await page.locator("main").getByRole("link", { name: "Demander un devis", exact: true }).first().click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Parlons de votre projet");

    // Retour à l'accueil puis défilement complet (cartes empilées, piste horizontale épinglée).
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    for (let y = 0; y < 14; y++) {
      await page.mouse.wheel(0, 900);
      await page.waitForTimeout(150);
    }
    await expect(page.locator("#vrai-ou-faux")).toBeAttached();
    expect(errors).toEqual([]);
  });
});
