import { test, expect } from "@playwright/test";

test.describe("Authentication", () => {
  const email = `test-${Date.now()}@example.com`;
  //signup
  test("user can signup", async ({ page }) => {
    await page.goto("/signup");

    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password", { exact: true }).fill("Playwright123$#");
    await page.getByLabel("Confirm Password").fill("Playwright123$#");

    await page.getByRole("button", { name: "Signup" }).click();

    await expect(page).toHaveURL("/login");
  });

  //login
  test("user can login", async ({ page }) => {
    await page.goto("/login");

    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill("Playwright123$#");

    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL("/");
  });

  test("rejects wring password", async ({ page }) => {
    await page.goto("/login");

    await page.getByLabel("Email").fill(email);
    await page.getByLabel("Password").fill("Playwright123$#Wrong");

    await page.getByRole("button", { name: "Login" }).click();
    await expect(page).toHaveURL("/login");
  });
});
