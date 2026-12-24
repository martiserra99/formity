import { expect, test } from "@playwright/test";

import { button, expectDone, field, row, select, submit } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/live-values");
});

test("updates the summary as the user types", async ({ page }) => {
  await expect(row(page, "Plan")).toHaveText("—");
  await expect(row(page, "Total")).toHaveText("$0/month");

  await select(page, "Plan", "Pro ($25/month)");
  await field(page, "Seats").fill("3");
  await expect(row(page, "Plan")).toHaveText("Pro");
  await expect(row(page, "Seats")).toHaveText("3");
  await expect(row(page, "Total")).toHaveText("$75/month");

  await button(page, "Next").click();
  await field(page, "Company").fill("Analytical");
  await expect(row(page, "Company")).toHaveText("Analytical");
  await expect(row(page, "Total")).toHaveText("$75/month");
});

test("submits with the billing chosen outside the form", async ({ page }) => {
  const output = {
    plan: "starter",
    seats: 2,
    company: "Analytical",
    email: "ada@example.com",
    billing: "yearly",
    total: 200,
  };

  await select(page, "Plan", "Starter ($10/month)");
  await field(page, "Seats").fill("2");
  await button(page, "Next").click();
  await field(page, "Company").fill(output.company);
  await field(page, "Email").fill(output.email);

  const yearly = page.getByRole("radio", { name: "yearly" });
  await yearly.click();
  await expect(row(page, "Total")).toHaveText("$200/year");
  await expect(field(page, "Company")).toHaveValue(output.company);

  await submit(page, output);
  await expect(yearly).toBeDisabled();
  await expectDone(page, output);
});

test("requires a positive whole seat count before showing a total", async ({
  page,
}) => {
  await select(page, "Plan", "Pro ($25/month)");
  const seats = field(page, "Seats");
  await seats.clear();
  await expect(seats).toHaveValue("");
  await expect(row(page, "Seats")).toHaveText("—");
  await expect(row(page, "Total")).toHaveText("—");
  await button(page, "Next").click();
  await expect(seats).toHaveAccessibleDescription("Enter the number of seats");
  await seats.fill("1.5");
  await expect(seats).toHaveAccessibleDescription(
    "Enter a whole number of seats",
  );
  await expect(row(page, "Total")).toHaveText("—");
  await seats.fill("0");
  await expect(seats).toHaveAccessibleDescription("Choose at least one seat");
  await seats.fill("2");
  await expect(row(page, "Total")).toHaveText("$50/month");
});
