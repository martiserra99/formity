import { expect, test } from "@playwright/test";

import { button, expectDone, field, heading, select, submit } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/choose");
});

test("follows the branch of a personal account", async ({ page }) => {
  const output = { account: "personal", username: "ada" };

  await select(page, "Account", "Personal");
  await button(page, "Next").click();
  await expect(heading(page, "Pick a username")).toBeVisible();
  await field(page, "Username").fill("ada");
  await submit(page, output);
  await expectDone(page, output);
});

test("follows the branch of a team account", async ({ page }) => {
  const output = { account: "team", team: "Engines", members: 5 };

  await select(page, "Account", "Team");
  await button(page, "Next").click();
  await expect(heading(page, "Tell us about your team")).toBeVisible();
  await field(page, "Team").fill("Engines");
  await field(page, "Members").fill("5");
  await submit(page, output);
  await expectDone(page, output);
});

test("follows the default when no branch matches", async ({ page }) => {
  const output = {
    account: "company",
    company: "Analytical",
    industry: "education",
  };

  await select(page, "Account", "Company");
  await button(page, "Next").click();
  await expect(heading(page, "Tell us about your company")).toBeVisible();
  await field(page, "Company").fill("Analytical");
  await select(page, "Industry", "Education");
  await submit(page, output);
  await expectDone(page, output);
});
