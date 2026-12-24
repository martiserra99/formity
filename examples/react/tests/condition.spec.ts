import { expect, test } from "@playwright/test";

import { button, expectDone, field, select, submit } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/condition");
});

test("validates and submits a personal account", async ({ page }) => {
  await button(page, "Next").click();
  await button(page, "Submit").click();
  await expect(page.getByText("Enter your name")).toBeVisible();

  const output = { kind: "personal", name: "Ada" };
  await field(page, "Name").fill(output.name);
  await submit(page, output);
  await expectDone(page, output);
});

test("validates and submits a company account", async ({ page }) => {
  await select(page, "Account type", "Company");
  await button(page, "Next").click();
  await button(page, "Submit").click();
  await expect(page.getByText("Enter your company name")).toBeVisible();

  const output = { kind: "company", company: "Acme" };
  await field(page, "Company name").fill(output.company);
  await submit(page, output);
  await expectDone(page, output);
});

test("switches to a company account without submitting the personal name", async ({
  page,
}) => {
  await button(page, "Next").click();
  await field(page, "Name").fill("Ada");
  await button(page, "Back").click();
  await select(page, "Account type", "Company");
  await button(page, "Next").click();

  const output = { kind: "company", company: "Acme" };
  await field(page, "Company name").fill(output.company);
  await submit(page, output);
  await expectDone(page, output);
});
