"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface OtpInputProps {
  /** Number of digits */
  length?: number;
  /** Callback when the full OTP is entered */
  onComplete?: (otp: string) => void;
  /** Callback for each value change */
  onChange?: (value: string) => void;
  /** Current value (controlled) */
  value?: string;
  /** Error state */
  error?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Additional class for the wrapper */
  className?: string;
  /** Auto-focus the first input on mount */
  autoFocus?: boolean;
}

const OtpInput = React.forwardRef<HTMLDivElement, OtpInputProps>(
  (
    {
      length = 6,
      onComplete,
      onChange,
      value: controlledValue,
      error,
      disabled = false,
      className,
      autoFocus = false,
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = React.useState<string[]>(
      Array(length).fill("")
    );

    const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

    /* Sync controlled value */
    React.useEffect(() => {
      if (controlledValue !== undefined) {
        const chars = controlledValue.split("").slice(0, length);
        const padded = [...chars, ...Array(length - chars.length).fill("")];
        setInternalValue(padded);
      }
    }, [controlledValue, length]);

    /* Auto-focus */
    React.useEffect(() => {
      if (autoFocus && inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    }, [autoFocus]);

    const focusInput = (index: number) => {
      const target = inputRefs.current[index];
      if (target) {
        target.focus();
        target.select();
      }
    };

    const updateValue = (newValue: string[]) => {
      setInternalValue(newValue);
      const joined = newValue.join("");
      onChange?.(joined);

      if (joined.length === length && newValue.every((v) => v !== "")) {
        onComplete?.(joined);
      }
    };

    const handleChange = (index: number, char: string) => {
      /* Allow only single digits */
      if (char && !/^\d$/.test(char)) return;

      const next = [...internalValue];
      next[index] = char;
      updateValue(next);

      /* Move to next input */
      if (char && index < length - 1) {
        focusInput(index + 1);
      }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      switch (e.key) {
        case "Backspace":
          e.preventDefault();
          if (internalValue[index]) {
            const next = [...internalValue];
            next[index] = "";
            updateValue(next);
          } else if (index > 0) {
            const next = [...internalValue];
            next[index - 1] = "";
            updateValue(next);
            focusInput(index - 1);
          }
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (index > 0) focusInput(index - 1);
          break;
        case "ArrowRight":
          e.preventDefault();
          if (index < length - 1) focusInput(index + 1);
          break;
        default:
          break;
      }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text/plain").replace(/\D/g, "").slice(0, length);
      if (!pasted) return;

      const chars = pasted.split("");
      const next = [...internalValue];
      chars.forEach((c, i) => {
        next[i] = c;
      });
      updateValue(next);

      /* Focus the input after the last pasted digit */
      const focusIdx = Math.min(chars.length, length - 1);
      focusInput(focusIdx);
    };

    return (
      <div className={cn("flex flex-col gap-2", className)} ref={ref}>
        <div
          className="flex items-center gap-2"
          role="group"
          aria-label="One-time password"
        >
          {Array.from({ length }, (_, i) => (
            <input
              key={i}
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
              type="text"
              inputMode="numeric"
              pattern="\d{1}"
              maxLength={1}
              autoComplete={i === 0 ? "one-time-code" : "off"}
              disabled={disabled}
              aria-label={`Digit ${i + 1} of ${length}`}
              aria-invalid={!!error || undefined}
              value={internalValue[i]}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={i === 0 ? handlePaste : undefined}
              onFocus={(e) => e.target.select()}
              className={cn(
                "flex size-12 items-center justify-center text-center",
                "rounded-[var(--radius-md)]",
                "bg-white text-lg font-heading font-semibold tabular-nums text-noir",
                "border border-charcoal-200",
                "transition-colors duration-150",
                "focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500",
                "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-pearl",
                error && "border-error focus:border-error focus:ring-error"
              )}
            />
          ))}
        </div>

        {error && (
          <p className="text-xs text-error" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

OtpInput.displayName = "OtpInput";

export { OtpInput };
