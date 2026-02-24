import { type HTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const sectionVariants = cva("w-full", {
  variants: {
    padding: {
      none: "",
      sm: "py-8 md:py-12",
      md: "py-12 md:py-16",
      lg: "py-16 md:py-24",
      xl: "py-24 md:py-32",
    },
    bg: {
      transparent: "",
      ivory: "bg-ivory",
      pearl: "bg-pearl",
      noir: "bg-noir text-ivory",
      charcoal: "bg-charcoal-900 text-ivory",
    },
  },
  defaultVariants: {
    padding: "lg",
    bg: "transparent",
  },
});

export interface SectionProps
  extends HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  /** Use a div instead of section element */
  as?: "section" | "div";
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ className, padding, bg, as: Component = "section", ...props }, ref) => {
    return (
      <Component
        ref={ref as any}
        className={cn(sectionVariants({ padding, bg }), className)}
        {...props}
      />
    );
  }
);

Section.displayName = "Section";

export { Section, sectionVariants };
