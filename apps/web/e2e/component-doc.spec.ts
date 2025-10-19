import { test, expect } from '@playwright/test';

test.describe('ComponentDoc Template', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/docs/ui/button');
  });

  test('컴포넌트 문서의 모든 섹션이 표시되어야 함', async ({ page }) => {
    const title = page.locator('h1');
    await expect(title).toBeVisible();
    await expect(title).toContainText('Button');

    const description = page.locator('[data-testid="doc-description"]');
    await expect(description).toBeVisible();
  });

  test('설치 방법이 Tabs로 표시되어야 함', async ({ page }) => {
    const installSection = page.locator('[data-testid="installation-section"]');
    await expect(installSection).toBeVisible();

    const pnpmTab = page.locator('[data-testid="install-tab-pnpm"]');
    const npmTab = page.locator('[data-testid="install-tab-npm"]');
    const yarnTab = page.locator('[data-testid="install-tab-yarn"]');

    await expect(pnpmTab).toBeVisible();
    await expect(npmTab).toBeVisible();
    await expect(yarnTab).toBeVisible();
  });

  test('설치 탭 전환이 동작해야 함', async ({ page }) => {
    const npmTab = page.locator('[data-testid="install-tab-npm"]');
    await npmTab.click();

    const npmContent = page.locator('text=npm install');
    await expect(npmContent).toBeVisible();

    const yarnTab = page.locator('[data-testid="install-tab-yarn"]');
    await yarnTab.click();

    const yarnContent = page.locator('text=yarn add');
    await expect(yarnContent).toBeVisible();
  });

  test('사용법 코드 블록이 표시되어야 함', async ({ page }) => {
    const usageSection = page.locator('[data-testid="usage-section"]');
    await expect(usageSection).toBeVisible();

    const codeBlock = usageSection.locator('pre');
    await expect(codeBlock).toBeVisible();
  });

  test('코드 블록에 복사 버튼이 있어야 함', async ({ page }) => {
    const copyButton = page.locator('[data-testid="copy-code-button"]').first();
    await expect(copyButton).toBeVisible();

    await copyButton.click();

    const copiedIcon = page.locator('[data-testid="copied-icon"]').first();
    await expect(copiedIcon).toBeVisible({ timeout: 2000 });
  });

  test('Props 테이블이 올바르게 표시되어야 함', async ({ page }) => {
    const propsSection = page.locator('[data-testid="props-section"]');
    await expect(propsSection).toBeVisible();

    const propsTable = propsSection.locator('table');
    await expect(propsTable).toBeVisible();

    const headers = propsTable.locator('th');
    await expect(headers.nth(0)).toContainText('Name');
    await expect(headers.nth(1)).toContainText('Type');
    await expect(headers.nth(2)).toContainText('Default');
    await expect(headers.nth(3)).toContainText('Description');
  });

  test('예제 섹션이 Tabs로 표시되어야 함', async ({ page }) => {
    const examplesSection = page.locator('[data-testid="examples-section"]');
    await expect(examplesSection).toBeVisible();

    const exampleTabs = examplesSection.locator('[role="tablist"]');
    await expect(exampleTabs).toBeVisible();
  });
});

test.describe('Button Documentation Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/docs/ui/button');
  });

  test('Button props 테이블이 올바르게 표시되어야 함', async ({ page }) => {
    const propsTable = page.locator('[data-testid="props-section"] table');
    await expect(propsTable).toBeVisible();

    const tableText = await propsTable.textContent();
    expect(tableText).toContain('variant');
    expect(tableText).toContain('size');
    expect(tableText).toContain('disabled');
  });

  test('다양한 버튼 예제가 표시되어야 함', async ({ page }) => {
    const examplesSection = page.locator('[data-testid="examples-section"]');
    await expect(examplesSection).toBeVisible();

    const exampleTabs = examplesSection.locator('[role="tab"]');
    const count = await exampleTabs.count();
    expect(count).toBeGreaterThanOrEqual(3);
  });
});

test.describe('useDebounce Hook Documentation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/docs/hooks/use-debounce');
  });

  test('useDebounce 훅의 사용법이 설명되어야 함', async ({ page }) => {
    const title = page.locator('h1');
    await expect(title).toBeVisible();
    await expect(title).toContainText('useDebounce');

    const description = page.locator('[data-testid="doc-description"]');
    await expect(description).toBeVisible();
    await expect(description).toContainText('디바운스');
  });

  test('Parameters 섹션이 표시되어야 함', async ({ page }) => {
    const paramsSection = page.locator('[data-testid="parameters-section"]');
    await expect(paramsSection).toBeVisible();

    const paramsTable = paramsSection.locator('table');
    await expect(paramsTable).toBeVisible();

    const tableText = await paramsTable.textContent();
    expect(tableText).toContain('value');
    expect(tableText).toContain('delay');
  });

  test('실제 동작하는 데모가 있어야 함', async ({ page }) => {
    const demoSection = page.locator('[data-testid="demo-section"]');
    await expect(demoSection).toBeVisible();

    const demoInput = page.locator('[data-testid="debounce-demo-input"]');
    await expect(demoInput).toBeVisible();

    await demoInput.fill('테스트');
    await page.waitForTimeout(600);

    const debouncedValue = page.locator('[data-testid="debounced-value"]');
    await expect(debouncedValue).toContainText('테스트');
  });
});
