// @ts-check
import { test, expect } from '@playwright/test';

// Cas de test 1 : Si la connexion réussie
test('Login with valid credentials', async ({ page }) => {
  // Naviguer vers la page de login
  await page.goto('http://localhost:3000/login');

  // Remplir les champs du formulaire
  await page.fill('input[name="login"]', 'Andre');
  await page.fill('input[name="password"]', 'secret');

  // Cliquer sur le bouton de connexion
  await page.click('button[type="submit"]');

  // Vérifier la redirection vers le dashboard
  await expect(page).toHaveURL('http://localhost:3000/dashboard');
});

// Cas de test 2 : Si la connexion échoue
test('Login with invalid credentials', async ({ page }) => {
  // Naviguer vers la page de login
  await page.goto('http://localhost:3000/login');

  // Remplir avec mauvais identifiants
  await page.fill('input[name="login"]', 'MauvaisUser');
  await page.fill('input[name="password"]', 'wrongpass');

  // Cliquer sur le bouton du connexion
  await page.click('button[type="submit"]');

  // Vérifier l’alerte avec "Échec de la connexion"
  page.on("dialog", async (dialog) => {
    expect(dialog.type()).toContain("alert");
    expect(dialog.message()).toContain("Échec de la connexion");
    await dialog.accept();
  });

  // Vérifier qu’on reste sur la page login
  await expect(page).toHaveURL('http://localhost:3000/login');
});

// Cas de test 3 : la persistance de la connexion
test('Session persistence after reload', async ({ page }) => {
  // Naviguer vers la page de login
  await page.goto('http://localhost:3000/login');

  // Connexion valide
  await page.fill('input[name="login"]', 'Andre');
  await page.fill('input[name="password"]', 'secret');
  await page.click('button[type="submit"]');

  // Vérifier dashboard
  await expect(page).toHaveURL('http://localhost:3000/dashboard');

  // Rafraîchir la page
  await page.reload();

  // Vérifier qu’on reste sur le dashboard
  await expect(page).toHaveURL('http://localhost:3000/dashboard');
});

// Cas de test 4 : laa déconnexion
test('Logout redirects to login', async ({ page }) => {
  // Naviguer vers la page de login
  await page.goto('http://localhost:3000/login');

  // La connexion est valide
  await page.fill('input[name="login"]', 'Andre');
  await page.fill('input[name="password"]', 'secret');
  await page.click('button[type="submit"]');

  // Vérifier dashboard
  await expect(page).toHaveURL('http://localhost:3000/dashboard');

  // Clique le bouton Déconnexion
  await page.getByRole('button', { name: 'Déconnexion' }).click();

  // Vérification redirection vers login
  await expect(page).toHaveURL('http://localhost:3000/login');
});