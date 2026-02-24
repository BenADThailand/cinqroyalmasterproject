"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Image source URL */
  src?: string | null;
  /** Alt text for the image */
  alt?: string;
  /** Fallback initials (e.g. "JD") */
  initials?: string;
  /** Size of the avatar */
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "size-8 text-[10px]",
  md: "size-10 text-xs",
  lg: "size-14 text-sm",
} as const;

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, src, alt = "", initials, size = "md", ...props }, ref) => {
    const [hasError, setHasError] = React.useState(false);

    /* Reset error state when src changes */
    React.useEffect(() => {
      setHasError(false);
    }, [src]);

    const showImage = src && !hasError;

    return (
      <div
        ref={ref}
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
          "bg-charcoal-100 text-charcoal-600",
          "border border-charcoal-200",
          "font-heading font-semibold uppercase tracking-wider",
          sizeMap[size],
          className
        )}
        {...props}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className="size-full object-cover"
          />
        ) : (
          <span aria-hidden="true">
            {initials
              ? initials.slice(0, 2).toUpperCase()
              : alt
                ? alt
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()
                : "?"}
          </span>
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";

export { Avatar };
