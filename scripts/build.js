#!/usr/bin/env node
/**
 * wafoo-css のビルド
 *
 * 1. 配色のコントラスト検証、ユーティリティ CSS とトークン JSON の生成
 * 2. CSS を結合して dist/ に出力（core / extras / full）し、PostCSS で圧縮
 * 3. JS を dist/ に出力し、terser で圧縮
 * 4. docs/ にコピー
 *
 * 結合順は COMPONENTS の並び順。core と extras は、この並びから各自の対象を抜き出す。
 * 同じ詳細度のセレクタは後に書いたものが勝つため、並び順を変えるときは表示を確認すること。
 */

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const BIN = path.join(ROOT, "node_modules", ".bin");
const pkg = require(path.join(ROOT, "package.json"));

const LAYER_ORDER = "@layer tokens, base, components, utilities;";

// 先頭はトークンとベース。core / extras のどちらにも含める
const FOUNDATION = ["src/tokens.css", "src/themes.css", "src/base.css"];

// コンポーネントの結合順。core: true のものが wafoo-core.css に入り、残りが wafoo-extras.css に入る。
// skip: true を付けたものはどのファイルにも含めない（不要なコンポーネントを外すとき用）
const COMPONENTS = [
  { name: "container", core: true },
  { name: "buttons", core: true },
  { name: "stamp" },
  { name: "cards", core: true },
  { name: "forms", core: true },
  { name: "header" },
  { name: "steps" },
  { name: "alerts", core: true },
  { name: "table", core: true },
  { name: "modal" },
  { name: "tooltip" },
  { name: "popover" },
  { name: "dropdown" },
  { name: "navbar", core: true },
  { name: "breadcrumb", core: true },
  { name: "pagination" },
  { name: "tabs" },
  { name: "accordion" },
  { name: "offcanvas" },
  { name: "grid", core: true },
  { name: "progress" },
  { name: "spinner" },
  { name: "list-group" },
  { name: "toast" },
  { name: "message" },
  { name: "calendar" },
  { name: "schedule" },
  { name: "avatar" },
  { name: "skeleton" },
  { name: "empty" },
  { name: "divider" },
  { name: "code" },
  { name: "rating" },
  { name: "timeline" },
  { name: "sidebar" },
  { name: "carousel" },
  { name: "switch" },
  { name: "range" },
  { name: "input-group" },
  { name: "floating-label" },
  { name: "file" },
  { name: "snackbar" },
  { name: "data-table" },
  { name: "autocomplete" },
  { name: "pattern" }
];

const componentPath = c => `src/components/${c.name}.css`;
const componentFiles = filter => COMPONENTS.filter(c => !c.skip && filter(c)).map(componentPath);

const BUNDLES = [
  {
    output: "wafoo-core",
    files: [...FOUNDATION, ...componentFiles(c => c.core), "src/utilities-core.css"]
  },
  {
    output: "wafoo-extras",
    // core より先に読み込まれてもレイヤーの優先順位が逆転しないよう、先頭で順序を宣言する
    header: LAYER_ORDER,
    files: [...componentFiles(c => !c.core), "src/utilities-extras.css"]
  },
  {
    output: "wafoo",
    files: [
      ...FOUNDATION,
      ...componentFiles(() => true),
      "src/utilities-core.css",
      "src/utilities-extras.css"
    ]
  }
];

const JS_SOURCE = "src/js/wafoo-core.js";
const VERSION_PLACEHOLDER = "__WAFOO_VERSION__";
const DOCS_COPIES = ["wafoo.css", "wafoo.min.css", "wafoo.js", "wafoo.min.js"];

const abs = p => path.join(ROOT, p);
const read = p => fs.readFileSync(abs(p), "utf8");
const write = (p, content) => fs.writeFileSync(abs(p), content, "utf8");
const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, stdio: "inherit" });
const gzipKB = p => (zlib.gzipSync(fs.readFileSync(abs(p))).length / 1024).toFixed(2);

function checkSources() {
  const missing = BUNDLES.flatMap(b => b.files)
    .concat(JS_SOURCE)
    .filter(p => !fs.existsSync(abs(p)));
  const listed = new Set(COMPONENTS.map(componentPath));
  const unlisted = fs
    .readdirSync(abs("src/components"))
    .filter(f => f.endsWith(".css"))
    .map(f => `src/components/${f}`)
    .filter(p => !listed.has(p));
  if (missing.length || unlisted.length) {
    if (missing.length) console.error(`[ERROR] 見つからないファイル: ${missing.join(", ")}`);
    if (unlisted.length) {
      console.error(
        `[ERROR] scripts/build.js の COMPONENTS に登録されていないファイル: ${unlisted.join(", ")}`
      );
    }
    process.exit(1);
  }
}

function buildCss() {
  for (const bundle of BUNDLES) {
    const css = bundle.files.map(read).join("");
    const out = `dist/${bundle.output}.css`;
    write(out, bundle.header ? `${bundle.header}\n${css}` : css);
    run(path.join(BIN, "postcss"), [out, "-o", `dist/${bundle.output}.min.css`]);
    console.log(`[OK] ${out}`);
  }
}

function buildJs() {
  const js = read(JS_SOURCE);
  if (!js.includes(VERSION_PLACEHOLDER)) {
    console.error(`[ERROR] ${JS_SOURCE} に ${VERSION_PLACEHOLDER} がありません`);
    process.exit(1);
  }
  write("dist/wafoo.js", js.replaceAll(VERSION_PLACEHOLDER, pkg.version));
  run(path.join(BIN, "terser"), [
    "dist/wafoo.js",
    "-o",
    "dist/wafoo.min.js",
    "--compress",
    "--mangle"
  ]);
  console.log("[OK] dist/wafoo.js");
}

function copyToDocs() {
  for (const file of DOCS_COPIES) {
    fs.copyFileSync(abs(`dist/${file}`), abs(`docs/${file}`));
  }
  console.log("[OK] docs/ にコピーしました");
}

function main() {
  console.log(`Building wafoo-css ${pkg.version}...`);
  checkSources();

  run("node", ["scripts/check-contrast.js"]);
  run("node", ["scripts/generate-utilities.js"]);
  run("node", ["scripts/generate-patterns.js"]);
  execFileSync("node", ["scripts/generate-tokens-json.js"], { cwd: ROOT, stdio: "ignore" });

  buildCss();
  buildJs();
  copyToDocs();

  console.log("\nBuild Summary (gzipped):");
  for (const file of [
    "dist/wafoo-core.min.css",
    "dist/wafoo-extras.min.css",
    "dist/wafoo.min.css",
    "dist/wafoo.min.js"
  ]) {
    console.log(`  ${file.padEnd(26)} ${gzipKB(file)} KB`);
  }
}

main();
