# Wafoo React Helpers (Alpha)

React component wrappers and utilities for Wafoo CSS.

## Status
**Alpha Version**: This package is currently in early development. It is not yet published to npm. Please install it locally or via git dependency for testing purposes.


## Installation

```bash
npm install wafoo-react-helpers
```

## Usage

React 16.8 以上が必要です。`Button` の `type` は既定で `"button"` です（フォーム内で送信ボタンにするときは `type="submit"` を指定してください）。

### Components

```jsx
import { Button, Card, Badge } from 'wafoo-react-helpers';

function App() {
  return (
    <Card>
      <Button variant="primary">Click Me</Button>
      <Badge variant="success">New</Badge>
    </Card>
  );
}
```

### Options

- `variant`: `primary`（既定）/ `default`（色なし）/ `secondary` / `success` / `warning` / `danger` / `info` / `gradient` / `subtle`
- `outline`: アウトライン表示（primary は `.wf-btn-outline`、それ以外は `.wf-btn-outline-{variant}`）
- `size`: `sm` / `lg`
- `icon`: アイコンだけのボタン（`.wf-btn-icon`）
- Badge の `variant`: `secondary` / `success` / `warning` / `danger` / `info`（省略時は既定色）

### Utilities

```jsx
import { cx } from 'wafoo-react-helpers';

const className = cx('wf-btn', isActive && 'is-active', { 'wf-btn-sm': compact });
```
