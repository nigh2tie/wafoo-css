import * as React from "react";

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

export function buttonClasses(options?: ButtonClassOptions): string;
export function badgeClasses(options?: { variant?: BadgeVariant }): string;

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, ButtonClassOptions {}

export const Button: React.ForwardRefExoticComponent<
  ButtonProps & React.RefAttributes<HTMLButtonElement>
>;

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card: React.ForwardRefExoticComponent<CardProps & React.RefAttributes<HTMLDivElement>>;

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export const Badge: React.ForwardRefExoticComponent<
  BadgeProps & React.RefAttributes<HTMLSpanElement>
>;
