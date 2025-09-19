import { expect, Locator } from '@playwright/test';

export async function assertVisible(locator: Locator): Promise<void> {
  await expect(locator).toBeVisible();
}