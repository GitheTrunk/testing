import { Page } from '@playwright/test';

export async function login(page: Page) {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username')
    .fill('standard_user');

  await page.getByPlaceholder('Password')
    .fill('secret_sauce');

  await page.getByRole('button', {
    name: /login/i,
  }).click();
}