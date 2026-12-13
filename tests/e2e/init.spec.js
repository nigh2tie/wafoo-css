// @ts-check
const { test, expect } = require("@playwright/test");
const pkg = require("../../package.json");

const TABS_HTML = `
  <div class="wf-tablist">
    <button type="button" class="wf-tab" id="t1">タブ1</button>
    <button type="button" class="wf-tab" id="t2">タブ2</button>
  </div>
  <div class="wf-tabpanel" id="p1">パネル1</div>
  <div class="wf-tabpanel" id="p2">パネル2</div>
`;

/** DOMContentLoaded の後に wafoo.js を読み込む */
async function loadScriptLate(page) {
  await page.goto("/tests/fixtures/blank.html");
  await page.evaluate(() => document.readyState);
  await page.addScriptTag({ url: "/dist/wafoo.js" });
  await page.waitForFunction(() => !!window.WFUI);
}

test.describe("WFUI の初期化", () => {
  test("DOMContentLoaded の後に読み込んでも既存の要素を初期化する", async ({ page }) => {
    await page.goto("/tests/fixtures/blank.html");
    await page.evaluate(html => {
      const el = document.createElement("div");
      el.className = "wf-tabs";
      el.innerHTML = html;
      document.getElementById("main").append(el);
    }, TABS_HTML);
    await page.addScriptTag({ url: "/dist/wafoo.js" });

    await expect(page.locator("#t1")).toHaveAttribute("aria-selected", "true");
    await page.locator("#t2").click();
    await expect(page.locator("#t2")).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#p2")).toBeVisible();
    await expect(page.locator("#p1")).toBeHidden();
  });

  test("後から追加した要素そのものがコンポーネントでも初期化する", async ({ page }) => {
    await loadScriptLate(page);
    await page.evaluate(html => {
      const el = document.createElement("div");
      el.className = "wf-tabs";
      el.innerHTML = html;
      document.getElementById("main").append(el);
    }, TABS_HTML);

    await expect(page.locator("#t1")).toHaveAttribute("aria-selected", "true");
    await page.locator("#t2").click();
    await expect(page.locator("#t2")).toHaveAttribute("aria-selected", "true");
  });

  test("WFUI.version が package.json の version と一致する", async ({ page }) => {
    await loadScriptLate(page);
    expect(await page.evaluate(() => window.WFUI.version)).toBe(pkg.version);
    expect(await page.evaluate(() => window.WFUI.debug.getObserver() !== null)).toBe(true);
  });
});
