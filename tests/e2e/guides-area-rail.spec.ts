import { expect, test } from "@playwright/test";

test("the chosen guide area stays visible in the sideways rail on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/guides?area=Porth", { waitUntil: "networkidle" });

  const current = page
    .getByRole("navigation")
    .locator('a[aria-current="true"]')
    .first();
  await expect(current).toContainText("Porth");
  await expect(async () => {
    const box = await current.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390);
  }).toPass();
});
