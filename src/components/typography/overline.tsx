import { type HTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/cn";

const overlineVariants = cva(
  "font-body uppercase tracking-[0.2em] leading-normal",
  {
    variants: {
      size: {
        sm: "text-[0.625rem]",
        md: "text-xs",
        lg: "text-sm",
      },
      color: {
        gold: "text-gold-500",
        default: "text-charcoal-500",
        ivory: "text-ivory",
        noir: "text-noir",
        inherit: "text-inherit",
      },
    },
    defaultVariants: {
      size: "md",
      color: "gold",
    },
  }
);

export interface OverlineProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "color">,
    VariantProps<typeof overlineVariants> {
  /** Override the rendered HTML element */
  as?: "span" | "p" | "div" | "label";
  /** Render as child element (Radix Slot) */
  asChild?: boolean;
}

const Overline = forwardRef<HTMLSpanElement, OverlineProps>(
  ({ className, size, color, as, asChild = false, ...props }, ref) => {
    const Component = asChild ? Slot : as ?? "span";

    return (
      <Component
        ref={ref as any}
        className={cn(overlineVariants({ size, color }), className)}
        {...(props as any)}
      />
    );
  }
);

Overline.displayName = "Overline";

export { Overline, overlineVariants };
