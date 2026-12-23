import { expect, test } from "@playwright/test";

import { button, expectDone, heading, select, submit } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/condition");
});

test("follows then when the condition is met", async ({ page }) => {
  const output = { softwareDeveloper: "yes", expertise: "backend" };

  await select(page, "Software Developer", "Yes");
  await button(page, "Next").click();
  await expect(heading(page, "What is your area of expertise?")).toBeVisible();
  await select(page, "Expertise", "Backend development");
  await submit(page, output);
  await expectDone(page, output);
});

test("follows else when the condition is not met", async ({ page }) => {
  const output = { softwareDeveloper: "no", interested: "maybe" };

  await select(page, "Software Developer", "No");
  await button(page, "Next").click();
  await expect(
    heading(page, "Are you interested in learning how to code?"),
  ).toBeVisible();
  await select(page, "Interested", "Maybe, I am not sure.");
  await submit(page, output);
  await expectDone(page, output);
});

test("only submits the values of the last path taken", async ({ page }) => {
  const output = { softwareDeveloper: "no", interested: "yes" };

  await select(page, "Software Developer", "Yes");
  await button(page, "Next").click();
  await select(page, "Expertise", "Mobile development");
  await button(page, "Back").click();

  await select(page, "Software Developer", "No");
  await button(page, "Next").click();
  await select(page, "Interested", "Yes, I am interested.");
  await submit(page, output);
  await expectDone(page, output);
});
