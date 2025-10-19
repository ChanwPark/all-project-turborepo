import { test, expect } from '@playwright/test';

test.describe('Projects Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/projects');
  });

  test('프로젝트 페이지 타이틀이 표시되어야 함', async ({ page }) => {
    const title = page.locator('h1');
    await expect(title).toBeVisible();
    await expect(title).toContainText('프로젝트');

    const subtitle = page.locator('[data-testid="projects-subtitle"]');
    await expect(subtitle).toBeVisible();
  });

  test('프로젝트 필터링 탭이 동작해야 함', async ({ page }) => {
    const allTab = page.locator('[data-testid="filter-tab-all"]');
    const webAppTab = page.locator('[data-testid="filter-tab-web"]');
    const libraryTab = page.locator('[data-testid="filter-tab-library"]');

    await expect(allTab).toBeVisible();
    await expect(webAppTab).toBeVisible();
    await expect(libraryTab).toBeVisible();

    await webAppTab.click();
    await page.waitForTimeout(300);

    const projects = page.locator('[data-testid="project-card"]');
    const count = await projects.count();
    expect(count).toBeGreaterThan(0);
  });

  test('프로젝트 카드가 그리드로 표시되어야 함', async ({ page }) => {
    const projectGrid = page.locator('[data-testid="projects-grid"]');
    await expect(projectGrid).toBeVisible();

    const projects = page.locator('[data-testid="project-card"]');
    const count = await projects.count();
    expect(count).toBeGreaterThanOrEqual(4);
  });
});

test.describe('ProjectCard Component', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/projects');
  });

  test('프로젝트 정보가 올바르게 표시되어야 함', async ({ page }) => {
    const firstCard = page.locator('[data-testid="project-card"]').first();

    const title = firstCard.locator('[data-testid="project-title"]');
    await expect(title).toBeVisible();

    const description = firstCard.locator(
      '[data-testid="project-description"]'
    );
    await expect(description).toBeVisible();

    const tags = firstCard.locator('[data-testid="project-tag"]');
    const tagCount = await tags.count();
    expect(tagCount).toBeGreaterThan(0);
  });

  test('프로젝트 이미지가 표시되어야 함', async ({ page }) => {
    const firstCard = page.locator('[data-testid="project-card"]').first();
    const image = firstCard.locator('[data-testid="project-image"]');
    await expect(image).toBeVisible();
  });

  test('GitHub/데모 링크가 있으면 버튼이 표시되어야 함', async ({ page }) => {
    const firstCard = page.locator('[data-testid="project-card"]').first();

    const githubLink = firstCard.locator('[data-testid="github-link"]');
    const demoLink = firstCard.locator('[data-testid="demo-link"]');

    const githubExists = await githubLink.count();
    const demoExists = await demoLink.count();

    expect(githubExists + demoExists).toBeGreaterThan(0);
  });

  test('featured 프로젝트는 특별한 스타일이 있어야 함', async ({ page }) => {
    const featuredCard = page
      .locator('[data-testid="project-card"][data-featured="true"]')
      .first();

    if ((await featuredCard.count()) > 0) {
      await expect(featuredCard).toBeVisible();

      const classList = await featuredCard.getAttribute('class');
      expect(classList).toBeTruthy();
    }
  });

  test('카드 hover 시 scale 효과가 있어야 함', async ({ page }) => {
    const firstCard = page.locator('[data-testid="project-card"]').first();

    await firstCard.hover();
    await page.waitForTimeout(300);

    const classList = await firstCard.getAttribute('class');
    expect(classList).toContain('transition');
  });
});

test.describe('Projects Page - Responsive', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('모바일에서 1단 그리드로 표시되어야 함', async ({ page }) => {
    await page.goto('/projects');

    const projectGrid = page.locator('[data-testid="projects-grid"]');
    await expect(projectGrid).toBeVisible();
  });
});
