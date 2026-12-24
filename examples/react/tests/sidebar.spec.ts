import type { Locator, Page } from "@playwright/test";

import { expect, test } from "@playwright/test";

import { button, expectDone, field, heading, select, submit } from "./helpers";

function item(page: Page, name: string): Locator {
  return page
    .getByRole("navigation", { name: "Steps" })
    .getByRole("button", { name });
}

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/sidebar");
});

test("unlocks each step when the previous ones are valid", async ({ page }) => {
  await expect(item(page, "Yourself")).toHaveAttribute("aria-current", "step");
  await expect(item(page, "Work")).toBeDisabled();
  await expect(item(page, "Preferences")).toBeDisabled();

  await field(page, "Name").fill("Ada");
  await expect(item(page, "Work")).toBeDisabled();
  await field(page, "Email").fill("ada@example.com");
  await expect(item(page, "Work")).toBeEnabled();
  await expect(item(page, "Preferences")).toBeDisabled();

  await field(page, "Email").fill("ada");
  await expect(item(page, "Work")).toBeDisabled();
});

test("submits the answers changed from the sidebar", async ({ page }) => {
  const output = {
    name: "Grace",
    email: "ada@example.com",
    company: "Analytical",
    role: "Programmer",
    language: "catalan",
    theme: "dark",
  };

  await field(page, "Name").fill("Ada");
  await field(page, "Email").fill(output.email);
  await item(page, "Work").click();
  await expect(heading(page, "Tell us about your work")).toBeVisible();
  await field(page, "Company").fill(output.company);
  await field(page, "Role").fill(output.role);
  await item(page, "Preferences").click();
  await select(page, "Language", "Catalan");

  await item(page, "Yourself").click();
  await expect(field(page, "Name")).toHaveValue("Ada");
  await field(page, "Name").fill(`  ${output.name}  `);
  await item(page, "Preferences").click();
  await expect(field(page, "Language")).toHaveText("Catalan");
  await select(page, "Theme", "Dark");

  await submit(page, output);
  await expect(item(page, "Work")).toBeDisabled();
  await expectDone(page, output);
});

test("keeps the answers when going back with the button", async ({ page }) => {
  await field(page, "Name").fill("Ada");
  await field(page, "Email").fill("ada@example.com");
  await button(page, "Next").click();
  await field(page, "Company").fill("Analytical");

  await button(page, "Back").click();
  await expect(field(page, "Name")).toHaveValue("Ada");
  await button(page, "Next").click();
  await expect(field(page, "Company")).toHaveValue("Analytical");
});
