"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "font-body text-sm font-medium tracking-wide uppercase",
    "transition-all duration-200 ease-out",
    "rounded-[var(--radius-md)]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
    "disabled:pointer-events-none disabled:opacity-50",
    "cursor-pointer",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-gold-500 text-noir",
          "border border-gold-600",
          "shadow-card",
          "hover:bg-gold-600 hover:shadow-elevated hover:translate-y-[-1px]",
          "active:bg-gold-600 active:shadow-none active:translate-y-0",
          "btn-shimmer",
        ],
        secondary: [
          "bg-transparent text-charcoal-800",
          "border border-charcoal-300",
          "hover:bg-charcoal-100 hover:border-charcoal-400",
          "active:bg-charcoal-200",
        ],
        ghost: [
          "bg-transparent text-charcoal-700",
          "hover:bg-pearl hover:text-noir",
          "active:bg-charcoal-100",
          "relative after:absolute after:bottom-0 after:left-1/2 after:h-px after:w-0 after:bg-gold-500 after:-translate-x-1/2 after:transition-[width] after:duration-300 hover:after:w-full",
        ],
        destructive: [
          "bg-error text-ivory",
          "border border-error",
          "hover:bg-error/90",
          "active:bg-error/80",
        ],
      },
      size: {
        sm: "h-8 px-3 text-xs [&_svg]:size-3.5",
        md: "h-10 px-5 text-sm [&_svg]:size-4",
        lg: "h-12 px-7 text-sm [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render as child element (Radix Slot) */
  asChild?: boolean;
  /** Show loading spinner */
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, disabled, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="8"
                cy="8"
                r="6"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="2"
              />
              <path
                d="M8 2a6 6 0 0 1 6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            {children}
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
