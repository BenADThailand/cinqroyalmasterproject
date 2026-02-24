import { type HTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/cn";

const headingVariants = cva("font-heading font-bold leading-tight tracking-tight", {
  variants: {
    size: {
      "display-xl": "text-[4rem] leading-[1.1]",
      "display-lg": "text-[3.25rem] leading-[1.1]",
      "display": "text-[2.75rem] leading-[1.15]",
      h1: "text-[2.25rem] leading-[1.2]",
      h2: "text-[1.875rem] leading-[1.25]",
      h3: "text-[1.5rem] leading-[1.3]",
      h4: "text-[1.25rem] leading-[1.35]",
      h5: "text-[1.125rem] leading-[1.4]",
      h6: "text-[1rem] leading-[1.4]",
    },
    color: {
      default: "text-noir",
      ivory: "text-ivory",
      gold: "text-gold-500",
      muted: "text-charcoal-500",
      inherit: "text-inherit",
    },
  },
  defaultVariants: {
    size: "h2",
    color: "default",
  },
});

type HeadingElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";

const sizeToElement: Record<string, HeadingElement> = {
  "display-xl": "h1",
  "display-lg": "h1",
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
};

export interface HeadingProps
  extends Omit<HTMLAttributes<HTMLHeadingElement>, "color">,
    VariantProps<typeof headingVariants> {
  /** Override the rendered HTML element */
  as?: HeadingElement;
  /** Render as child element (Radix Slot) */
  asChild?: boolean;
}

const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, size, color, as, asChild = false, ...props }, ref) => {
    const Component = asChild ? Slot : as ?? sizeToElement[size ?? "h2"] ?? "h2";

    return (
      <Component
        ref={ref as any}
        className={cn(headingVariants({ size, color }), className)}
        {...(props as any)}
      />
    );
  }
);

Heading.displayName = "Heading";

export { Heading, headingVariants };
