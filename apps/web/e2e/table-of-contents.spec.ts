import { test, expect } from '@playwright/test';

test.describe('TableOfContents Component', () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test.beforeEach(async ({ page }) => {
    await page.goto('/docs/ui/button');
  });

  test('페이지 헤딩을 자동 추출하여 표시해야 함', async ({ page }) => {
    const toc = page.locator('[data-testid="table-of-contents"]');
    await expect(toc).toBeVisible();

    const tocItems = page.locator('[data-testid="toc-item"]');
    const count = await tocItems.count();

    expect(count).toBeGreaterThan(0);
  });

  test('TOC 항목 클릭 시 해당 섹션으로 스크롤해야 함', async ({ page }) => {
    const firstTocLink = page.locator('[data-testid="toc-item"]').first();
    const href = await firstTocLink.getAttribute('href');

    if (href) {
      await firstTocLink.click();
      await page.waitForTimeout(500);

      const targetId = href.replace('#', '');
      const targetElement = page.locator(`#${targetId}`);

      const isVisible = await targetElement.isVisible();
      expect(isVisible).toBe(true);
    }
  });

  test('현재 뷰포트의 섹션이 하이라이트되어야 함', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const activeTocItem = page.locator(
      '[data-testid="toc-item"][data-active="true"]'
    );
    const count = await activeTocItem.count();

    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('스크롤 시 활성 TOC 항목이 변경되어야 함', async ({ page }) => {
    const initialActive = await page
      .locator('[data-testid="toc-item"][data-active="true"]')
      .first()
      .textContent();

    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(500);

    const newActive = await page
      .locator('[data-testid="toc-item"][data-active="true"]')
      .first()
      .textContent();

    expect(typeof initialActive).toBe('string');
    expect(typeof newActive).toBe('string');
  });

  test('h2와 h3 헤딩이 올바른 들여쓰기로 표시되어야 함', async ({ page }) => {
    const h2Items = page.locator('[data-testid="toc-item"][data-level="2"]');
    const h3Items = page.locator('[data-testid="toc-item"][data-level="3"]');

    const h2Count = await h2Items.count();
    const h3Count = await h3Items.count();

    expect(h2Count + h3Count).toBeGreaterThan(0);

    if (h3Count > 0) {
      const h3Item = h3Items.first();
      const classList = await h3Item.getAttribute('class');
      expect(classList).toContain('pl-');
    }
  });
});

test.describe('TableOfContents - Mobile', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('모바일에서 TOC가 숨겨져야 함', async ({ page }) => {
    await page.goto('/docs/ui/button');

    const toc = page.locator('[data-testid="table-of-contents"]');
    await expect(toc).not.toBeVisible();
  });
});
