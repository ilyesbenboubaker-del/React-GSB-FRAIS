// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://localhost:3000/');

  // Vérifie que le titre contient "GSB Frais"
  await expect(page).toHaveTitle(/GSB Frais/);
});

test('connexion link', async ({ page }) => {
  await page.goto('http://localhost:3000/');

  // Clique sur le lien "Connexion"
  await page.getByRole('link', { name: 'Connexion' }).click();

  // Vérifie que la page contient un header "Connexion"
  await expect(page.getByRole('heading', { name: 'Connexion' })).toBeVisible();
});