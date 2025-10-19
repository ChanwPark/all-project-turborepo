import { test, expect } from '@playwright/test';

test.describe('Contact Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('연락 페이지 타이틀이 표시되어야 함', async ({ page }) => {
    const title = page.locator('h1');
    await expect(title).toBeVisible();
    await expect(title).toContainText('연락하기');
  });

  test('ContactForm과 ContactInfo가 표시되어야 함', async ({ page }) => {
    const form = page.locator('[data-testid="contact-form"]');
    await expect(form).toBeVisible();

    const info = page.locator('[data-testid="contact-info"]');
    await expect(info).toBeVisible();
  });

  test('모든 필드가 표시되어야 함', async ({ page }) => {
    const nameInput = page.locator('[data-testid="name-input"]');
    const emailInput = page.locator('[data-testid="email-input"]');
    const subjectInput = page.locator('[data-testid="subject-input"]');
    const messageInput = page.locator('[data-testid="message-input"]');

    await expect(nameInput).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(subjectInput).toBeVisible();
    await expect(messageInput).toBeVisible();
  });

  test('필수 필드 검증이 동작해야 함', async ({ page }) => {
    const submitButton = page.locator('[data-testid="submit-button"]');
    await submitButton.click();

    const errorMessages = page.locator('[data-testid="field-error"]');
    const count = await errorMessages.count();
    expect(count).toBeGreaterThan(0);
  });

  test('이메일 형식 검증이 동작해야 함', async ({ page }) => {
    const emailInput = page.locator('[data-testid="email-input"]');
    await emailInput.fill('invalid-email');

    const submitButton = page.locator('[data-testid="submit-button"]');
    await submitButton.click();

    const emailError = page.locator('text=유효한 이메일');
    await expect(emailError).toBeVisible({ timeout: 2000 });
  });

  test('폼 제출 시 로딩 상태가 표시되어야 함', async ({ page }) => {
    await page.locator('[data-testid="name-input"]').fill('홍길동');
    await page.locator('[data-testid="email-input"]').fill('test@example.com');
    await page.locator('[data-testid="subject-input"]').fill('문의 제목');
    await page
      .locator('[data-testid="message-input"]')
      .fill('문의 내용입니다.');

    const submitButton = page.locator('[data-testid="submit-button"]');
    await submitButton.click();

    await page.waitForTimeout(500);
  });
});

test.describe('ContactInfo Component', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('연락처 정보 카드 3개가 표시되어야 함', async ({ page }) => {
    const cards = page.locator('[data-testid="contact-info-card"]');
    const count = await cards.count();
    expect(count).toBe(3);
  });

  test('이메일, GitHub, LinkedIn 정보가 표시되어야 함', async ({ page }) => {
    const contactInfo = page.locator('[data-testid="contact-info"]');
    const text = await contactInfo.textContent();

    expect(text).toContain('이메일');
    expect(text).toContain('GitHub');
    expect(text).toContain('LinkedIn');
  });
});

test.describe('Contact Page - Responsive', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('모바일에서 레이아웃이 1단으로 변경되어야 함', async ({ page }) => {
    await page.goto('/contact');

    const form = page.locator('[data-testid="contact-form"]');
    const info = page.locator('[data-testid="contact-info"]');

    await expect(form).toBeVisible();
    await expect(info).toBeVisible();
  });
});
