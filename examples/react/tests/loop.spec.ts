import { expect, test } from "@playwright/test";

import { button, expectDone, field, heading, select, submit } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/loop");
});

test("asks for a rating of each technology", async ({ page }) => {
  const ratings = [
    { technology: "Svelte", rating: "advanced" },
    { technology: "React", rating: "beginner" },
  ];

  await button(page, "Svelte").click();
  await button(page, "React").click();
  await button(page, "Next").click();

  await expect(heading(page, "How well do you know Svelte?")).toBeVisible();
  await select(page, "Rating", "Advanced");
  await button(page, "Next").click();

  await expect(heading(page, "How well do you know React?")).toBeVisible();
  await select(page, "Rating", "Beginner");
  await submit(page, { ratings });
  await expectDone(page, { ratings });
});

test("needs at least one technology", async ({ page }) => {
  await button(page, "Next").click();
  await expect(
    page.getByRole("toolbar", { name: "Technologies" }),
  ).toHaveAccessibleDescription("Pick at least one technology");
});

test("keeps the rating of each technology when their order changes", async ({
  page,
}) => {
  await button(page, "React").click();
  await button(page, "Vue").click();
  await button(page, "Next").click();
  await select(page, "Rating", "Advanced");
  await button(page, "Next").click();
  await select(page, "Rating", "Beginner");
  await button(page, "Back").click();
  await expect(heading(page, "How well do you know React?")).toBeVisible();
  await expect(field(page, "Rating")).toHaveText("Advanced");
  await button(page, "Back").click();

  // React is selected again, so it goes after Vue.
  await button(page, "React").click();
  await button(page, "React").click();
  await button(page, "Next").click();
  await expect(heading(page, "How well do you know Vue?")).toBeVisible();
  await expect(field(page, "Rating")).toHaveText("Beginner");
  await button(page, "Next").click();
  await expect(heading(page, "How well do you know React?")).toBeVisible();
  await expect(field(page, "Rating")).toHaveText("Advanced");
});
