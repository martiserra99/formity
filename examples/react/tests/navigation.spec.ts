import { expect, test } from "@playwright/test";

import { heading } from "./helpers";

const examples = [
  { name: "Basic", path: "basic", heading: "Tell us about yourself" },
  {
    name: "Condition",
    path: "condition",
    heading: "Choose your account type",
  },
  { name: "Choose", path: "choose", heading: "What do you need help with?" },
  { name: "Loop", path: "loop", heading: "Which technologies do you use?" },
  { name: "Jump", path: "jump", heading: "Tell us about yourself" },
  { name: "Subflow", path: "subflow", heading: "What is your name?" },
  { name: "State", path: "state", heading: "What is your name?" },
  { name: "Live values", path: "live-values", heading: "Choose your plan" },
  { name: "Sidebar", path: "sidebar", heading: "Tell us about yourself" },
];

for (const path of ["/", "/unknown", "/examples", "/examples/unknown"]) {
  test(`redirects ${path} to the basic example`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveURL("/examples/basic");
    await expect(heading(page, "Tell us about yourself")).toBeVisible();
  });
}

test("opens every example from the header", async ({ page }) => {
  await page.goto("/examples/basic");
  const trigger = page.getByRole("combobox", { name: "Select an example" });

  await trigger.click();
  await expect(page.getByRole("option")).toHaveText(
    examples.map((example) => example.name),
  );
  await page.keyboard.press("Escape");

  // Basic is the current one, so it is opened last.
  for (const example of [...examples.slice(1), examples[0]!]) {
    await trigger.click();
    await page.getByRole("option", { name: example.name, exact: true }).click();
    await expect(page).toHaveURL(`/examples/${example.path}`);
    await expect(page).toHaveTitle(`${example.name} - Formity examples`);
    await expect(heading(page, example.heading)).toBeVisible();
  }
});
