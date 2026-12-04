import { expect, test } from "@playwright/test";

test("after suggesting a business the visitor can suggest another or go back to browsing", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/suggest-a-business");
  await page.getByLabel("Business name").fill("Audit Test Bakery");
  await page.getByLabel("Town or village").fill("Treorchy");
  await page.getByRole("button", { name: "Send suggestion" }).click();

  const thanks = page.getByRole("status").filter({ hasText: "Thank you" });
  await expect(thanks).toContainText("Your suggestion has been received.");
  await expect(
    thanks.getByRole("link", { name: "Browse businesses" }),
  ).toHaveAttribute("href", "/businesses");

  await thanks
    .getByRole("button", { name: "Suggest another business" })
    .click();
  await expect(page.getByLabel("Business name")).toHaveValue("");
  await expect(
    page.getByRole("button", { name: "Send suggestion" }),
  ).toBeVisible();
});
