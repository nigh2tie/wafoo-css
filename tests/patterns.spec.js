// @ts-check
const { test, expect } = require("@playwright/test");
const { PATTERNS, THEME_PATTERNS } = require("../scripts/generate-patterns");

const before = (page, selector, prop) =>
  page.evaluate(
    ([selector, prop]) =>
      getComputedStyle(document.querySelector(selector), "::before").getPropertyValue(prop),
    [selector, prop]
  );

test.describe("伝統文様", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tests/fixtures/blank.html");
    await page.evaluate(
      names => {
        document.getElementById("main").innerHTML =
          names
            .map(n => `<div id="${n}" class="wf-pattern-${n}" style="height: 80px">${n}</div>`)
            .join("") +
          '<div id="fixed" class="wf-sidebar wf-pattern-asanoha">sidebar</div>' +
          '<div id="lg" class="wf-pattern-shippo wf-pattern-lg" style="--wf-pattern-opacity: 0.1">lg</div>' +
          '<div id="theme" class="wf-pattern">theme</div>' +
          '<div id="obi" class="wf-card wf-card-obi">obi</div>' +
          '<div id="obi-asanoha" class="wf-card wf-card-obi wf-pattern-asanoha">obi</div>' +
          '<hr id="divider" class="wf-divider wf-divider--pattern" />' +
          '<header id="header" class="wf-header wf-pattern">header</header>';
      },
      PATTERNS.map(p => p.name)
    );
  });

  test("すべての文様が ::before に型として敷かれ、文字より後ろにある", async ({ page }) => {
    for (const { name } of PATTERNS) {
      expect(await before(page, `#${name}`, "content")).toBe('""');
      expect(await before(page, `#${name}`, "mask-image")).not.toBe("none");
      expect(await before(page, `#${name}`, "z-index")).toBe("-1");
      const style = await page.evaluate(id => {
        const s = getComputedStyle(document.getElementById(id));
        return { position: s.position, isolation: s.isolation };
      }, name);
      expect(style).toEqual({ position: "relative", isolation: "isolate" });
    }
  });

  test("色はアクセント色、濃さ・大きさは変数で変えられる", async ({ page }) => {
    const accent = await page.evaluate(() => {
      const probe = document.createElement("span");
      probe.style.color = "var(--wf-color-accent)";
      document.body.append(probe);
      return getComputedStyle(probe).color;
    });
    expect(await before(page, "#seigaiha", "background-color")).toBe(accent);
    expect(Number(await before(page, "#seigaiha", "opacity"))).toBeCloseTo(0.2);
    // 面の多い文様は半分の濃さ
    expect(Number(await before(page, "#ichimatsu", "opacity"))).toBeCloseTo(0.1);
    expect(Number(await before(page, "#lg", "opacity"))).toBeCloseTo(0.1);
    // 七宝の型は 24px 四方。.wf-pattern-lg で 1.6 倍
    const size = (await before(page, "#lg", "mask-size")).split(" ").map(parseFloat);
    expect(size).toHaveLength(2);
    size.forEach(v => expect(v).toBeCloseTo(38.4, 2));
  });

  test(".wf-pattern はテーマに対応する文様になる", async ({ page }) => {
    for (const [theme, name] of Object.entries(THEME_PATTERNS)) {
      await page.evaluate(t => {
        document.body.className = t === "default" ? "" : `theme-${t}`;
      }, theme);
      expect(await before(page, "#theme", "mask-image"), theme).toBe(
        await before(page, `#${name}`, "mask-image")
      );
    }
  });

  test("帯のカードは上端だけに、指定した文様の帯を入れる", async ({ page }) => {
    const box = await page.evaluate(() => {
      const card = document.getElementById("obi");
      return {
        card: card.getBoundingClientRect().height,
        band: parseFloat(getComputedStyle(card, "::before").height)
      };
    });
    expect(box.band).toBeGreaterThan(0);
    expect(box.band).toBeLessThan(box.card / 2);
    expect(await before(page, "#obi", "top")).toBe("0px");
    // 帯の高さは親要素からも変えられる
    const band = await page.evaluate(() => {
      document.getElementById("main").style.setProperty("--wf-obi-height", "2rem");
      return getComputedStyle(document.getElementById("obi"), "::before").height;
    });
    expect(band).toBe("32px");
    expect(await before(page, "#obi-asanoha", "mask-image")).toBe(
      await before(page, "#asanoha", "mask-image")
    );
  });

  test("区切り帯とヘッダーの文様", async ({ page }) => {
    const divider = await page.evaluate(() => {
      const s = getComputedStyle(document.getElementById("divider"));
      return { height: parseFloat(s.height), borderTop: s.borderTopStyle };
    });
    expect(divider.height).toBeGreaterThan(8);
    expect(divider.borderTop).toBe("none");
    expect(await before(page, "#divider", "mask-image")).toContain("linear-gradient");
    // ヘッダーは墨色の地なので、文様は文字色と同じ生成り色で描く
    const fg = await page.evaluate(() => getComputedStyle(document.getElementById("header")).color);
    expect(await before(page, "#header", "background-color")).toBe(fg);
    // ヘッダー下端のストライプ（::after）は残る
    expect(
      await page.evaluate(
        () => getComputedStyle(document.getElementById("header"), "::after").content
      )
    ).toBe('""');
  });

  test("コンポーネントの position を上書きしない", async ({ page }) => {
    const position = await page.evaluate(
      () => getComputedStyle(document.getElementById("fixed")).position
    );
    expect(position).not.toBe("relative");
  });

  test("ハイコントラストモードでは表示しない", async ({ page }) => {
    await page.emulateMedia({ forcedColors: "active" });
    for (const id of ["#seigaiha", "#theme", "#obi", "#divider"]) {
      expect(await before(page, id, "display"), id).toBe("none");
    }
  });
});
