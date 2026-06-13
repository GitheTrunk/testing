import { test, expect } from '@playwright/test';
import { login } from '../helpers/login';

test('locked user cannot login', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: /login/i }).click();

  const error = page.locator('[data-test="error"]');

  await expect(error).toBeVisible();
  await expect(error).toContainText('Sorry, this user has been locked out');
});

test('products sort low to high', async ({ page }) => {
  await login(page);

  await page
    .locator('.product_sort_container')
    .selectOption('lohi');

  const prices = await page
    .locator('.inventory_item_price')
    .allTextContents();

  const numericPrices = prices.map(
    p => Number(p.replace('$', ''))
  );

  const sortedPrices = [...numericPrices]
    .sort((a, b) => a - b);

  expect(numericPrices).toEqual(sortedPrices);
});

test('user can logout', async ({ page }) => {   
  await login(page);

  await page.locator('#react-burger-menu-btn').click();

  await page.locator('#logout_sidebar_link').click();

  await expect(page).toHaveURL(
    'https://www.saucedemo.com/'
  );

  await expect(
    page.getByRole('button', { name: /login/i })
  ).toBeVisible();
});

test