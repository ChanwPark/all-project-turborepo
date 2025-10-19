import { test, expect } from '@playwright/test';

test.describe('Docs Layout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/docs');
  });

  test('왼쪽 사이드바에 문서 카테고리가 표시되어야 함', async ({ page }) => {
    const sidebar = page.locator('[data-testid="docs-sidebar"]');
    await expect(sidebar).toBeVisible();

    const categories = [
      '개요',
      'UI 컴포넌트',
      'Hooks',
      'API Client',
      'Modal System',
    ];

    for (const category of categories) {
      const categoryElement = sidebar.locator(`text=${category}`);
      await expect(categoryElement).toBeVisible();
    }
  });

  test('카테고리 아코디언이 열고 닫혀야 함', async ({ page }) => {
    const uiComponentsCategory = page.locator(
      '[data-testid="category-ui-components"]'
    );
    await expect(uiComponentsCategory).toBeVisible();

    await uiComponentsCategory.click();

    const buttonLink = page.locator(
      '[data-testid="docs-sidebar"] >> text=Button'
    );
    await expect(buttonLink).toBeVisible();
  });

  test('문서 항목 클릭 시 해당 페이지로 이동해야 함', async ({ page }) => {
    const uiComponentsCategory = page.locator(
      '[data-testid="category-ui-components"]'
    );
    await uiComponentsCategory.click();

    const buttonLink = page.locator(
      '[data-testid="docs-sidebar"] a[href="/docs/ui/button"]'
    );
    await buttonLink.click();

    await expect(page).toHaveURL('/docs/ui/button');
  });

  test('메인 컨텐츠 영역이 표시되어야 함', async ({ page }) => {
    const mainContent = page.locator('[data-testid="docs-content"]');
    await expect(mainContent).toBeVisible();
  });

  test('오른쪽 TOC가 데스크톱에서 표시되어야 함', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });

    await page.goto('/docs/ui/button');

    const toc = page.locator('[data-testid="table-of-contents"]');
    await expect(toc).toBeVisible();

    const tocTitle = toc.locator('text=이 페이지에서');
    await expect(tocTitle).toBeVisible();
  });
});

test.describe('Docs Layout - Mobile', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('모바일에서 사이드바가 Sheet로 토글되어야 함', async ({ page }) => {
    await page.goto('/docs');

    const desktopSidebar = page.locator('[data-testid="docs-sidebar-desktop"]');
    await expect(desktopSidebar).not.toBeVisible();

    const menuButton = page.locator('[data-testid="docs-sidebar-toggle"]');
    await expect(menuButton).toBeVisible();

    await menuButton.click();

    const mobileSidebar = page.locator('[data-testid="docs-sidebar-mobile"]');
    await expect(mobileSidebar).toBeVisible();
  });

  test('모바일 사이드바에서 메뉴 항목 클릭 시 Sheet가 닫혀야 함', async ({
    page,
  }) => {
    await page.goto('/docs');

    const menuButton = page.locator('[data-testid="docs-sidebar-toggle"]');
    await menuButton.click();

    const uiComponentsCategory = page.locator(
      '[data-testid="mobile-category-ui-components"]'
    );
    await uiComponentsCategory.click();

    const buttonLink = page.locator(
      '[data-testid="docs-sidebar-mobile"] a[href="/docs/ui/button"]'
    );
    await buttonLink.click();

    const mobileSidebar = page.locator('[data-testid="docs-sidebar-mobile"]');
    await expect(mobileSidebar).not.toBeVisible();

    await expect(page).toHaveURL('/docs/ui/button');
  });
});

test.describe('Docs Layout - 3-column Layout', () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test('데스크톱에서 3단 레이아웃이 표시되어야 함', async ({ page }) => {
    await page.goto('/docs/ui/button');

    const leftSidebar = page.locator('[data-testid="docs-sidebar-desktop"]');
    const mainContent = page.locator('[data-testid="docs-content"]');
    const rightToc = page.locator('[data-testid="table-of-contents"]');

    await expect(leftSidebar).toBeVisible();
    await expect(mainContent).toBeVisible();
    await expect(rightToc).toBeVisible();
  });
});
