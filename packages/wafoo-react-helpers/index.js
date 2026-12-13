import { createElement, forwardRef } from "react";

/**
 * クラス名を条件付きで連結する（clsx と同じ受け付け方）
 * - 文字列・数値はそのまま、配列は再帰的に、オブジェクトは値が truthy なキーを採用する
 * - false / null / undefined / 空文字は無視する
 * @param  {...any} args
 * @returns {string}
 */
export function cx(...args) {
  const out = [];
  const walk = value => {
    if (!value) return;
    if (typeof value === "string" || typeof value === "number") {
      out.push(String(value));
    } else if (Array.isArray(value)) {
      value.forEach(walk);
    } else if (typeof value === "object") {
      for (const [key, enabled] of Object.entries(value)) {
        if (enabled) out.push(key);
      }
    }
  };
  args.forEach(walk);
  return out.join(" ");
}

// wafoo-css に実在するクラスだけを出力する
const OUTLINE_VARIANTS = ["secondary", "success", "warning", "danger", "info"];

/**
 * ボタンのクラス名を組み立てる
 * @param {{ variant?: string, size?: string, outline?: boolean, icon?: boolean }} options
 * @returns {string}
 */
export function buttonClasses({ variant = "primary", size, outline = false, icon = false } = {}) {
  let variantClass;
  if (outline) {
    // primary のアウトラインは .wf-btn-outline、それ以外は .wf-btn-outline-{variant}
    variantClass = OUTLINE_VARIANTS.includes(variant)
      ? `wf-btn-outline-${variant}`
      : "wf-btn-outline";
  } else if (variant && variant !== "default") {
    variantClass = `wf-btn-${variant}`;
  }
  return cx("wf-btn", variantClass, size && `wf-btn-${size}`, icon && "wf-btn-icon");
}

/**
 * バッジのクラス名を組み立てる
 * @param {{ variant?: string }} options
 * @returns {string}
 */
export function badgeClasses({ variant } = {}) {
  return cx("wf-badge", variant && `wf-badge-${variant}`);
}

/**
 * Button Component Wrapper
 */
export const Button = forwardRef(function WafooButton(
  { className, variant, size, outline, icon, type = "button", ...props },
  ref
) {
  return createElement("button", {
    ref,
    type,
    className: cx(buttonClasses({ variant, size, outline, icon }), className),
    ...props
  });
});

/**
 * Card Component Wrapper
 */
export const Card = forwardRef(function WafooCard({ className, ...props }, ref) {
  return createElement("div", { ref, className: cx("wf-card", className), ...props });
});

/**
 * Badge Component Wrapper
 */
export const Badge = forwardRef(function WafooBadge({ className, variant, ...props }, ref) {
  return createElement("span", {
    ref,
    className: cx(badgeClasses({ variant }), className),
    ...props
  });
});
