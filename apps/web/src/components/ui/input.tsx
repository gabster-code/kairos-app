import { type InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm text-ink-dim font-mono"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`bg-panel-hi border border-line rounded-md px-3 py-2 text-sm text-ink
            placeholder:text-ink-dim/50
            focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal/30
            disabled:opacity-40 disabled:pointer-events-none
            ${error ? "border-neg focus:border-neg focus:ring-neg/30" : ""}
            ${className}`}
          {...props}
        />
        {error && <span className="text-xs text-neg font-mono">{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
