import { Locator } from '@playwright/test';

export async function submitForm(locator: Locator): Promise<void> {
  await locator.press('Enter');
}