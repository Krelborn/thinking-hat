import { test, expect } from "@playwright/test";

test("landing page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Web Project Starter" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Get Started" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Learn More" })).toBeVisible();
  page.on("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "Get Started" }).click();
});
