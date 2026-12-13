import type { App, ComputedRef, MaybeRefOrGetter } from "vue";

export type ClassValue =
  string | number | bigint | null | boolean | undefined | Record<string, unknown> | ClassValue[];

export function cx(...args: ClassValue[]): string;

export type ButtonVariant =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "gradient"
  | "subtle";

export type BadgeVariant = "secondary" | "success" | "warning" | "danger" | "info";

export interface ButtonClassOptions {
  /** 既定は "primary"。"default" は色なしの .wf-btn */
  variant?: ButtonVariant;
  size?: "sm" | "lg";
  /** primary は .wf-btn-outline、secondary / success / warning / danger / info は .wf-btn-outline-{variant} */
  outline?: boolean;
  /** アイコンだけのボタン（.wf-btn-icon） */
  icon?: boolean;
}

export interface BadgeClassOptions {
  variant?: BadgeVariant;
}

export function buttonClasses(options?: ButtonClassOptions): string;
export function badgeClasses(options?: BadgeClassOptions): string;

export function useButtonClasses(props: MaybeRefOrGetter<ButtonClassOptions>): ComputedRef<string>;
export function useBadgeClasses(props: MaybeRefOrGetter<BadgeClassOptions>): ComputedRef<string>;
export function useCardClasses(): ComputedRef<string>;

declare const plugin: {
  install: (app: App) => void;
};

export default plugin;
