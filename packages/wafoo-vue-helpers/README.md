# Wafoo Vue Helpers (Alpha)

Vue composables and utilities for Wafoo CSS.

## Status
**Alpha Version**: This package is currently in early development. It is not yet published to npm. Please install it locally or via git dependency for testing purposes.


## Installation

```bash
npm install wafoo-vue-helpers
```

## Usage

Vue 3.3 以上が必要です。composable には props（reactive）・ref・getter のどれでも渡せます。

### Composables

```vue
<script setup>
import { useButtonClasses } from 'wafoo-vue-helpers';

const props = defineProps(['variant', 'outline', 'size']);
const buttonClass = useButtonClasses(props);
</script>

<template>
  <button :class="buttonClass">Click Me</button>
</template>
```

### Options

- `variant`: `primary`（既定）/ `default`（色なし）/ `secondary` / `success` / `warning` / `danger` / `info` / `gradient` / `subtle`
- `outline`: アウトライン表示（primary は `.wf-btn-outline`、それ以外は `.wf-btn-outline-{variant}`）
- `size`: `sm` / `lg`
- `icon`: アイコンだけのボタン（`.wf-btn-icon`）
- Badge の `variant`: `secondary` / `success` / `warning` / `danger` / `info`（省略時は既定色）

### Utilities

```js
import { cx } from 'wafoo-vue-helpers';

const className = cx('wf-btn', isActive && 'is-active', { 'wf-btn-sm': compact });
```
