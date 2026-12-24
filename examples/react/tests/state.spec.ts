import { expect, test } from "@playwright/test";

import { key } from "../src/examples/state/storage";
import { button, expectDone, field, heading, submit } from "./helpers";

// Every test starts at the second form.
test.beforeEach(async ({ page }) => {
  await page.goto("/examples/state");
  await expect(button(page, "Load progress")).toBeDisabled();
  await expect(button(page, "Clear")).toBeDisabled();
  await field(page, "Name").fill("Ada");
  await field(page, "Surname").fill("Lovelace");
  await button(page, "Next").click();
});

test("resumes the saved progress after a reload", async ({ page }) => {
  const output = {
    name: "Ada",
    surname: "Lovelace",
    city: "London",
    about: "Maths",
  };

  await field(page, "City").fill(output.city);
  await button(page, "Save progress").click();
  await page.reload();

  await expect(heading(page, "Tell us about yourself")).toBeVisible();
  await expect(field(page, "City")).toHaveValue(output.city);
  await field(page, "About you").fill(output.about);
  await submit(page, output);
  await expectDone(page, output);
});

test("loads the saved progress from another form", async ({ page }) => {
  await field(page, "City").fill("London");
  await button(page, "Save progress").click();
  await field(page, "City").fill("Paris");
  await button(page, "Back").click();
  await expect(heading(page, "What is your name?")).toBeVisible();

  await button(page, "Load progress").click();
  await expect(heading(page, "Tell us about yourself")).toBeVisible();
  await expect(field(page, "City")).toHaveValue("London");
});

test("starts again after clearing the progress", async ({ page }) => {
  await button(page, "Save progress").click();
  await button(page, "Clear").click();
  await expect(button(page, "Load progress")).toBeDisabled();
  await page.reload();

  await expect(heading(page, "What is your name?")).toBeVisible();
  await expect(field(page, "Name")).toHaveValue("");
});

test("ignores malformed and incompatible saved progress", async ({ page }) => {
  await button(page, "Save progress").click();
  const saved = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    key,
  );
  saved.stack[1].path[0].index = 99;
  for (const invalid of ["{", JSON.stringify(saved)]) {
    await page.evaluate(
      ({ key, invalid }) => localStorage.setItem(key, invalid),
      { key, invalid },
    );
    await page.reload();
    await expect(field(page, "Name")).toHaveValue("");
    await expect(button(page, "Load progress")).toBeDisabled();
  }
});

test("restores a partially completed first step", async ({ page }) => {
  await button(page, "Back").click();
  await field(page, "Surname").clear();
  await button(page, "Save progress").click();
  await page.reload();
  await expect(field(page, "Name")).toHaveValue("Ada");
  await expect(field(page, "Surname")).toHaveValue("");
});

test("keeps a draft in memory when browser storage is blocked", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  await page.reload();
  await field(page, "Name").fill("Ada");
  await button(page, "Save progress").click();
  await expect(page.getByRole("status")).toContainText("only until");
  await field(page, "Name").clear();
  await button(page, "Load progress").click();
  await expect(field(page, "Name")).toHaveValue("Ada");
  await button(page, "Clear").click();
  await expect(button(page, "Load progress")).toBeDisabled();
  await expect(page.getByRole("status")).toContainText("Could not clear");
});
