import { test, expect } from './fixtures';
import type { Page } from '@playwright/test';

const CAMPUS = 'benfica';

async function waitForViewerAndRooms(page: Page): Promise<string[]> {
  await page.goto(`/#/campus/${CAMPUS}/viewer`);
  await expect(page.locator('.viewer-loading[role="status"]')).toBeHidden({ timeout: 25_000 });
  const rooms = await page.waitForFunction(() => {
    const harness = (window as unknown as { __ufcimViewer?: { listRooms: () => { modelId: string }[] } }).__ufcimViewer;
    const list = harness?.listRooms() ?? [];
    return list.length >= 2 ? list.map((r) => r.modelId) : null;
  }, { timeout: 15_000 });
  return rooms.jsonValue() as Promise<string[]>;
}

async function openRoomViaHarness(page: Page, modelId: string) {
  await page.evaluate(async (id) => {
    const harness = (window as unknown as { __ufcimViewer: { openRoom: (m: string) => Promise<void> } }).__ufcimViewer;
    await harness.openRoom(id);
  }, modelId);
}

async function currentHashSpace(page: Page): Promise<string | null> {
  return page.evaluate(() => {
    const queryIndex = window.location.hash.indexOf('?');
    if (queryIndex < 0) return null;
    return new URLSearchParams(window.location.hash.slice(queryIndex + 1)).get('space');
  });
}

function availableDaySlots() {
  const pad = (n: number) => String(n).padStart(2, '0');
  const time = (minutes: number) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
  return Array.from({ length: 30 }, (_, i) => ({
    startTime: time(7 * 60 + i * 30),
    endTime: time(7 * 60 + (i + 1) * 30),
    status: 'available',
  }));
}

