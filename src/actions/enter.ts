import { Locator } from '@playwright/test';

export async function enterText(locator: Locator, text: string): Promise<void> {
  await locator.fill(text);
}