import { expect, test } from "@playwright/test";

import { button, expectDone, field, heading, submit } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/subflow");
  await field(page, "Name").fill("Ada");
  await button(page, "Next").click();
});

test("submits the values of the flow and the subflow", async ({ page }) => {
  const output = {
    name: "Ada",
    country: "England",
    city: "London",
    street: "St James's Square",
    postalCode: "SW1Y",
  };

  await expect(heading(page, "Where do you live, Ada?")).toBeVisible();
  await field(page, "Country").fill(output.country);
  await field(page, "City").fill(output.city);
  await button(page, "Next").click();

  await expect(heading(page, "What is your address in London?")).toBeVisible();
  await field(page, "Street").fill(output.street);
  await field(page, "Postal code").fill(output.postalCode);
  await submit(page, output);
  await expectDone(page, output);
});

test("goes back out of the subflow and into it again", async ({ page }) => {
  await field(page, "Country").fill("England");
  await button(page, "Back").click();

  await expect(heading(page, "What is your name?")).toBeVisible();
  await field(page, "Name").fill("Grace");
  await button(page, "Next").click();

  await expect(heading(page, "Where do you live, Grace?")).toBeVisible();
  await expect(field(page, "Country")).toHaveValue("England");
});
