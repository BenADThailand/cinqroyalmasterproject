import { type HTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/cn";

const textVariants = cva("font-body", {
  variants: {
    size: {
      lg: "text-lg leading-relaxed",
      md: "text-base leading-relaxed",
      sm: "text-sm leading-normal",
      xs: "text-xs leading-normal",
    },
    color: {
      default: "text-noir",
      muted: "text-charcoal-500",
      gold: "text-gold-500",
      ivory: "text-ivory",
      error: "text-error",
      inherit: "text-inherit",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    size: "md",
    color: "default",
    weight: "normal",
  },
});

type TextElement = "p" | "span" | "div" | "label" | "strong" | "em";

export interface TextProps
  extends Omit<HTMLAttributes<HTMLParagraphElement>, "color">,
    VariantProps<typeof textVariants> {
  /** Override the rendered HTML element */
  as?: TextElement;
  /** Render as child element (Radix Slot) */
  asChild?: boolean;
}

const Text = forwardRef<HTMLParagraphElement, TextProps>(
  ({ className, size, color, weight, as, asChild = false, ...props }, ref) => {
    const Component = asChild ? Slot : as ?? "p";

    return (
      <Component
        ref={ref as any}
        className={cn(textVariants({ size, color, weight }), className)}
        {...(props as any)}
      />
    );
  }
);

Text.displayName = "Text";

export { Text, textVariants };
