import { expect, test } from "@playwright/test";

import { button, expectDone, field, heading, row, submit } from "./helpers";

const answers = {
  name: "Ada",
  email: "ada@example.com",
  company: "Analytical",
  role: "Programmer",
};

// Every test starts at the review.
test.beforeEach(async ({ page }) => {
  await page.goto("/examples/jump");
  await expect(button(page, "Back")).toHaveCount(0);
  await field(page, "Name").fill(answers.name);
  await field(page, "Email").fill(answers.email);
  await button(page, "Next").click();
  await field(page, "Company").fill(answers.company);
  await field(page, "Role").fill(answers.role);
  await button(page, "Next").click();
  await expect(heading(page, "Review your answers")).toBeVisible();
});

test("reviews and submits the answers", async ({ page }) => {
  await expect(row(page, "Name")).toHaveText(answers.name);
  await expect(row(page, "Email")).toHaveText(answers.email);
  await expect(row(page, "Company")).toHaveText(answers.company);
  await expect(row(page, "Role")).toHaveText(answers.role);
  await submit(page, answers);
  await expectDone(page, answers);
});

test("edits both forms from the review", async ({ page }) => {
  const edited = { ...answers, name: "Grace", role: "Admiral" };

  await button(page, "Edit Yourself").click();
  await expect(field(page, "Name")).toHaveValue(answers.name);
  await field(page, "Name").fill(edited.name);
  await button(page, "Save").click();
  await expect(row(page, "Name")).toHaveText(edited.name);

  await button(page, "Edit Work").click();
  await expect(field(page, "Role")).toHaveValue(answers.role);
  await field(page, "Role").fill(edited.role);
  await button(page, "Save").click();
  await expect(row(page, "Role")).toHaveText(edited.role);

  await submit(page, edited);
  await expectDone(page, edited);
});

test("goes back to the review without saving", async ({ page }) => {
  await button(page, "Edit Yourself").click();
  await field(page, "Name").fill("Grace");
  await button(page, "Back").click();

  await expect(heading(page, "Review your answers")).toBeVisible();
  await expect(row(page, "Name")).toHaveText(answers.name);
});
