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

test('collapse：多面板切换、键盘导航与动态项卸载', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const keyboard = page.locator('#collapse-keyboard');
  const headers = keyboard.locator('.u-collapse-item__header');
  await expect(headers).toHaveCount(3);
  await headers.nth(0).click();
  await expect(headers.nth(0)).toHaveAttribute('aria-expanded', 'true');
  await headers.nth(1).click();
  await expect(headers.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await headers.nth(0).click();
  await expect(headers.nth(0)).toHaveAttribute('aria-expanded', 'false');
  await expect(headers.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await captureStep(page, testInfo, '05-multi-toggle', { selector: '#collapse-keyboard' });

  await headers.nth(0).focus();
  await page.keyboard.press('a');
  await expect(headers.nth(0)).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(headers.nth(1)).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(headers.nth(0)).toBeFocused();
  await page.keyboard.press('End');
  await expect(headers.nth(2)).toBeFocused();
  await page.keyboard.press('Home');
  await expect(headers.nth(0)).toBeFocused();
  await keyboard.dispatchEvent('keydown', { key: 'ArrowDown' });
  await expect(headers.nth(0)).toBeFocused();
  await captureStep(page, testInfo, '06-keyboard-nav', { selector: '#collapse-keyboard' });

  const dynamic = page.locator('#collapse-dynamic');
  await expect(dynamic.locator('.u-collapse-item')).toHaveCount(3);
  await page.locator('#collapse-toggle-items').click();
  await expect(dynamic.locator('.u-collapse-item')).toHaveCount(1);
  await page.locator('#collapse-toggle-items').click();
  await expect(dynamic.locator('.u-collapse-item')).toHaveCount(3);
  await captureStep(page, testInfo, '07-dynamic-items', { selector: '#collapse-dynamic' });

  expect(errors).toEqual([]);
});
