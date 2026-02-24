import { type LabelHTMLAttributes, forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const labelVariants = cva(
  "font-body text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-60",
  {
    variants: {
      color: {
        default: "text-noir",
        muted: "text-charcoal-500",
        ivory: "text-ivory",
      },
    },
    defaultVariants: {
      color: "default",
    },
  }
);

export interface LabelProps
  extends Omit<LabelHTMLAttributes<HTMLLabelElement>, "color">,
    VariantProps<typeof labelVariants> {
  /** Show a required asterisk indicator */
  required?: boolean;
  /** Optional description shown below the label */
  description?: string;
}

const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, color, required, description, children, ...props }, ref) => {
    return (
      <div className="space-y-1">
        <label
          ref={ref}
          className={cn(labelVariants({ color }), className)}
          {...props}
        >
          {children}
          {required && (
            <span className="text-gold-500 ml-0.5" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {description && (
          <p className="text-xs text-charcoal-400 leading-normal">
            {description}
          </p>
        )}
      </div>
    );
  }
);

Label.displayName = "Label";

export { Label, labelVariants };
