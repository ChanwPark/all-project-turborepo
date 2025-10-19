import { test, expect } from '@playwright/test';

test.describe('Home Page - HeroSection', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('히어로 섹션의 주요 텍스트가 표시되어야 함', async ({ page }) => {
    const greeting = page.locator('[data-testid="hero-greeting"]');
    await expect(greeting).toBeVisible();
    await expect(greeting).toContainText('안녕하세요');

    const title = page.locator('[data-testid="hero-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText('프론트엔드 개발자');

    const subtitle = page.locator('[data-testid="hero-subtitle"]');
    await expect(subtitle).toBeVisible();
    await expect(subtitle).toContainText('확장 가능한 UI');
  });

  test('CTA 버튼들이 올바른 링크를 가져야 함', async ({ page }) => {
    const projectsButton = page.locator('[data-testid="cta-projects"]');
    await expect(projectsButton).toBeVisible();
    await expect(projectsButton).toHaveAttribute('href', '/projects');

    const docsButton = page.locator('[data-testid="cta-docs"]');
    await expect(docsButton).toBeVisible();
    await expect(docsButton).toHaveAttribute('href', '/docs');
  });

  test('CTA 버튼 클릭 시 해당 페이지로 이동해야 함', async ({ page }) => {
    const projectsButton = page.locator('[data-testid="cta-projects"]');
    await projectsButton.click();

    await expect(page).toHaveURL('/projects');
  });

  test('프로필 이미지 영역이 표시되어야 함', async ({ page }) => {
    const imageGrid = page.locator('[data-testid="hero-image-grid"]');
    await expect(imageGrid).toBeVisible();

    const images = page.locator('[data-testid="hero-image"]');
    const count = await images.count();

    expect(count).toBeGreaterThanOrEqual(1);
  });
});

test.describe('Home Page - AboutSection', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('소개 섹션이 표시되어야 함', async ({ page }) => {
    const aboutSection = page.locator('[data-testid="about-section"]');
    await expect(aboutSection).toBeVisible();

    const title = page.locator('[data-testid="about-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText('개발자');
  });

  test('자기소개 텍스트가 표시되어야 함', async ({ page }) => {
    const description = page.locator('[data-testid="about-description"]');
    await expect(description).toBeVisible();
  });

  test('프로필 이미지가 표시되어야 함', async ({ page }) => {
    const avatar = page.locator('[data-testid="about-avatar"]');
    await expect(avatar).toBeVisible();
  });
});

test.describe('Home Page - ExpertiseSection', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('전문 분야 섹션이 표시되어야 함', async ({ page }) => {
    const expertiseSection = page.locator('[data-testid="expertise-section"]');
    await expect(expertiseSection).toBeVisible();

    const title = page.locator('[data-testid="expertise-title"]');
    await expect(title).toBeVisible();
    await expect(title).toContainText('전문 분야');
  });

  test('3개의 전문분야 카드가 표시되어야 함', async ({ page }) => {
    const cards = page.locator('[data-testid="expertise-card"]');
    const count = await cards.count();

    expect(count).toBe(3);
  });

  test('각 카드에 아이콘, 제목, 설명이 표시되어야 함', async ({ page }) => {
    const firstCard = page.locator('[data-testid="expertise-card"]').first();

    const icon = firstCard.locator('[data-testid="expertise-icon"]');
    await expect(icon).toBeVisible();

    const title = firstCard.locator('[data-testid="expertise-card-title"]');
    await expect(title).toBeVisible();

    const description = firstCard.locator(
      '[data-testid="expertise-card-description"]'
    );
    await expect(description).toBeVisible();
  });

  test('카드에 깔끔한 코드, 컴포넌트 아키텍처, 성능 최적화가 포함되어야 함', async ({
    page,
  }) => {
    const cards = page.locator('[data-testid="expertise-card"]');

    const cardTexts = await cards.allTextContents();
    const combinedText = cardTexts.join(' ');

    expect(combinedText).toContain('깔끔한 코드');
    expect(combinedText).toContain('컴포넌트 아키텍처');
    expect(combinedText).toContain('성능 최적화');
  });
});

test.describe('Home Page - Layout & Responsive', () => {
  test('데스크톱에서 모든 섹션이 표시되어야 함', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    const heroSection = page.locator('[data-testid="hero-section"]');
    const aboutSection = page.locator('[data-testid="about-section"]');
    const expertiseSection = page.locator('[data-testid="expertise-section"]');

    await expect(heroSection).toBeVisible();
    await expect(aboutSection).toBeVisible();
    await expect(expertiseSection).toBeVisible();
  });

  test.use({ viewport: { width: 375, height: 667 } });

  test('모바일에서 반응형 레이아웃이 적용되어야 함', async ({ page }) => {
    await page.goto('/');

    const heroSection = page.locator('[data-testid="hero-section"]');
    await expect(heroSection).toBeVisible();

    const imageGrid = page.locator('[data-testid="hero-image-grid"]');
    await expect(imageGrid).toBeVisible();
  });
});
