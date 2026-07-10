import { type HTMLAttributes, forwardRef } from "react";

type BadgeVariant = "default" | "signal" | "pos" | "neg" | "dim";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-panel-hi text-ink border-line",
  signal: "bg-signal/10 text-signal border-signal/30",
  pos: "bg-pos/10 text-pos border-pos/30",
  neg: "bg-neg/10 text-neg border-neg/30",
  dim: "bg-panel text-ink-dim border-line",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "default", className = "", ...props }, ref) => (
    <span
      ref={ref}
      className={`inline-flex items-center px-2 py-0.5 text-xs font-mono rounded border
        ${variantStyles[variant]} ${className}`}
      {...props}
    />
  )
);

Badge.displayName = "Badge";
