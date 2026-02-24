"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

/* ─── Types ─── */

type DrawerSide = "left" | "right";

interface DrawerProps {
  /** Controlled open state */
  open?: boolean;
  /** Called when the open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Optional title displayed in the drawer header */
  title?: string;
  /** Which edge the drawer slides in from */
  side?: DrawerSide;
  /** Drawer content */
  children: React.ReactNode;
}

/* ─── Overlay ─── */

const DrawerOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-noir/50",
      "data-[state=open]:animate-in data-[state=open]:fade-in-0",
      "data-[state=closed]:animate-out data-[state=closed]:fade-out-0",
      className
    )}
    {...props}
  />
));
DrawerOverlay.displayName = "DrawerOverlay";

/* ─── Slide animations by side ─── */

const slideVariants: Record<DrawerSide, string> = {
  right: cn(
    "right-0 inset-y-0",
    "data-[state=open]:animate-in data-[state=open]:slide-in-from-right",
    "data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right"
  ),
  left: cn(
    "left-0 inset-y-0",
    "data-[state=open]:animate-in data-[state=open]:slide-in-from-left",
    "data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left"
  ),
};

/* ─── Drawer ─── */

function Drawer({ open, onOpenChange, title, side = "right", children }: DrawerProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DrawerOverlay />
        <DialogPrimitive.Content
          className={cn(
            "fixed z-50 flex flex-col",
            "h-full w-full max-w-md",
            "bg-white border-charcoal-200",
            "shadow-modal",
            "focus:outline-none",
            "duration-300 ease-out",
            side === "right" && "border-l",
            side === "left" && "border-r",
            slideVariants[side]
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-charcoal-100 px-6 py-4">
            {title ? (
              <DialogPrimitive.Title className="text-lg font-heading font-semibold text-noir tracking-tight">
                {title}
              </DialogPrimitive.Title>
            ) : (
              <DialogPrimitive.Title className="sr-only">Drawer</DialogPrimitive.Title>
            )}

            <DialogPrimitive.Close
              className={cn(
                "inline-flex items-center justify-center",
                "size-8 rounded-[var(--radius-sm)]",
                "text-charcoal-500 hover:text-noir hover:bg-pearl",
                "transition-colors duration-150",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
              )}
              aria-label="Close drawer"
            >
              <X className="size-4" />
            </DialogPrimitive.Close>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {children}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

Drawer.displayName = "Drawer";

export { Drawer };
export type { DrawerProps, DrawerSide };
