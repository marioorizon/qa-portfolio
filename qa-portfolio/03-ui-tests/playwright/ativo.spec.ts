import { test, expect } from '@playwright/test';

test.describe('Gestão de Ativos - cross-browser', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.getByTestId('email').fill('qa@teste.com');
    await page.getByTestId('senha').fill('SenhaValida123');
    await page.getByTestId('btn-login').click();
    await expect(page).toHaveURL(/dashboard/);
  });

  test('cadastra ativo não físico (licença de software)', async ({ page }) => {
    await page.goto('/ativos/novo');
    await page.getByTestId('tipo-ativo').selectOption('Licenca');
    await page.getByTestId('nome-software').fill('Microsoft 365');
    await page.getByTestId('quantidade-licencas').fill('10');
    await page.getByTestId('data-validade').fill('2027-01-01');
    await page.getByTestId('btn-salvar').click();

    await expect(page.getByTestId('toast-sucesso')).toContainText('Ativo cadastrado');
  });

  test('não permite salvar licença com data de validade retroativa', async ({ page }) => {
    await page.goto('/ativos/novo');
    await page.getByTestId('tipo-ativo').selectOption('Licenca');
    await page.getByTestId('nome-software').fill('Adobe Creative Cloud');
    await page.getByTestId('quantidade-licencas').fill('5');
    await page.getByTestId('data-validade').fill('2020-01-01');
    await page.getByTestId('btn-salvar').click();

    // Comportamento esperado após correção do BUG005
    await expect(page.getByTestId('erro-data-validade')).toBeVisible();
  });

  test('consulta ativo via leitura simulada de QR Code', async ({ page }) => {
    await page.goto('/ativos/consulta-qr?codigo=QR-000123');
    await expect(page.getByTestId('detalhes-ativo')).toBeVisible();
    await expect(page.getByTestId('historico-movimentacoes')).toBeVisible();
  });
});
