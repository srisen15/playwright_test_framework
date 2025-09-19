import { expect, APIResponse } from '@playwright/test';

export async function assertStatus(response: APIResponse, status: number): Promise<void> {
  expect(response.status()).toBe(status);
}