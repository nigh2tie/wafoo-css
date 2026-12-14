#!/usr/bin/env node
/**
 * 伝統文様（src/components/pattern.css）を生成する
 *
 * 文様は SVG / グラデーションの「型」として mask-image で使い、塗りの色は CSS 変数で指定する。
 * こうするとテーマやダークモードの色にそのまま追従する。
 * 型は輝度マスク（mask-mode: luminance）で、白が見える部分、黒と透明が見えない部分。
 * 重なり（青海波の手前の波が奥の波を隠す）は、黒で塗りつぶしてから白い線を描いて表現する。
 *
 * 文様は伝統的な図案を、このスクリプトの幾何計算で描き起こしている。
 */

const fs = require("fs");
const path = require("path");
const prettier = require("prettier");

const OUTPUT = path.join(__dirname, "..", "src", "components", "pattern.css");

// 既定の濃さ。文様の上の文字のコントラストは scripts/check-contrast.js でこの値を使って検証する
const DEFAULT_OPACITY = 0.2;

const round = n => Number(n.toFixed(2));

function svg(width, height, body) {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${round(width)}" height="${round(height)}" ` +
    `viewBox="0 0 ${round(width)} ${round(height)}">${body}</svg>`
  );
}

// CSS の url() に埋め込めるよう、必要な文字だけをエスケープする
function dataUri(svgText) {
  const encoded = svgText
    .replace(/"/g, "'")
    .replace(/%/g, "%25")
    .replace(/#/g, "%23")
    .replace(/</g, "%3C")
    .replace(/>/g, "%3E");
  return `url("data:image/svg+xml,${encoded}")`;
}

// 線分の集合を、タイルの範囲（少しはみ出しを許す）に入るものだけの path にする。
// 端点を共有する線分は一筆書きにつなぎ、座標は小数 1 桁に丸めてデータ量を減らす
function segmentsToPath(segments, width, height) {
  const margin = 2;
  const r1 = n => Math.round(n * 10) / 10;
  const key = p => `${r1(p[0])} ${r1(p[1])}`;
  const inside = ([x, y]) =>
    x >= -margin && x <= width + margin && y >= -margin && y <= height + margin;

  // 重複を除いた辺と、点ごとの未使用の辺
  const edges = new Map();
  for (const [a, b] of segments) {
    if (!inside(a) && !inside(b)) continue;
    const ka = key(a);
    const kb = key(b);
    if (ka === kb) continue;
    edges.set([ka, kb].sort().join("|"), [ka, kb]);
  }
  const adjacency = new Map();
  for (const [id, [ka, kb]] of edges) {
    for (const k of [ka, kb]) {
      if (!adjacency.has(k)) adjacency.set(k, new Set());
      adjacency.get(k).add(id);
    }
  }
  const take = id => {
    const [ka, kb] = edges.get(id);
    adjacency.get(ka).delete(id);
    adjacency.get(kb).delete(id);
    edges.delete(id);
  };

  let d = "";
  while (edges.size) {
    // 端点（つながる辺が奇数本の点）から始めると、一筆書きの本数が少なくなる
    let startKey = null;
    for (const [k, ids] of adjacency) {
      if (ids.size % 2 === 1) {
        startKey = k;
        break;
      }
    }
    if (startKey === null) startKey = edges.values().next().value[0];
    d += `M${startKey}`;
    let current = startKey;
    for (;;) {
      const ids = adjacency.get(current);
      if (!ids || ids.size === 0) break;
      const id = ids.values().next().value;
      const [ka, kb] = edges.get(id);
      take(id);
      current = ka === current ? kb : ka;
      d += `L${current}`;
    }
  }
  return d;
}

const strokePath = (d, width) =>
  `<path d="${d}" fill="none" stroke="white" stroke-width="${width}" stroke-linecap="round"/>`;

/**
 * 一辺 s の正三角形の格子（底辺が水平）。タイルは幅 s、高さ s√3（2 段分）で繰り返す。
 * 各三角形の頂点を callback に渡す
 */
function triangularLattice(s, callback) {
  const h = (s * Math.sqrt(3)) / 2;
  for (let row = -2; row <= 4; row++) {
    for (let col = -2; col <= 3; col++) {
      const x0 = col * s + (row % 2 !== 0 ? s / 2 : 0);
      const y0 = row * h;
      callback([
        [x0, y0 + h],
        [x0 + s / 2, y0],
        [x0 + s, y0 + h]
      ]);
      callback([
        [x0 + s / 2, y0],
        [x0 + s * 1.5, y0],
        [x0 + s, y0 + h]
      ]);
    }
  }
  return { width: s, height: h * 2 };
}

const centroid = tri => [
  (tri[0][0] + tri[1][0] + tri[2][0]) / 3,
  (tri[0][1] + tri[1][1] + tri[2][1]) / 3
];
const midpoint = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

/** 青海波: 同心円の半円を、半段ずつずらして下の段が上の段に重なるように並べる */
function seigaiha() {
  const r = 20;
  const width = r * 2;
  const height = r;
  const rings = [17.5, 13, 8.5, 4];
  // 波一つ分（黒で塗って奥の波を隠し、白い同心円を描く）を定義して使い回す
  let body =
    `<defs><g id="w"><circle r="${r}" fill="black"/>` +
    `<g fill="none" stroke="white" stroke-width="2">` +
    rings.map(ring => `<circle r="${ring}"/>`).join("") +
    `</g></g></defs>`;
  // 上の段から順に描くと、下の段が手前に重なる
  for (let row = -2; row <= 4; row++) {
    const y = row * (r / 2);
    const xs = row % 2 === 0 ? [0, width] : [r];
    for (const x of xs) body += `<use href="#w" x="${x}" y="${y}"/>`;
  }
  return { width, height, image: dataUri(svg(width, height, body)) };
}

/** 麻の葉: 正三角形の格子の各三角形を、重心と頂点を結ぶ線で三つに分ける */
function asanoha() {
  const segments = [];
  const { width, height } = triangularLattice(24, tri => {
    const c = centroid(tri);
    for (let i = 0; i < 3; i++) {
      segments.push([tri[i], tri[(i + 1) % 3]]);
      segments.push([c, tri[i]]);
    }
  });
  const d = segmentsToPath(segments, width, height);
  return { width, height, image: dataUri(svg(width, height, strokePath(d, 1.2))) };
}

/** 亀甲: 六角形をつないだ格子に、一回り小さい六角形を重ねた二重の亀甲 */
function kikko() {
  const s = 24;
  const segments = [];
  const centers = [];
  const { width, height } = triangularLattice(s, tri => {
    // 三角形の重心と各辺の中点を結ぶと、格子点を中心とする六角形の辺になる
    const c = centroid(tri);
    for (let i = 0; i < 3; i++) segments.push([c, midpoint(tri[i], tri[(i + 1) % 3])]);
    for (const p of tri) centers.push(p);
  });
  // 内側の六角形（格子点を中心に、外側の 0.68 倍）。同じ格子点が何度も渡るが、重なる辺は segmentsToPath で除く
  const inner = (s / Math.sqrt(3)) * 0.68;
  for (const [cx, cy] of centers) {
    const pts = [...Array(6)].map((_, k) => {
      const a = (Math.PI / 3) * k + Math.PI / 6;
      return [cx + inner * Math.cos(a), cy + inner * Math.sin(a)];
    });
    for (let k = 0; k < 6; k++) segments.push([pts[k], pts[(k + 1) % 6]]);
  }
  const d = segmentsToPath(segments, width, height);
  return { width, height, image: dataUri(svg(width, height, strokePath(d, 1.2))) };
}

/** 籠目: 三方向の竹ひごを編んだ形（各三角形の辺の中点を結ぶ） */
function kagome() {
  const segments = [];
  const { width, height } = triangularLattice(24, tri => {
    const m = [0, 1, 2].map(i => midpoint(tri[i], tri[(i + 1) % 3]));
    for (let i = 0; i < 3; i++) segments.push([m[i], m[(i + 1) % 3]]);
  });
  const d = segmentsToPath(segments, width, height);
  return { width, height, image: dataUri(svg(width, height, strokePath(d, 1.8))) };
}

/** 七宝: 同じ大きさの円を、円周の 1/4 ずつ重ねてつなぐ */
function shippo() {
  const r = 12;
  const width = r * 2;
  const height = r * 2;
  const centers = [
    [0, 0],
    [width, 0],
    [0, height],
    [width, height],
    [r, r]
  ];
  const body = centers
    .map(
      ([cx, cy]) =>
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="white" stroke-width="1.4"/>`
    )
    .join("");
  return { width, height, image: dataUri(svg(width, height, body)) };
}

/** 矢絣: 矢羽根の形を縦に並べ、隣の列を半段ずらす */
function yagasuri() {
  const col = 12;
  const feather = 16;
  const notch = 6;
  const width = col * 2;
  const height = feather * 2;
  const shape = (x, y) =>
    `M${x} ${y}L${x + col / 2} ${y + notch}L${x + col} ${y}` +
    `L${x + col} ${y + feather}L${x + col / 2} ${y + feather + notch}L${x} ${y + feather}Z`;
  // 左の列は上半分、右の列は下半分に矢羽根を置き、はみ出した分はタイルの反対側に描く
  const d = shape(0, 0) + shape(col, feather) + shape(col, -feather);
  return {
    width,
    height,
    image: dataUri(svg(width, height, `<path d="${d}" fill="white"/>`)),
    density: 0.5
  };
}

/** 市松: 正方形を交互に並べる（グラデーションだけで描く） */
function ichimatsu() {
  return {
    width: 24,
    height: 24,
    image: "conic-gradient(white 25%, black 0 50%, white 0 75%, black 0)",
    density: 0.5
  };
}

/** 鱗: 正三角形の格子の上向きの三角形だけを塗る。段ごとに半個ずれ、頂点どうしが接する */
function uroko() {
  const width = 24;
  const h = round((width * Math.sqrt(3)) / 2);
  const half = width / 2;
  const tri = (x, y) => `M${x} ${round(y + h)}L${x + half} ${y}L${x + width} ${round(y + h)}Z`;
  const d = tri(0, 0) + tri(-half, h) + tri(half, h);
  return {
    width,
    height: h * 2,
    image: dataUri(svg(width, h * 2, `<path d="${d}" fill="white"/>`)),
    density: 0.5
  };
}

const PATTERNS = [
  { name: "seigaiha", label: "青海波", build: seigaiha },
  { name: "asanoha", label: "麻の葉", build: asanoha },
  { name: "kikko", label: "亀甲", build: kikko },
  { name: "kagome", label: "籠目", build: kagome },
  { name: "shippo", label: "七宝", build: shippo },
  { name: "yagasuri", label: "矢絣", build: yagasuri },
  { name: "ichimatsu", label: "市松", build: ichimatsu },
  { name: "uroko", label: "鱗", build: uroko }
];

// 色テーマごとの文様（.wf-pattern を付けたときに使われる）
const THEME_PATTERNS = {
  default: "seigaiha", // 藤紫: 穏やかな波
  sakura: "shippo", // 桜: 円満
  koubai: "yagasuri", // 紅梅: 紅の矢絣
  moe: "asanoha", // 萌黄: 麻の葉（すくすく育つ）
  kiku: "kikko", // 菊: 菊花亀甲
  koori: "ichimatsu", // 氷: 張り詰めた格子
  yanagi: "seigaiha", // 柳: 水辺の波
  momiji: "uroko", // 紅葉: 鱗
  fuji: "yagasuri", // 藤: 紫の矢絣
  uguisu: "kagome", // 鶯: 籠目
  yuki: "asanoha" // 雪: 雪の結晶に似た麻の葉
};

// 文様を ::before に敷く要素。.wf-pattern / .wf-pattern-{名前} は背景全体、ほかの部品は帯として敷く
const TARGETS = [
  ".wf-pattern",
  ...PATTERNS.map(p => `.wf-pattern-${p.name}`),
  ".wf-card-obi",
  ".wf-divider--pattern"
];

function tokenBlock(name) {
  return [
    `--wf-theme-pattern-image: var(--wf-pattern-${name}-image);`,
    `--wf-theme-pattern-width: var(--wf-pattern-${name}-width);`,
    `--wf-theme-pattern-height: var(--wf-pattern-${name}-height);`,
    `--wf-theme-pattern-density: var(--wf-pattern-${name}-density);`
  ].join("\n");
}

function generateCss() {
  const built = PATTERNS.map(p => ({ ...p, ...p.build() }));
  const allPseudo = TARGETS.map(c => `${c}::before`).join(",\n");
  const hosts = TARGETS.join(", ");

  let css = `/*!
 * @component Pattern
 * @description Traditional Japanese patterns (伝統文様) for backgrounds, card bands and dividers.
 * @selector .wf-pattern, ${PATTERNS.map(p => `.wf-pattern-${p.name}`).join(", ")}
 * @variants .wf-pattern-sm, .wf-pattern-lg, .wf-card-obi, .wf-divider--pattern
 * @variables --wf-pattern-color, --wf-pattern-opacity, --wf-pattern-scale, --wf-pattern-position, --wf-theme-pattern-*, --wf-obi-height, --wf-obi-opacity, --wf-divider-pattern-height, --wf-divider-pattern-opacity
 */
/*
  このファイルは scripts/generate-patterns.js で生成している。直接編集しないこと。

  - .wf-pattern: テーマごとに決めた文様を背景に敷く（テーマを切り替えると文様も変わる）
  - .wf-pattern-{名前}: 文様を指定して背景に敷く
  - .wf-card-obi: カードの上端に文様の帯を入れる
  - .wf-divider--pattern: 文様の区切り帯
  いずれも要素の ::before を使うため、::before を使う部品（.wf-card-washi、.wf-btn-gradient など）とは併用できない。
  .wf-card-obi / .wf-divider--pattern に .wf-pattern-{名前} を足すと、帯の文様を変えられる。
*/
@layer tokens {
  :root {
`;
  for (const p of built) {
    css += `    /* ${p.label} */
    --wf-pattern-${p.name}-image: ${p.image};
    --wf-pattern-${p.name}-width: ${round(p.width)}px;
    --wf-pattern-${p.name}-height: ${round(p.height)}px;
    --wf-pattern-${p.name}-density: ${p.density ?? 1};
`;
  }
  css += `
    /* テーマの文様（既定） */
    ${tokenBlock(THEME_PATTERNS.default)}
  }
`;
  for (const [theme, name] of Object.entries(THEME_PATTERNS)) {
    if (theme === "default") continue;
    css += `
  .theme-${theme} {
    ${tokenBlock(name)}
  }
`;
  }
  css += `}

@layer components {
  /* position は :where() で詳細度を 0 にし、モーダルなど position を持つ要素の指定を優先する */
  :where(${hosts}) {
    position: relative;
    isolation: isolate;
  }

  /* 文様の型と大きさ。テーマの文様を既定とし、.wf-pattern-{名前} で上書きする */
  ${[".wf-pattern", ".wf-card-obi", ".wf-divider--pattern"].join(", ")} {
    --_wf-pattern-image: var(--wf-theme-pattern-image);
    --_wf-pattern-width: var(--wf-theme-pattern-width);
    --_wf-pattern-height: var(--wf-theme-pattern-height);
    --_wf-pattern-density: var(--wf-theme-pattern-density);
  }
`;
  for (const p of built) {
    css += `  .wf-pattern-${p.name} {
    --_wf-pattern-image: var(--wf-pattern-${p.name}-image);
    --_wf-pattern-width: var(--wf-pattern-${p.name}-width);
    --_wf-pattern-height: var(--wf-pattern-${p.name}-height);
    --_wf-pattern-density: var(--wf-pattern-${p.name}-density);
  }
`;
  }
  css += `
  ${allPseudo} {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    border-radius: inherit;
    background-color: var(--wf-pattern-color, var(--wf-color-accent));
    opacity: calc(var(--wf-pattern-opacity, ${DEFAULT_OPACITY}) * var(--_wf-pattern-density, 1));
    mask-image: var(--_wf-pattern-image);
    mask-mode: luminance;
    mask-repeat: repeat;
    mask-position: var(--wf-pattern-position, 0 0);
    mask-size:
      calc(var(--_wf-pattern-width) * var(--wf-pattern-scale, 1))
      calc(var(--_wf-pattern-height) * var(--wf-pattern-scale, 1));
  }

  /* 大きさの調整 */
  .wf-pattern-sm {
    --wf-pattern-scale: 0.6;
  }
  .wf-pattern-lg {
    --wf-pattern-scale: 1.6;
  }

  /* ヘッダー（墨色の地）では、文様を生成り色で描く */
  :where(.wf-header, .wf-header-noren) {
    --wf-pattern-color: var(--wf-header-fg);
  }

  /* 帯のカード: 上端に文様の帯を入れる */
  .wf-card-obi {
    --_wf-obi-height: var(--wf-obi-height, 0.875rem);
    background:
      linear-gradient(var(--wf-color-accent-muted) 0 0) top / 100% var(--_wf-obi-height) no-repeat,
      var(--wf-surface-base);
    padding-top: calc(var(--_wf-obi-height) + var(--wf-space-4));
  }
  .wf-card-obi::before {
    inset: 0 0 auto;
    height: var(--_wf-obi-height);
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    opacity: calc(var(--wf-obi-opacity, 0.7) * var(--_wf-pattern-density, 1));
  }

  /* 文様の区切り帯: 両端を薄くぼかす */
  .wf-divider--pattern {
    height: var(--wf-divider-pattern-height, 1.25rem);
    background: none;
    border: 0;
    margin: var(--wf-space-8) 0;
  }
  .wf-divider--pattern::before {
    opacity: calc(var(--wf-divider-pattern-opacity, 0.7) * var(--_wf-pattern-density, 1));
    mask-image:
      var(--_wf-pattern-image),
      linear-gradient(90deg, transparent, white 20%, white 80%, transparent);
    mask-repeat: repeat, no-repeat;
    mask-position:
      var(--wf-pattern-position, 0 0),
      0 0;
    mask-size:
      calc(var(--_wf-pattern-width) * var(--wf-pattern-scale, 1))
        calc(var(--_wf-pattern-height) * var(--wf-pattern-scale, 1)),
      100% 100%;
    mask-composite: intersect;
  }

  /* ハイコントラストモードでは装飾を消す */
  @media (forced-colors: active) {
    ${allPseudo} {
      display: none;
    }
  }
}
`;
  return css;
}

async function generate() {
  const css = generateCss();
  const options = (await prettier.resolveConfig(OUTPUT)) || {};
  fs.writeFileSync(OUTPUT, await prettier.format(css, { ...options, filepath: OUTPUT }), "utf8");
  console.log(`Generated: ${OUTPUT}`);
}

if (require.main === module) {
  generate().catch(error => {
    console.error(error);
    process.exit(1);
  });
}

module.exports = { generate, PATTERNS, THEME_PATTERNS, DEFAULT_OPACITY };
