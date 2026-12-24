import { expect, test } from "@playwright/test";

import { button, expectDone, field, heading, select, submit } from "./helpers";

test.beforeEach(async ({ page }) => {
  await page.goto("/examples/choose");
});

test("submits a billing request with an invoice number", async ({ page }) => {
  const output = {
    topic: "billing",
    invoice: "INV-123",
    description: "Duplicate charge",
  };
  await button(page, "Next").click();
  await expect(heading(page, "Tell us about your bill")).toBeFocused();
  await field(page, "Invoice number").fill("  INV-123 ");
  await field(page, "Description").fill(output.description);
  await submit(page, output);
  await expectDone(page, output);
});

test("submits a technical request with device details", async ({ page }) => {
  const output = {
    topic: "technical",
    device: "Pixel 9",
    description: "App closes on launch",
  };
  await select(page, "Support topic", "Technical support");
  await button(page, "Next").click();
  await field(page, "Device model").fill(output.device);
  await field(page, "Description").fill(output.description);
  await submit(page, output);
  await expectDone(page, output);
});

test("switches to the default branch without carrying over billing fields", async ({
  page,
}) => {
  const output = { topic: "other", description: "Change my username" };
  await button(page, "Next").click();
  await field(page, "Invoice number").fill("INV-123");
  await field(page, "Description").fill("Refund request");
  await button(page, "Back").click();
  await select(page, "Support topic", "Other");
  await button(page, "Next").click();
  await expect(field(page, "Description")).toHaveValue("");
  await field(page, "Description").fill("   ");
  await button(page, "Submit").click();
  await expect(field(page, "Description")).toHaveAccessibleDescription(
    "Describe what you need help with",
  );
  await field(page, "Description").fill(output.description);
  await submit(page, output);
  await expectDone(page, output);
});
