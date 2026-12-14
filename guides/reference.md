# wafoo-css リファレンス

このドキュメントは、wafoo-cssで利用可能な全てのコンポーネント、CSS変数、ユーティリティクラスの完全なリファレンスです。

**開発者向け**: より詳細なコンポーネントAPI仕様は [components.md](./components.md) を参照してください。

## 目次

- [よく使うコンポーネント](#よく使うコンポーネント)
- [CSS変数リファレンス](#css変数リファレンス)
  - [カラー](#カラー)
  - [タイポグラフィ](#タイポグラフィ)
  - [スペーシング](#スペーシング)
  - [ボーダー・シャドウ](#ボーダーシャドウ)
  - [アニメーション](#アニメーション)
  - [ブレークポイント](#ブレークポイント)
  - [コンポーネント固有](#コンポーネント固有)
- [ユーティリティクラス](#ユーティリティクラス)
- [命名規則](#命名規則)
- [アイコン](#アイコン)
- [全コンポーネント一覧](#全コンポーネント一覧)
- [アクセシビリティ](#アクセシビリティ)
- [ダークモード](#ダークモード)

---

## ダークモード

wafoo-cssは、OSの設定（`prefers-color-scheme: dark`）または手動クラス切り替えによるダークモードをサポートしています。

### 自動切り替え（デフォルト）

OSやブラウザの設定がダークモードの場合、自動的にダークテーマが適用されます。

### 手動切り替え

`theme-dark` クラス、または `data-theme="dark"` 属性を付与すると、強制的にダークモードを適用できます。逆に `theme-light` クラス、または `data-theme="light"` 属性を付与すると、OS がダークモードでもライトモードに固定できます。付与した要素以下だけが切り替わるので、ページの一部だけをダーク表示にすることもできます。Tailwind CSSの `dark` クラス運用と共存しやすい設計になっています。

色テーマ（`theme-sakura` など）もライト／ダーク両方の配色を持っているため、ダークモードと組み合わせて使えます。

```html
<!-- クラスによる切り替え -->
<body class="theme-dark">
  ...
</body>

<!-- データ属性による切り替え -->
<body data-theme="dark">
  ...
</body>

<!-- OS の設定によらずライトモードに固定 -->
<html data-theme="light">
  ...
</html>
```

---

## よく使うコンポーネント

### ボタン

#### 基本的な使用例

```html
<!-- プライマリーボタン -->
<button class="wf-btn wf-btn-primary">実行</button>

<!-- セカンダリーボタン -->
<button class="wf-btn wf-btn-secondary">キャンセル</button>

<!-- アウトラインボタン -->
<button class="wf-btn wf-btn-outline">詳細</button>

<!-- サブトルボタン -->
<button class="wf-btn wf-btn-subtle">その他</button>
```

#### サイズバリエーション

```html
<!-- 小サイズ -->
<button class="wf-btn wf-btn-primary wf-btn-sm">小</button>

<!-- 通常サイズ（デフォルト） -->
<button class="wf-btn wf-btn-primary">通常</button>

<!-- 大サイズ -->
<button class="wf-btn wf-btn-primary wf-btn-lg">大</button>
```

#### ステータスボタン

```html
<!-- 成功 -->
<button class="wf-btn wf-btn-success">保存</button>

<!-- 警告 -->
<button class="wf-btn wf-btn-warning">注意</button>

<!-- 危険な操作 -->
<button class="wf-btn wf-btn-danger">削除</button>
```

#### グラデーションボタン（和風）

```html
<button class="wf-btn wf-btn-gradient">グラデーション</button>
```

#### 読み込み中状態

```html
<button class="wf-btn wf-btn-primary is-loading" disabled>
  処理中...
</button>
```

#### 無効化

```html
<button class="wf-btn wf-btn-primary" disabled>無効</button>
```

#### アイコン付きボタン

```html
<button class="wf-btn wf-btn-primary">
  <span class="wf-icon">◆</span>
  保存
</button>
```

| クラス名 | 用途 | 使用例 |
|---------|------|--------|
| `wf-btn` | ベースボタン | `<button class="wf-btn">ボタン</button>` |
| `wf-btn-primary` | プライマリーボタン | `<button class="wf-btn wf-btn-primary">実行</button>` |
| `wf-btn-secondary` | セカンダリーボタン | `<button class="wf-btn wf-btn-secondary">キャンセル</button>` |
| `wf-btn-outline` | アウトラインボタン | `<button class="wf-btn wf-btn-outline">詳細</button>` |
| `wf-btn-subtle` | サブトルボタン | `<button class="wf-btn wf-btn-subtle">その他</button>` |
| `wf-btn-gradient` | グラデーションボタン | `<button class="wf-btn wf-btn-gradient">グラデーション</button>` |
| `wf-btn-success` | 成功ボタン | `<button class="wf-btn wf-btn-success">保存</button>` |
| `wf-btn-warning` | 警告ボタン | `<button class="wf-btn wf-btn-warning">注意</button>` |
| `wf-btn-danger` | 危険な操作 | `<button class="wf-btn wf-btn-danger">削除</button>` |
| `wf-btn-sm` | 小サイズ | `<button class="wf-btn wf-btn-sm">小</button>` |
| `wf-btn-lg` | 大サイズ | `<button class="wf-btn wf-btn-lg">大</button>` |
| `is-loading` | 読み込み中状態 | `<button class="wf-btn is-loading">処理中...</button>` |

### カード

#### 基本的な使用例

```html
<!-- 通常カード -->
<div class="wf-card">
  <h3>タイトル</h3>
  <p>本文内容</p>
</div>

<!-- 和紙風カード（四隅に飾り枠） -->
<div class="wf-card wf-card-washi">
  <h3>和紙風カード</h3>
  <p>四隅に紅梅色の飾り枠があり、和紙のような質感を表現しています。</p>
</div>

<!-- ボーダー付きカード -->
<div class="wf-card wf-card-bordered">
  <h3>ボーダー付きカード</h3>
  <p>枠線が強調されたカードです。</p>
</div>
```

#### カード内のレイアウト

```html
<div class="wf-card">
  <div class="wf-card__header">
    <h3>カードタイトル</h3>
  </div>
  <div class="wf-card__body">
    <p>カードの本文内容</p>
  </div>
  <div class="wf-card__footer">
    <button class="wf-btn wf-btn-primary">アクション</button>
  </div>
</div>
```

| クラス名 | 用途 | 使用例 |
|---------|------|--------|
| `wf-card` | ベースカード | `<div class="wf-card">コンテンツ</div>` |
| `wf-card-washi` | 和紙風カード | `<div class="wf-card wf-card-washi">和風</div>` |
| `wf-card-bordered` | ボーダー付き | `<div class="wf-card wf-card-bordered">枠線</div>` |

### フォーム

#### 基本的な入力フィールド

```html
<!-- テキスト入力（wf-label-mark で和風の◆マーカーを付けられる。マーカーは読み上げられない） -->
<label class="wf-label wf-label-mark" for="name">名前</label>
<input type="text" id="name" class="wf-input" placeholder="名前を入力">

<!-- メールアドレス -->
<label class="wf-label" for="email">メールアドレス</label>
<input type="email" id="email" class="wf-input" placeholder="name@example.com">

<!-- パスワード -->
<label class="wf-label" for="password">パスワード</label>
<input type="password" id="password" class="wf-input" placeholder="パスワードを入力">
```

#### テキストエリア

```html
<label class="wf-label" for="comment">コメント</label>
<textarea id="comment" class="wf-textarea" rows="4" placeholder="コメントを入力"></textarea>
```

#### セレクトボックス

```html
<label class="wf-label" for="country">国</label>
<select id="country" class="wf-select">
  <option value="">選択してください</option>
  <option value="jp">日本</option>
  <option value="us">アメリカ</option>
  <option value="uk">イギリス</option>
</select>
```

#### チェックボックス

```html
<label class="wf-checkbox__label">
  <input type="checkbox" class="wf-checkbox" id="agree">
  利用規約に同意する
</label>
```

#### ラジオボタン

```html
<fieldset>
  <legend>選択してください</legend>
  <label class="wf-radio__label">
    <input type="radio" name="option" class="wf-radio" value="option1">
    オプション1
  </label>
  <label class="wf-radio__label">
    <input type="radio" name="option" class="wf-radio" value="option2">
    オプション2
  </label>
</fieldset>
```

#### スイッチ

```html
<label class="wf-switch__label">
  <input type="checkbox" class="wf-switch" role="switch" id="notifications">
  通知を有効にする
</label>
```

#### エラー状態

```html
<label class="wf-label" for="email-error">メールアドレス</label>
<input 
  type="email" 
  id="email-error" 
  class="wf-input is-invalid" 
  aria-invalid="true"
  aria-describedby="email-error-message"
>
<div id="email-error-message" class="wf-alert wf-alert-danger" role="alert">
  メールアドレスの形式が正しくありません
</div>
```

#### 必須項目の表示

```html
<label class="wf-label" for="required-field">
  名前
  <span aria-label="必須項目">◆</span>
</label>
<input 
  type="text" 
  id="required-field" 
  class="wf-input" 
  required 
  aria-required="true"
>
```

| クラス名 | 用途 | 使用例 |
|---------|------|--------|
| `wf-input` | テキスト入力 | `<input type="text" class="wf-input">` |
| `wf-textarea` | テキストエリア | `<textarea class="wf-textarea"></textarea>` |
| `wf-select` | セレクトボックス | `<select class="wf-select"><option>選択</option></select>` |
| `wf-checkbox` | チェックボックス | `<input type="checkbox" class="wf-checkbox">` |
| `wf-radio` | ラジオボタン | `<input type="radio" class="wf-radio">` |
| `wf-switch` | スイッチ | `<input type="checkbox" class="wf-switch" role="switch">` |
| `wf-label` | ラベル | `<label class="wf-label">名前</label>` |
| `is-invalid` | エラー状態 | `<input class="wf-input is-invalid">` |

### アラート・トースト

| クラス名 | 用途 | 使用例 |
|---------|------|--------|
| `wf-alert` | アラートボックス | `<div class="wf-alert">お知らせ</div>` |
| `wf-alert-success` | 成功メッセージ | `<div class="wf-alert wf-alert-success">成功</div>` |
| `wf-alert-warning` | 警告メッセージ | `<div class="wf-alert wf-alert-warning">警告</div>` |
| `wf-alert-danger` | エラーメッセージ | `<div class="wf-alert wf-alert-danger">エラー</div>` |
| `wf-toast` | トースト通知 | `<div class="wf-toast">通知</div>` |
| `wf-toast-success` | 成功トースト | `<div class="wf-toast wf-toast-success">保存しました</div>` |
| `wf-toast-warning` | 警告トースト | `<div class="wf-toast wf-toast-warning">注意</div>` |
| `wf-toast-danger` | エラートースト | `<div class="wf-toast wf-toast-danger">失敗</div>` |

### ナビゲーション

| クラス名 | 用途 | 使用例 |
|---------|------|--------|
| `wf-navbar` | ナビゲーションバー | `<nav class="wf-navbar">...</nav>` |
| `wf-navbar-brand` | ブランドロゴ/タイトル | `<a class="wf-navbar-brand">wafoo</a>` |
| `wf-navbar-nav` | ナビゲーションリスト | `<ul class="wf-navbar-nav">...</ul>` |
| `wf-nav-item` | ナビゲーション項目 | `<li class="wf-nav-item">...</li>` |
| `wf-nav-link` | ナビゲーションリンク | `<a class="wf-nav-link">リンク</a>` |
| `wf-hamburger` | ハンバーガーメニュー | `<button class="wf-hamburger">...</button>` |
| `wf-hamburger__line` | ハンバーガーの線 | `<span class="wf-hamburger__line"></span>` |
| `is-active` | アクティブ状態 | `<a class="wf-nav-link is-active">現在地</a>` |

### モーダル

| クラス名 | 用途 | 使用例 |
|---------|------|--------|
| `wf-modal-overlay` | モーダルオーバーレイ | `<div class="wf-modal-overlay">...</div>` |
| `wf-modal` | モーダル本体 | `<div class="wf-modal">...</div>` |
| `wf-modal-sm` | 小サイズモーダル | `<div class="wf-modal wf-modal-sm">...</div>` |
| `wf-modal-lg` | 大サイズモーダル | `<div class="wf-modal wf-modal-lg">...</div>` |
| `wf-modal__header` | モーダルヘッダー | `<div class="wf-modal__header">...</div>` |
| `wf-modal__title` | モーダルタイトル | `<h2 class="wf-modal__title">タイトル</h2>` |
| `wf-modal__body` | モーダル本文 | `<div class="wf-modal__body">...</div>` |
| `wf-modal__footer` | モーダルフッター | `<div class="wf-modal__footer">...</div>` |
| `wf-modal__close` | 閉じるボタン | `<button class="wf-modal__close">×</button>` |
| `is-open` | 開いた状態 | `<div class="wf-modal-overlay is-open">...</div>` |

ネイティブの `<dialog>` でも使えます。`showModal()` で開くと、最前面への表示・フォーカスの閉じ込め・Esc での終了をブラウザが行います（オーバーレイ要素は不要です）。

```html
<dialog class="wf-modal" id="confirm">
  <div class="wf-modal__header"><h2 class="wf-modal__title">確認</h2></div>
  <div class="wf-modal__body">本文</div>
</dialog>
<script>document.getElementById("confirm").showModal();</script>
```

### テーブル

| クラス名 | 用途 | 使用例 |
|---------|------|--------|
| `wf-table` | ベーステーブル | `<table class="wf-table">...</table>` |
| `wf-table-striped` | ストライプテーブル | `<table class="wf-table wf-table-striped">...</table>` |
| `wf-table-bordered` | ボーダー付き | `<table class="wf-table wf-table-bordered">...</table>` |
| `wf-table-hover` | ホバー効果 | `<table class="wf-table wf-table-hover">...</table>` |

### データテーブル（ソート・フィルタ機能付き）

データテーブルは、ソート、フィルタ、ページネーション機能を持つ拡張テーブルコンポーネントです。

#### 基本的な使用例

```html
<div class="wf-data-table">
  <div class="wf-data-table__toolbar">
    <div class="wf-data-table__search">
      <input type="text" class="wf-input" placeholder="検索...">
    </div>
  </div>
  <div class="wf-data-table__wrapper">
    <table class="wf-data-table__table">
      <thead>
        <tr>
          <th>名前</th>
          <th>年齢</th>
          <th>メール</th>
        </tr>
      </thead>
      <tbody>
        <!-- JavaScript APIで動的に生成 -->
      </tbody>
    </table>
  </div>
  <div class="wf-data-table__footer">
    <div class="wf-data-table__info">1-10 / 50件</div>
  </div>
</div>
```

#### JavaScript API

```javascript
const table = WFUI.dataTable(document.querySelector('.wf-data-table'), {
  columns: [
    { key: 'name', label: '名前', sortable: true },
    { key: 'age', label: '年齢', sortable: true },
    { key: 'email', label: 'メール', filterable: true }
  ],
  data: [
    { name: '山田太郎', age: 30, email: 'yamada@example.com' },
    { name: '佐藤花子', age: 25, email: 'sato@example.com' }
  ],
  sortable: true,
  filterable: true,
  pagination: true,
  pageSize: 10,
  selectable: false
});

// メソッド
table.sort('name', 'asc'); // ソート
table.filter('山田'); // フィルタ
table.setPage(2); // ページ変更
```

### オートコンプリート

オートコンプリートは、入力時に候補を表示する入力補完コンポーネントです。

#### 基本的な使用例

```html
<div class="wf-autocomplete">
  <input type="text" class="wf-input wf-autocomplete__input" placeholder="検索...">
</div>
```

#### JavaScript API

```javascript
const autocomplete = WFUI.autocomplete(document.querySelector('.wf-autocomplete__input'), {
  source: function(query, callback) {
    // 非同期データ取得
    fetch(`/api/search?q=${query}`)
      .then(res => res.json())
      .then(data => callback(data));
  },
  minLength: 2,
  delay: 300,
  onSelect: function(item) {
    console.log('選択:', item);
  }
});

// 破棄
autocomplete.destroy();
```

### スナックバー（スタック管理）

スナックバーは、複数の通知をスタック表示する通知コンポーネントです。

#### 基本的な使用例

```javascript
// スナックバーの表示
WFUI.snackbar.show({
  message: '保存しました',
  type: 'success', // 'success' | 'warning' | 'danger' | 'info'
  duration: 3000,
  position: 'bottom-right' // 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center'
});

// すべて削除
WFUI.snackbar.clear();

// 特定の位置のスナックバーを削除
WFUI.snackbar.clear('bottom-right');
```

#### バリエーション

```javascript
// 成功メッセージ
WFUI.snackbar.show({
  message: '保存しました',
  type: 'success'
});

// 警告メッセージ
WFUI.snackbar.show({
  message: '注意が必要です',
  type: 'warning'
});

// エラーメッセージ
WFUI.snackbar.show({
  message: 'エラーが発生しました',
  type: 'danger'
});

// 情報メッセージ
WFUI.snackbar.show({
  message: '情報',
  type: 'info'
});
```

### 伝統文様

要素に `.wf-pattern` を付けると、テーマごとに決めた文様が背景に入ります。テーマを切り替えると文様も変わります。文様を指定するときは `.wf-pattern-{名前}` を使います。色はテーマのアクセント色で、ダークモードにも追従します。

#### 基本的な使用例

```html
<!-- テーマの文様 -->
<section class="wf-pattern">…</section>

<!-- 文様を指定する -->
<section class="wf-pattern-seigaiha">…</section>

<!-- 大きさを変える -->
<div class="wf-card wf-pattern-asanoha wf-pattern-lg">…</div>

<!-- 色と濃さを変える -->
<div class="wf-pattern-shippo" style="--wf-pattern-color: var(--wf-success-text); --wf-pattern-opacity: 0.1">…</div>
```

#### 部品に組み込む

```html
<!-- 上端に文様の帯が入るカード。.wf-pattern-{名前} を足すと帯の文様を変えられる -->
<div class="wf-card wf-card-obi">…</div>

<!-- 文様の区切り帯 -->
<hr class="wf-divider wf-divider--pattern" />

<!-- 墨色のヘッダーに生成り色の文様 -->
<header class="wf-header wf-pattern">…</header>
```

| クラス名 | 用途 | 使用例 |
|---------|------|--------|
| `wf-pattern` | テーマの文様を背景に敷く | `<section class="wf-pattern">` |
| `wf-pattern-{名前}` | 文様を指定して背景に敷く | `<section class="wf-pattern-asanoha">` |
| `wf-pattern-sm` / `wf-pattern-lg` | 文様の大きさ（0.6 倍 / 1.6 倍） | `<div class="wf-pattern wf-pattern-lg">` |
| `wf-card-obi` | 上端に文様の帯が入るカード | `<div class="wf-card wf-card-obi">` |
| `wf-divider--pattern` | 文様の区切り帯 | `<hr class="wf-divider wf-divider--pattern" />` |

- 文様の名前は `seigaiha`（青海波）、`asanoha`（麻の葉）、`kikko`（亀甲）、`kagome`（籠目）、`shippo`（七宝）、`yagasuri`（矢絣）、`ichimatsu`（市松）、`uroko`（鱗）です
- テーマの文様は、標準が青海波、桜が七宝、紅梅が矢絣、萌黄が麻の葉、菊が亀甲、氷が市松、柳が青海波、紅葉が鱗、藤が矢絣、鶯が籠目、雪が麻の葉です。変えるときは `--wf-theme-pattern-image` / `-width` / `-height` / `-density` の4つを、`var(--wf-pattern-{名前}-image)` などで上書きします
- 色・濃さ・大きさを変える変数は「CSS変数リファレンス」の「コンポーネント固有」を参照してください
- 既定の濃さでは、文様の上の本文・補助テキストも WCAG AA（4.5:1）を満たします。濃さを上げるときは文字の少ない場所で使ってください
- 文様は要素の `::before` に敷くため、`::before` を使う部品（`.wf-card-washi`、`.wf-btn-gradient` など）とは併用できません
- ハイコントラストモード（forced-colors）では表示しません

---

## CSS変数リファレンス

### 重なり順（z-index）

部品どうしの前後関係はトークンで決まっています。独自の要素を重ねるときもこの値を使ってください。

| トークン | 値 | 対象 |
| --- | --- | --- |
| `--wf-z-dropdown` | 1000 | ドロップダウン、オートコンプリート |
| `--wf-z-sticky` | 1100 | 追従ヘッダー |
| `--wf-z-drawer-backdrop` / `--wf-z-drawer` | 1190 / 1200 | サイドバー、モバイルのナビドロワー |
| `--wf-z-modal` | 1300 | モーダル |
| `--wf-z-popover` | 1400 | ポップオーバー |
| `--wf-z-tooltip` | 1500 | ツールチップ |
| `--wf-z-toast` | 1600 | トースト、スナックバー |

ブレークポイントは sm 600px / md 900px / lg 1200px / xl 1440px です。`--wf-breakpoint-*` は参照用で、`@media` の中では `var()` が使えないため値を直接書いてください。

### カラー

意味を持つ配色トークンは `light-dark(ライト, ダーク)` で定義されており、`color-scheme` に応じて自動で切り替わります（既定は OS 設定に追従。`data-theme="light|dark"` で固定可能）。
文字に使うトークンは背景に対して 4.5:1、枠線・フォーカスリングは 3:1 を満たすことを `npm run check:contrast` で検証しています。

#### インク（グレースケール）

```css
--wf-ink-50: #fafafa;
--wf-ink-100: #e5e5e5;
--wf-ink-200: #cccccc;
--wf-ink-300: #999999;
--wf-ink-400: #808080;
--wf-ink-500: #666666;
--wf-ink-600: #555555;
--wf-ink-700: #444444;
--wf-ink-800: #333333;
--wf-ink-900: #1f1f1f;
```

#### アクセントカラー（藤紫ベース）

```css
--wf-accent-50: #f0ecf3;
--wf-accent-100: #e2dcef;
--wf-accent-200: #cfc7e3;
--wf-accent-300: #b9afd2;
--wf-accent-400: #8f82a8;
--wf-accent-500: #6a5c7c; /* 藤紫 */
--wf-accent-600: #5e516f;
--wf-accent-700: #4f4560;
--wf-accent-800: #413a50;
--wf-accent-900: #332f41;
```

階調トークン（`--wf-ink-*` / `--wf-accent-*` / `--wf-success-*` など）はモードで変化しません。コンポーネントやアプリの配色には、下のセマンティックトークンを使ってください。

#### セマンティックカラー

```css
/* ページ・面 */
--wf-color-bg: light-dark(#e7ddd4, #121212); /* 灰桜 */
--wf-surface-base: light-dark(#ffffff, #1f1f1f);
--wf-surface-subtle: light-dark(#faf7f5, #2a2a2a);
--wf-surface-muted: light-dark(#f5f2ef, #333333);

/* 文字 */
--wf-color-text: light-dark(var(--wf-ink-900), #e5e5e5);
--wf-color-muted: light-dark(var(--wf-ink-700), #a3a3a3);

/* アクセント（文字に使える濃さ）と淡い面 */
--wf-color-accent: light-dark(var(--wf-accent-500), var(--wf-accent-300));
--wf-color-accent-fg: light-dark(#ffffff, #1f1f1f); /* アクセント色で塗った面の上の前景 */
--wf-color-accent-subtle: light-dark(var(--wf-accent-50), #29252f);
--wf-color-accent-muted: light-dark(var(--wf-accent-100), #373043);
--wf-link-color: light-dark(var(--wf-accent-600), var(--wf-accent-300));
--wf-link-color-hover: light-dark(var(--wf-accent-700), var(--wf-accent-200));

/* 枠線（strong はフォーム部品用で 3:1 以上） */
--wf-color-border: var(--wf-color-border-subtle);
--wf-color-border-subtle: light-dark(#ddd5cd, #333333);
--wf-color-border-strong: light-dark(#767676, #929292);
--wf-focus: light-dark(var(--wf-accent-700), var(--wf-accent-300));

/* プライマリー（塗りボタン・選択状態） */
--wf-primary-bg: light-dark(var(--wf-accent-700), var(--wf-accent-300));
--wf-primary-bg-hover: light-dark(var(--wf-accent-800), var(--wf-accent-200));
--wf-primary-bg-active: light-dark(var(--wf-accent-900), var(--wf-accent-100));
--wf-primary-fg: light-dark(#ffffff, #1f1f1f);
```

#### ステータスカラー

状態色はそれぞれ 4 つのトークンを持ちます。塗り（`--wf-success` など）の上には必ず対の `-fg` を、文字や細い線には `-text` を使ってください。

| 状態 | 塗り | 塗りの上の文字 `-fg` | 文字・線 `-text`（ライト / ダーク） | 半透明の背景 `-veil` |
| --- | --- | --- | --- | --- |
| success | `--wf-success`（常盤 #007b43） | #ffffff | #006436 / #3fcf8e | `--wf-success-veil` |
| warning | `--wf-warning`（杏 #f7b977） | #1f1f1f | #8f4e08 / #f8bf83 | `--wf-warning-veil` |
| danger | `--wf-danger`（茜 #b7282e） | #ffffff | #a22329 / #ec9599 | `--wf-danger-veil` |
| info | `--wf-color-info`（露草 #38a1db） | #1f1f1f | #196088 / #81c4e8 | `--wf-info-veil` |
| secondary | `--wf-color-secondary`（藍 #165e83） | #ffffff | #145a7e / #7fc0e6 | `--wf-secondary-veil` |

### タイポグラフィ

```css
/* フォントサイズ */
--wf-font-xs: 0.75rem;    /* 12px */
--wf-font-sm: 0.875rem;   /* 14px */
--wf-font-md: 1rem;       /* 16px */
--wf-font-lg: 1.125rem;   /* 18px */
--wf-font-xl: 1.25rem;    /* 20px */
--wf-font-2xl: 1.5rem;    /* 24px */

/* 行間 */
--wf-leading-tight: 1.25;
--wf-leading-normal: 1.5;
--wf-leading-relaxed: 1.75;

/* フォントウェイト */
--wf-font-normal: 400;
--wf-font-medium: 500;
--wf-font-semibold: 600;
--wf-font-bold: 700;
```

### スペーシング

```css
--wf-space-0: 0;
--wf-space-1: 0.25rem;   /* 4px */
--wf-space-2: 0.5rem;    /* 8px */
--wf-space-3: 0.75rem;   /* 12px */
--wf-space-4: 1rem;      /* 16px */
--wf-space-5: 1.25rem;   /* 20px */
--wf-space-6: 1.5rem;    /* 24px */
--wf-space-8: 2rem;      /* 32px */
--wf-space-10: 2.5rem;   /* 40px */
--wf-space-12: 3rem;     /* 48px */
--wf-space-16: 4rem;     /* 64px */
```

### ボーダー・シャドウ

```css
/* ボーダー半径 */
--wf-radius-sm: 0.25rem;  /* 4px */
--wf-radius-md: 0.375rem; /* 6px */
--wf-radius-lg: 0.5rem;   /* 8px */
--wf-radius-xl: 0.75rem;  /* 12px */
--wf-radius-full: 9999px;

/* シャドウ */
--wf-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--wf-shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
--wf-shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
--wf-shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1);
```

### アニメーション

```css
/* トランジション時間 */
--wf-transition-fast: 150ms;
--wf-transition-base: 200ms;
--wf-transition-slow: 300ms;

/* イージング */
--wf-ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--wf-ease-out: cubic-bezier(0, 0, 0.2, 1);
```

### ブレークポイント

```css
--wf-breakpoint-sm: 600px;
--wf-breakpoint-md: 900px;
--wf-breakpoint-lg: 1200px;
```

### コンポーネント固有

```css
/* ボタン */
--wf-btn-py-sm: var(--wf-space-1);
--wf-btn-px-sm: var(--wf-space-2);
--wf-btn-py-md: var(--wf-space-2);
--wf-btn-px-md: var(--wf-space-4);
--wf-btn-py-lg: var(--wf-space-3);
--wf-btn-px-lg: var(--wf-space-6);

/* アイコン */
--wf-icon-xs: 0.75rem;
--wf-icon-sm: 1rem;
--wf-icon-md: 1.25rem;
--wf-icon-lg: 1.5rem;

/* 判子（スタンプ） */
--wf-stamp-color: #c41e3a;
--wf-stamp-size: 64px;
--wf-stamp-border: 3px;

/* 伝統文様（:root では定義せず、文様を付けた要素や親要素で指定する。値は既定値。obi は帯のカード、divider-pattern は区切り帯） */
--wf-pattern-color: var(--wf-color-accent);
--wf-pattern-opacity: 0.2;
--wf-pattern-scale: 1;
--wf-pattern-position: 0 0;
--wf-obi-height: 0.875rem;
--wf-obi-opacity: 0.7;
--wf-divider-pattern-height: 1.25rem;
--wf-divider-pattern-opacity: 0.7;
```

---

## ユーティリティクラス

### スペーシング

| クラス名 | 用途 | 値 |
|---------|------|-----|
| `wf-mt-0` ~ `wf-mt-8` | マージントップ | 0 ~ 2rem |
| `wf-mb-0` ~ `wf-mb-8` | マージンボトム | 0 ~ 2rem |
| `wf-ml-0` ~ `wf-ml-8` | マージンレフト | 0 ~ 2rem |
| `wf-mr-0` ~ `wf-mr-8` | マージンライト | 0 ~ 2rem |
| `wf-pt-0` ~ `wf-pt-8` | パディングトップ | 0 ~ 2rem |
| `wf-pb-0` ~ `wf-pb-8` | パディングボトム | 0 ~ 2rem |
| `wf-pl-0` ~ `wf-pl-8` | パディングレフト | 0 ~ 2rem |
| `wf-pr-0` ~ `wf-pr-8` | パディングライト | 0 ~ 2rem |

### テキスト

| クラス名 | 用途 |
|---------|------|
| `wf-text-left` | 左揃え |
| `wf-text-center` | 中央揃え |
| `wf-text-right` | 右揃え |
| `wf-text-sm` | 小さいテキスト |
| `wf-text-lg` | 大きいテキスト |
| `wf-text-bold` | 太字 |
| `wf-text-muted` | 薄いテキスト |

### 表示

| クラス名 | 用途 |
|---------|------|
| `wf-hidden` | 非表示 |
| `wf-block` | ブロック表示 |
| `wf-inline-block` | インラインブロック |
| `wf-flex` | フレックス表示 |
| `wf-grid` | グリッド表示 |

### アクセシビリティ

| クラス名 | 用途 |
|---------|------|
| `wf-sr-only` | スクリーンリーダー専用（視覚的に非表示） |

---

## 命名規則

wafoo-cssは、Tailwind CSSの命名規則を採用していますが、すべてのクラス名に `wf-` プレフィックスを付けます。

### 基本原則

1. **`wf-` プレフィックス**: すべてのクラス名は `wf-` で始まります
2. **Tailwind風の命名**: Tailwind CSSの命名規則を採用
3. **セマンティックなカラー**: 具体的な色名ではなく、セマンティックな名前を使用（テーマ変数ベース）

### クイックリファレンス

#### スペーシング

```html
<!-- マージン -->
<div class="wf-mt-4">マージントップ 16px</div>
<div class="wf-mx-2">左右マージン 8px</div>

<!-- パディング -->
<div class="wf-p-4">パディング 16px</div>
<div class="wf-px-2 wf-py-4">左右8px、上下16px</div>

<!-- ギャップ -->
<div class="wf-flex wf-gap-4">ギャップ 16px</div>
```

#### ディスプレイ

```html
<div class="wf-flex wf-items-center wf-justify-between">フレックスレイアウト</div>
<div class="wf-grid wf-grid-cols-3 wf-gap-4">3列グリッド</div>
<div class="wf-hidden">非表示</div>
```

#### カラー（テーマ変数ベース）

```html
<!-- テキスト色 -->
<p class="wf-text-accent">アクセント色</p>
<p class="wf-text-primary">プライマリ色</p>
<p class="wf-text-muted">ミュート色</p>

<!-- 背景色 -->
<div class="wf-bg-primary">プライマリ背景</div>
<div class="wf-bg-surface">サーフェス背景</div>

<!-- ボーダー色 -->
<div class="wf-border-accent">アクセントボーダー</div>
```

#### シャドウ

```html
<div class="wf-card wf-shadow-md">シャドウ付きカード</div>
```

#### レスポンシブ

```html
<!-- モバイルでは非表示、デスクトップでは表示 -->
<div class="wf-hidden wf-md-flex">デスクトップのみ表示</div>

<!-- モバイルでは中央揃え、デスクトップでは左揃え -->
<p class="wf-text-center wf-md-text-left">レスポンシブテキスト</p>
```

### Tailwind互換性

wafoo-cssは、Tailwind CSSの命名規則を採用していますが、`wf-` プレフィックスを付ける必要があります。

| Tailwind | wafoo-css |
|----------|-----------|
| `flex` | `wf-flex` |
| `items-center` | `wf-items-center` |
| `justify-between` | `wf-justify-between` |
| `gap-4` | `wf-gap-4` |
| `p-6` | `wf-p-6` |
| `mt-4` | `wf-mt-4` |
| `text-center` | `wf-text-center` |
| `bg-white` | `wf-bg-surface` |
| `shadow-md` | `wf-shadow-md` |

### 詳細な命名規則

完全な命名規則のリファレンスは、[CONTRIBUTING.md の CSS命名規則](../CONTRIBUTING.md#css命名規則)を参照してください。

---

## アイコン

- 配置: `src/icons/` に24pxグリッドのSVGを配置。`fill="currentColor"` なので親要素の文字色に追従します。`width`/`height` は付いたままでも動作しますが、CSS側でサイズ統一したい場合は削除して `viewBox` のみにします。
- 使い方（インライン例）:
  ```html
  <span class="wf-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <!-- 例: src/icons/add.svg のパス -->
      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
    </svg>
  </span>
  ```
  `.wf-icon` などで `width`/`height` を指定すると各サイズを統一できます。
- 注意点: セマンティックな意味を持つ場合は `aria-label` を付与。装飾のみなら `aria-hidden="true"` にします。よく使うアイコンに絞るとファイルサイズ増を抑えられます。必要に応じて `npx svgo src/icons/*.svg` で最適化してください。

---

## 全コンポーネント一覧

### レイアウト

1. **コンテナ** (`.wf-container`) - コンテンツ幅制限
2. **グリッド** (`.wf-grid`) - CSS Grid レイアウト
3. **スタック** (`.wf-stack`) - 垂直スタック

### ナビゲーション

4. **ナビバー** (`.wf-navbar`) - ナビゲーションバー
5. **ハンバーガーメニュー** (`.wf-hamburger`) - モバイルメニュー
6. **暖簾ヘッダー** (`.wf-noren`) - 和風ヘッダー
7. **ブレッドクラム** (`.wf-breadcrumb`) - パンくずリスト
8. **ステップ** (`.wf-steps`) - 進捗ステップ
9. **タブ** (`.wf-tablist`, `.wf-tab`) - タブナビゲーション

### コンテンツ

10. **カード** (`.wf-card`) - コンテンツカード
11. **和紙カード** (`.wf-card-washi`) - 和紙風カード
12. **アコーディオン** (`.wf-accordion`) - 折りたたみコンテンツ
13. **判子（スタンプ）** (`.wf-stamp`) - 和風スタンプ

### フォーム

14. **入力フィールド** (`.wf-input`) - テキスト入力
15. **テキストエリア** (`.wf-textarea`) - 複数行入力
16. **セレクト** (`.wf-select`) - ドロップダウン選択
17. **チェックボックス** (`.wf-checkbox`) - チェックボックス
18. **ラジオボタン** (`.wf-radio`) - ラジオボタン
19. **スイッチ** (`.wf-switch`) - トグルスイッチ
20. **ラベル** (`.wf-label`) - フォームラベル
21. **フォームグループ** (`.wf-form-group`) - フォーム要素グループ
22. **オートコンプリート** (`.wf-autocomplete`) - 入力補完

### ボタン・インタラクション

23. **ボタン** (`.wf-btn`) - ボタン各種
24. **ボタングループ** (`.wf-btn-group`) - ボタンのグループ化
25. **バッジ** (`.wf-badge`) - バッジ・ラベル

### フィードバック

26. **アラート** (`.wf-alert`) - アラートメッセージ
27. **トースト** (`.wf-toast`) - トースト通知
28. **スナックバー** (`.wf-snackbar`) - スタック管理通知
29. **モーダル** (`.wf-modal`) - モーダルダイアログ
30. **オフキャンバス** (`.wf-offcanvas`) - サイドパネル
31. **ツールチップ** (`.wf-tooltip`) - ツールチップ
32. **ポップオーバー** (`.wf-popover`) - ポップオーバー

### データ表示

33. **テーブル** (`.wf-table`) - データテーブル
34. **データテーブル** (`.wf-data-table`) - ソート・フィルタ機能付きテーブル
35. **リスト** (`.wf-list`) - リスト表示
36. **スケジュール** (`.wf-schedule`) - スケジュール表示
37. **カレンダー** (`.wf-calendar`) - カレンダー表示

### その他

38. **ドロップダウン** (`.wf-dropdown`) - ドロップダウンメニュー
39. **ディバイダー** (`.wf-divider`) - 区切り線
40. **スピナー** (`.wf-spinner`) - ローディングスピナー
41. **伝統文様** (`.wf-pattern`, `.wf-pattern-*`) - 背景・帯・区切りの文様

---

## テーマ

wafoo-cssには10種類の和風カラーテーマが用意されています。

| クラス名 | テーマ名 | 由来 |
|---------|---------|------|
| `theme-sakura` | 桜 | 春の桜色 |
| `theme-koubai` | 紅梅 | 紅梅の花色 |
| `theme-moe` | 萌黄 | 春の新芽色 |
| `theme-kiku` | 菊 | 菊の花色 |
| `theme-koori` | 氷 | 氷の透明感 |
| `theme-yanagi` | 柳 | 柳の葉色 |
| `theme-momiji` | 紅葉 | 秋の紅葉色 |
| `theme-fuji` | 藤 | 藤の花色 |
| `theme-uguisu` | 鶯 | 鶯の羽色 |
| `theme-yuki` | 雪 | 雪の白さ |

使用方法：

```html
<body class="theme-sakura">
  <!-- コンテンツ -->
</body>
```

---

## アクセシビリティ

wafoo-cssは、WCAG 2.1 Level AA準拠を目標としています。アクセシブルなWebアプリケーションを構築するためのガイドを用意しています。

### アクセシビリティガイド

詳細なアクセシビリティガイドは、[accessibility.md](./accessibility.md)を参照してください。

ガイドには以下の内容が含まれています：

- **基本原則**: WCAG 2.1準拠のための原則
- **ARIA属性の使い方**: `role`, `aria-label`, `aria-expanded`などの適切な使用
- **キーボードナビゲーション**: Tabキー、Escキー、矢印キーなどの操作
- **コンポーネント別のアクセシビリティ**: モーダル、タブ、ドロップダウンなどの実装例
- **テスト方法**: キーボード操作テスト、スクリーンリーダーテスト、コントラスト比の確認

### 主要なポイント

1. **セマンティックHTMLを使用**: `<button>`, `<nav>`, `<dialog>`などの適切な要素を使用
2. **ARIA属性を適切に使用**: `role`, `aria-label`, `aria-expanded`などを適切に設定
3. **キーボード操作をサポート**: すべての機能がキーボードで操作可能にする
4. **フォーカス管理**: モーダルなどのフォーカストラップを実装
5. **コントラスト比を確保**: テキストと背景のコントラスト比が4.5:1以上

### クイックリファレンス

#### モーダル

```html
<div id="modal-1" class="wf-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>
  <div class="wf-modal">
    <div class="wf-modal__header">
      <h2 id="modal-title">モーダルタイトル</h2>
      <button class="wf-modal__close" aria-label="閉じる">×</button>
    </div>
    <div class="wf-modal__body">モーダルの内容</div>
  </div>
</div>
```

#### タブ

```html
<div class="wf-tabs" data-wf-tabs>
  <div class="wf-tablist" role="tablist" aria-label="タブナビゲーション">
    <button class="wf-tab" role="tab" aria-selected="true" aria-controls="panel-1" id="tab-1">
      タブ1
    </button>
    <button class="wf-tab" role="tab" aria-selected="false" aria-controls="panel-2" id="tab-2">
      タブ2
    </button>
  </div>
  <div class="wf-tabpanel" role="tabpanel" id="panel-1" aria-labelledby="tab-1">
    パネル1の内容
  </div>
  <div class="wf-tabpanel" role="tabpanel" id="panel-2" aria-labelledby="tab-2" hidden>
    パネル2の内容
  </div>
</div>
```

#### フォーム

```html
<label class="wf-label" for="email">メールアドレス</label>
<input 
  type="email" 
  id="email" 
  class="wf-input" 
  aria-required="true"
  aria-describedby="email-help"
  required
>
<div id="email-help" class="wf-text-muted">メールアドレスを入力してください</div>
```

---

## 詳細ドキュメント

より詳しい使用方法やサンプルコードは、以下をご覧ください：

- [メインドキュメント (README.md)](../README.md)
- [ブラウザ版リファレンス (docs/reference.html)](https://nigh2tie.github.io/wafoo-css/reference.html)
- [アクセシビリティガイド (accessibility.md)](./accessibility.md)
- [デモサイト (docs/index.html)](https://nigh2tie.github.io/wafoo-css/)

---

## ライセンス

MIT License