test.describe('Global back navigation', () => {
  test.setTimeout(60_000);

  test('Viewer: RoomPopup closes back to maquete on browser Back and restores after SpaceReportView', async ({ professorPage: page }) => {
    const [modelId] = await waitForViewerAndRooms(page);

    await openRoomViaHarness(page, modelId);
    const popup = page.locator('.room-popup');
    await expect(popup).toBeVisible();
    await expect.poll(() => currentHashSpace(page)).toBe(modelId);

    await page.goBack();
    await expect(popup).toBeHidden();
    await expect.poll(() => currentHashSpace(page)).toBeNull();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));

    await openRoomViaHarness(page, modelId);
    await expect(popup).toBeVisible();

    await popup.getByRole('button', { name: /relatório/i }).click();
    await expect(page).toHaveURL(/#\/espacos\/.*\/relatorio/);

    await page.goBack();
    await expect.poll(() => currentHashSpace(page)).toBe(modelId);
    await expect(page.locator('.room-popup')).toBeVisible({ timeout: 25_000 });

    await page.goBack();
    await expect(page.locator('.room-popup')).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));
  });

  test('Viewer: X and Esc close RoomPopup completely after visiting two spaces', async ({ professorPage: page }) => {
    const [firstRoom, secondRoom] = await waitForViewerAndRooms(page);
    const popup = page.locator('.room-popup');

    await openRoomViaHarness(page, firstRoom);
    await expect(popup).toBeVisible();
    await expect.poll(() => currentHashSpace(page)).toBe(firstRoom);

    await openRoomViaHarness(page, secondRoom);
    await expect.poll(() => currentHashSpace(page)).toBe(secondRoom);

    await popup.getByRole('button', { name: 'Fechar popup' }).click();
    await expect(popup).toBeHidden();
    await expect.poll(() => currentHashSpace(page)).toBeNull();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));

    await openRoomViaHarness(page, firstRoom);
    await expect(popup).toBeVisible();
    await expect.poll(() => currentHashSpace(page)).toBe(firstRoom);

    await openRoomViaHarness(page, secondRoom);
    await expect.poll(() => currentHashSpace(page)).toBe(secondRoom);

    await page.keyboard.press('Escape');
    await expect(popup).toBeHidden();
    await expect.poll(() => currentHashSpace(page)).toBeNull();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));
  });

  test('Viewer mobile: fullscreen + RoomPopup unwinds popup then fullscreen on Back', async ({ professorPage: page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/#/minhas-reservas');
    await expect(page.getByRole('heading', { name: 'Minhas Reservas' })).toBeVisible();

    const [modelId] = await waitForViewerAndRooms(page);
    const fullscreenBtn = page.getByRole('button', { name: 'Tela cheia' });
    await fullscreenBtn.dispatchEvent('click');
    await expect(fullscreenBtn).toHaveAttribute('aria-pressed', 'true');

    await openRoomViaHarness(page, modelId);
    const popup = page.locator('.room-popup');
    await expect(popup).toBeVisible();

    await page.goBack();
    await expect(popup).toBeHidden();
    await expect(fullscreenBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));

    await page.goBack();
    await expect(fullscreenBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));

    await fullscreenBtn.dispatchEvent('click');
    await expect(fullscreenBtn).toHaveAttribute('aria-pressed', 'true');
    await openRoomViaHarness(page, modelId);
    await expect(popup).toBeVisible();

    await popup.getByRole('button', { name: 'Fechar popup' }).click();
    await expect(popup).toBeHidden();
    await expect(fullscreenBtn).toHaveAttribute('aria-pressed', 'true');

    await page.goBack();
    await expect(fullscreenBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));
  });

  test('SpaceReportView in-page Voltar returns to RoomPopup without creating a history loop', async ({ professorPage: page }) => {
    const [modelId] = await waitForViewerAndRooms(page);

    await openRoomViaHarness(page, modelId);
    const popup = page.locator('.room-popup');
    await expect(popup).toBeVisible();

    await popup.getByRole('button', { name: /relatório/i }).click();
    await expect(page).toHaveURL(/#\/espacos\/.*\/relatorio/);

    await page.getByRole('button', { name: /voltar/i }).click();
    await expect.poll(() => currentHashSpace(page)).toBe(modelId);
    await expect(page.locator('.room-popup')).toBeVisible({ timeout: 25_000 });

    await page.goBack();
    await expect(page.locator('.room-popup')).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));
  });

  test('Viewer: ReservationTray steps back and returns to maquete with discard guard on browser Back', async ({ professorPage: page }) => {
    await page.clock.setFixedTime(new Date('2026-09-02T10:30:00'));
    await page.route('**/api/v1/spaces/*/availability?**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(availableDaySlots()),
      }),
    );

    const [modelId] = await waitForViewerAndRooms(page);
    await openRoomViaHarness(page, modelId);
    const popup = page.locator('.room-popup');
    await expect(popup).toBeVisible();

    await popup.getByRole('button', { name: /reservar das/i }).click();
    const tray = page.getByRole('dialog', { name: /fazer reserva/i });
    await expect(tray).toBeVisible();
    await expect(tray.locator('#tray-reservation-start')).toHaveValue('10:30', { timeout: 10_000 });

    await tray.getByRole('button', { name: /^Continuar$/i }).click();
    await expect(tray.locator('#tray-reservation-purpose')).toBeVisible();
    await tray.locator('#tray-description-input').fill('Aula prática');

    await page.goBack();
    await expect(tray.locator('#tray-reservation-start')).toBeVisible();

    await page.goBack();
    const confirm = page.getByRole('dialog', { name: 'Descartar o que foi preenchido?' });
    await expect(confirm).toBeVisible();

    await page.goBack();
    await expect(confirm).toBeHidden();
    await expect(tray).toBeVisible();

    await page.goBack();
    await expect(confirm).toBeVisible();
    await confirm.getByRole('button', { name: 'Descartar' }).click();
    await expect(tray).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));
  });

  test('SpaceBrowser filters sheet, NavDrawer reload flow, and Back work cleanly', async ({ studentPage: page }) => {
    await page.setViewportSize({ width: 768, height: 900 });
    await page.goto(`/#/campus/${CAMPUS}/espacos`);
    await expect(page.getByRole('heading', { name: 'Buscar Espaços' })).toBeVisible();

    await page.getByTestId('open-space-filters').click();
    const filtersDialog = page.getByRole('dialog', { name: 'Filtros' });
    await expect(filtersDialog).toBeVisible();

    await page.goBack();
    await expect(filtersDialog).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/espacos`));

    await page.getByRole('button', { name: 'Abrir menu' }).click();
    const drawer = page.getByRole('dialog', { name: 'UFCIM' });
    await expect(drawer).toBeVisible();
    await drawer.getByRole('link', { name: 'Notificações' }).click();
    await expect(page).toHaveURL(/#\/notificacoes/);

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Notificações' })).toBeVisible();
    await page.getByRole('button', { name: 'Abrir menu' }).click();
    await expect(drawer).toBeVisible();
    await page.goBack();
    await expect(drawer).toBeHidden();
    await expect(page).toHaveURL(/#\/notificacoes/);

    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/espacos`));
    await expect(drawer).toBeHidden();
  });

  test('Viewer: SearchSheet, EquipmentReportDialog steps, and BlockingTray all unwind cleanly on Back', async ({ staffPage: page }) => {
    const [modelId] = await waitForViewerAndRooms(page);

    await page.getByRole('button', { name: 'Pesquisar', exact: true }).click();
    const searchInput = page.getByRole('searchbox', { name: 'Pesquisar espaço' });
    await expect(searchInput).toBeVisible();

    await page.goBack();
    await expect(searchInput).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));

    await page.getByRole('button', { name: 'Pesquisar', exact: true }).click();
    await searchInput.fill(modelId.slice(0, 6));
    await page.locator('.result-item').first().click();
    const popup = page.locator('.room-popup');
    await expect(popup).toBeVisible();

    const detailsBtn = popup.getByRole('button', { name: 'Mais detalhes' });
    if (await detailsBtn.isVisible()) await detailsBtn.click();
    await popup.getByRole('button', { name: 'Reportar problema', exact: true }).click();
    const reportDialog = page.locator('[role="dialog"]').filter({ hasText: /O que está com problema/i });
    await expect(reportDialog).toBeVisible();

    await reportDialog.getByRole('button', { name: /A sala \(outro problema\)/ }).click();
    await expect(page.locator('.category-grid')).toBeVisible();
    await page.locator('.category-grid button:not([disabled])').first().click();
    await expect(page.locator('#report-desc')).toBeVisible();

    await page.goBack();
    await expect(page.locator('.category-grid')).toBeVisible();

    await page.goBack();
    await expect(page.getByText('O que está com problema?')).toBeVisible();

    await page.goBack();
    await expect(page.getByText('O que está com problema?')).toBeHidden();
    await expect(popup).toBeVisible();

    await popup.getByRole('button', { name: /bloquear espaço/i }).click();
    const blockingTray = page.getByRole('dialog', { name: /bloquear espaço/i });
    await expect(blockingTray).toBeVisible();

    await page.goBack();
    await expect(blockingTray).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`#/campus/${CAMPUS}/viewer$`));
  });
});
