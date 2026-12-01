import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('collapse：展开与手风琴交互', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const headers = page.locator('.u-collapse-item__header');
  await headers.nth(1).click();
  await expect(headers.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await captureStep(page, testInfo, '02-expanded');

  expect(errors).toEqual([]);
});
