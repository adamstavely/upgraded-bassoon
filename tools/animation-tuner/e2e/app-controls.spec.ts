import { expect, test } from "./toolcraft-product-test";

test("browser: tuner opens with the build-up playing", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator('[data-slot="toolcraft-runtime-app"]')).toBeVisible({ timeout: 20_000 });
  await expect(page.getByRole("application", { name: "Canvas viewport" })).toBeVisible();
  const output = page.locator("[data-toolcraft-product-output]");
  await expect(output).toBeVisible({ timeout: 20_000 });
  await expect(output).toHaveAttribute("data-tuner-illustration", /.+/);
  await expect(page.getByText("Build-up", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy settings" })).toBeVisible();
  await expect(page.getByRole("button", { name: /Play playback|Pause playback/ })).toBeVisible();
});

test("browser: tuner canvas keeps media upload off", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("[data-toolcraft-product-output]")).toBeVisible({ timeout: 20_000 });
  await expect(page.getByRole("button", { name: /upload/i })).toHaveCount(0);
});
