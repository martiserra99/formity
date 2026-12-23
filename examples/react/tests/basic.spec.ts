import { expect, test } from "@playwright/test";

import { button, expectDone, field, heading, select, submit } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/basic");
});

test("submits the values of all the forms", async ({ page }) => {
  const output = {
    name: "Ada",
    surname: "Lovelace",
    age: 36,
    softwareDeveloper: "yes",
  };

  await field(page, "Name").fill("Ada");
  await field(page, "Surname").fill("Lovelace");
  await field(page, "Age").fill("36");
  await button(page, "Next").click();

  await select(page, "Software Developer", "Yes");
  await submit(page, output);
  await expect(button(page, "Back")).toBeDisabled();
  await expectDone(page, output);
});

test("stays at the form while it is not valid", async ({ page }) => {
  await field(page, "Age").fill("17");
  await button(page, "Next").click();

  await expect(page.getByText("Required", { exact: true })).toHaveCount(2);
  await expect(page.getByText("Min. 18")).toBeVisible();
  await expect(heading(page, "Tell us about yourself")).toBeVisible();
});

test("keeps the fields when going back and forward", async ({ page }) => {
  await field(page, "Name").fill("Ada");
  await field(page, "Surname").fill("Lovelace");
  await button(page, "Next").click();
  await select(page, "Software Developer", "No");

  await button(page, "Back").click();
  await expect(field(page, "Name")).toHaveValue("Ada");
  await expect(field(page, "Surname")).toHaveValue("Lovelace");
  await expect(field(page, "Age")).toHaveValue("20");

  await button(page, "Next").click();
  await expect(field(page, "Software Developer")).toHaveText("No");
});

test("goes back after submitting and submits again", async ({ page }) => {
  const output = {
    name: "Ada",
    surname: "Lovelace",
    age: 20,
    softwareDeveloper: "yes",
  };

  await field(page, "Name").fill("Ada");
  await field(page, "Surname").fill("Lovelace");
  await button(page, "Next").click();
  await select(page, "Software Developer", "Yes");
  await submit(page, output);
  await expectDone(page, output);

  await button(page, "Back").click();
  await expect(field(page, "Software Developer")).toHaveText("Yes");
  await select(page, "Software Developer", "No");
  await submit(page, { ...output, softwareDeveloper: "no" });
  await expectDone(page, { ...output, softwareDeveloper: "no" });
});
