import { test, expect } from "@playwright/test";

async function ready(page: import("@playwright/test").Page, path: string) {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(400);
}

test.describe("palette", () => {
  test("Ctrl+K opens, filter 'étude de cas' + Enter goes to a study", async ({ page }) => {
    await ready(page, "/");
    await page.keyboard.press("Control+K");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.type("étude de cas");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/projects\/workless$/);
  });

  test("'/' opens the palette, Escape closes it", async ({ page }) => {
    await ready(page, "/");
    await page.keyboard.press("/");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("/en palette speaks English", async ({ page }) => {
    await ready(page, "/en");
    await page.keyboard.press("Control+K");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toContainText("Open the terminal");
    await expect(dialog).toContainText("Proofs");
  });
});

test.describe("i18n", () => {
  test("/en sets html lang to en and offers the FR switch", async ({ page }) => {
    await ready(page, "/en");
    await expect
      .poll(() => page.evaluate(() => document.documentElement.lang))
      .toBe("en");
    await expect(page.locator('a[hreflang="fr"]')).toHaveAttribute("href", "/");
  });

  test("/ is French", async ({ page }) => {
    await ready(page, "/");
    expect(await page.evaluate(() => document.documentElement.lang)).toBe("fr");
  });
});

test.describe("studies", () => {
  for (const slug of ["workless", "deckhand", "project-oracle", "memory-vault"]) {
    test(`/projects/${slug} renders its h1 and a loaded cover`, async ({ page }) => {
      await ready(page, `/projects/${slug}`);
      await expect(page.locator("h1")).toBeVisible();
      const img = page.locator("main img").first();
      await expect
        .poll(() => img.evaluate((el) => (el as HTMLImageElement).naturalWidth))
        .toBeGreaterThan(0);
    });
  }
});

test.describe("redirects, feeds, proofs", () => {
  test("/projects/xearn redirects to /", async ({ request }) => {
    const res = await request.get("/projects/xearn", { maxRedirects: 0 });
    expect([301, 308]).toContain(res.status());
    expect(res.headers()["location"]).toBe("/");
  });

  test("rss feed has items and its OG cards are PNG", async ({ request }) => {
    const r = await request.get("/journal/rss.xml");
    expect(r.status()).toBe(200);
    expect(r.headers()["content-type"]).toContain("application/rss+xml");
    const xml = await r.text();
    expect(xml).toContain("<item>");
    const m = xml.match(/\/journal\/og\/([^"]+)/);
    expect(m).toBeTruthy();
    const og = await request.get(`/journal/og/${m![1]}`);
    expect(og.status()).toBe(200);
    expect(og.headers()["content-type"]).toContain("image/png");
  });

  test("/preuves shows the measured numbers", async ({ page }) => {
    await ready(page, "/preuves");
    await expect(page.getByRole("heading", { name: "Mesuré, pas estimé" })).toBeVisible();
    await expect(page.locator("main")).toContainText("673");
  });
});
