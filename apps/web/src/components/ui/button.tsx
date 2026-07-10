import { type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-signal text-bg hover:bg-signal/90 active:bg-signal/80",
  secondary:
    "bg-panel-hi text-ink border border-line hover:bg-panel-hi/80 active:bg-panel-hi/60",
  ghost:
    "text-ink-dim hover:text-ink hover:bg-panel-hi active:bg-panel-hi/60",
  danger:
    "bg-neg/10 text-neg border border-neg/30 hover:bg-neg/20 active:bg-neg/30",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", ...props }, ref) => (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center rounded-md font-medium transition-colors
        disabled:opacity-40 disabled:pointer-events-none
        focus-visible:outline-2 focus-visible:outline-signal focus-visible:outline-offset-2
        ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    />
  )
);

Button.displayName = "Button";
