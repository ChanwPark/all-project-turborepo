import { test, expect } from '@playwright/test';

test.describe('GlobalNav Component', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('로고와 사이트명이 표시되어야 함', async ({ page }) => {
    const logo = page.locator('[data-testid="site-logo"]');
    await expect(logo).toBeVisible();

    const siteName = page.locator('text=개발 포트폴리오');
    await expect(siteName).toBeVisible();
  });

  test('네비게이션 메뉴 항목들이 올바르게 표시되어야 함', async ({ page }) => {
    const menuItems = ['홈', '프로젝트', '문서', '소개', '연락'];

    for (const item of menuItems) {
      const menuItem = page.locator(`nav >> text=${item}`);
      await expect(menuItem).toBeVisible();
    }
  });

  test('현재 페이지가 하이라이트되어야 함', async ({ page }) => {
    await page.goto('/projects');

    const activeLink = page.locator('nav a[href="/projects"]');
    await expect(activeLink).toHaveAttribute('data-active', 'true');
  });

  test('다크모드 토글이 동작해야 함', async ({ page }) => {
    const themeToggle = page.locator('[data-testid="theme-toggle"]');
    await expect(themeToggle).toBeVisible();

    const htmlElement = page.locator('html');
    const initialTheme = await htmlElement.getAttribute('class');

    await themeToggle.click();
    await page.waitForTimeout(300);

    const newTheme = await htmlElement.getAttribute('class');
    expect(initialTheme).not.toBe(newTheme);
  });

  test('메뉴 항목 클릭 시 해당 페이지로 이동해야 함', async ({ page }) => {
    const projectsLink = page.locator('nav a[href="/projects"]');
    await projectsLink.click();

    await expect(page).toHaveURL('/projects');
  });

  test('스크롤 시 nav에 스타일이 변경되어야 함', async ({ page }) => {
    const nav = page.locator('nav[data-testid="global-nav"]');

    const initialBorder = await nav.evaluate((el) => {
      return window.getComputedStyle(el).borderBottomWidth;
    });

    await page.evaluate(() => window.scrollTo(0, 100));
    await page.waitForTimeout(100);

    const scrolledBorder = await nav.evaluate((el) => {
      return window.getComputedStyle(el).borderBottomWidth;
    });

    expect(scrolledBorder).not.toBe(initialBorder);
  });
});

test.describe('GlobalNav - Mobile', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('모바일에서 햄버거 메뉴가 표시되어야 함', async ({ page }) => {
    await page.goto('/');

    const hamburgerButton = page.locator('[data-testid="mobile-menu-toggle"]');
    await expect(hamburgerButton).toBeVisible();

    const desktopNav = page.locator('[data-testid="desktop-nav"]');
    await expect(desktopNav).not.toBeVisible();
  });

  test('모바일 메뉴를 열고 닫을 수 있어야 함', async ({ page }) => {
    await page.goto('/');

    const hamburgerButton = page.locator('[data-testid="mobile-menu-toggle"]');
    await hamburgerButton.click();

    const mobileMenu = page.locator('[data-testid="mobile-menu"]');
    await expect(mobileMenu).toBeVisible();

    const closeButton = page.locator('[data-testid="mobile-menu-close"]');
    await closeButton.click();

    await expect(mobileMenu).not.toBeVisible();
  });

  test('모바일 메뉴에서 메뉴 항목 클릭 시 페이지 이동해야 함', async ({
    page,
  }) => {
    await page.goto('/');

    const hamburgerButton = page.locator('[data-testid="mobile-menu-toggle"]');
    await hamburgerButton.click();

    const projectsLink = page.locator(
      '[data-testid="mobile-menu"] a[href="/projects"]'
    );
    await projectsLink.click();

    await expect(page).toHaveURL('/projects');
  });
});
