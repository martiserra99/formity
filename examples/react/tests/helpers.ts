import type { Locator, Page } from "@playwright/test";

import { expect } from "@playwright/test";

export function heading(page: Page, name: string): Locator {
  return page.getByRole("heading", { name, exact: true });
}

export function button(page: Page, name: string): Locator {
  return page.getByRole("button", { name, exact: true });
}

export function field(page: Page, label: string): Locator {
  return page.getByLabel(label, { exact: true });
}

/** The value of a row in a review or in a summary. */
export function row(page: Page, label: string): Locator {
  return page
    .locator("dl > div")
    .filter({ has: page.getByText(label, { exact: true }) })
    .locator("dd");
}

export async function select(
  page: Page,
  label: string,
  option: string,
): Promise<void> {
  await field(page, label).click();
  await page.getByRole("option", { name: option, exact: true }).click();
}

/** Clicks the submit button and checks the output that is given to `onSubmit`. */
export async function submit(page: Page, output: unknown): Promise<void> {
  // The examples log the output in `onSubmit`.
  const logged = page.waitForEvent("console", {
    predicate: (message) => message.type() === "log",
  });
  await button(page, "Submit").click();
  await expect(button(page, "Submitting...")).toBeDisabled();
  const message = await logged;
  expect(await message.args()[0]!.jsonValue()).toEqual(output);
}

/** Checks the output shown in the last step. */
export async function expectDone(page: Page, output: unknown): Promise<void> {
  await expect(heading(page, "Submitted answers")).toBeFocused();
  const code = page.locator("pre");
  await expect(code).toBeVisible();
  const text = await code.innerText();
  expect(JSON.parse(text)).toEqual(output);
}
