// @ts-check
const { test, expect } = require("@playwright/test");

test.describe("余白ユーティリティ", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tests/fixtures/blank.html");
    await page.evaluate(() => {
      document.getElementById("main").innerHTML = ["mb-4", "pb-4", "mbl-4", "pbl-4", "my-4", "mi-4"]
        .map(c => `<div id="${c}" class="wf-${c}">x</div>`)
        .join("");
    });
  });

  const box = (page, id) =>
    page.evaluate(id => {
      const s = getComputedStyle(document.getElementById(id));
      return {
        mt: s.marginTop,
        mb: s.marginBottom,
        ml: s.marginLeft,
        mr: s.marginRight,
        pt: s.paddingTop,
        pb: s.paddingBottom
      };
    }, id);

  test("wf-mb-* / wf-pb-* は下側だけに付く", async ({ page }) => {
    const mb = await box(page, "mb-4");
    expect(mb.mt).toBe("0px");
    expect(mb.mb).not.toBe("0px");
    const pb = await box(page, "pb-4");
    expect(pb.pt).toBe("0px");
    expect(pb.pb).not.toBe("0px");
  });

  test("wf-mbl-* / wf-pbl-* は block 方向（上下）に付く", async ({ page }) => {
    const mbl = await box(page, "mbl-4");
    expect(mbl.mt).not.toBe("0px");
    expect(mbl.mt).toBe(mbl.mb);
    expect(mbl).toEqual(await box(page, "my-4"));
    const pbl = await box(page, "pbl-4");
    expect(pbl.pt).not.toBe("0px");
    expect(pbl.pt).toBe(pbl.pb);
  });

  test("wf-mi-* は inline 方向（左右）に付く", async ({ page }) => {
    const mi = await box(page, "mi-4");
    expect(mi.ml).not.toBe("0px");
    expect(mi.ml).toBe(mi.mr);
    expect(mi.mt).toBe("0px");
  });
});
