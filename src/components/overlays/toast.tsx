"use client";

import * as React from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

/* ─── Types ─── */

type ToastVariant = "default" | "success" | "error" | "warning";

interface ToastData {
  id: string;
  title?: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

/* ─── Simple store (no external deps beyond React) ─── */

type ToastListener = () => void;

let toasts: ToastData[] = [];
const listeners = new Set<ToastListener>();

function notify() {
  listeners.forEach((l) => l());
}

function addToast(toast: Omit<ToastData, "id">) {
  const id = crypto.randomUUID();
  toasts = [...toasts, { id, ...toast }];
  notify();
  return id;
}

function removeToast(id: string) {
  toasts = toasts.filter((t) => t.id !== id);
  notify();
}

/** Hook to read and dispatch toasts */
function useToast() {
  const [, forceRender] = React.useState(0);

  React.useEffect(() => {
    const listener = () => forceRender((n) => n + 1);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const toast = React.useCallback(
    (data: Omit<ToastData, "id">) => addToast(data),
    []
  );

  const dismiss = React.useCallback((id: string) => removeToast(id), []);

  return {
    toasts,
    toast,
    dismiss,
  };
}

/* ─── Variant styles ─── */

const variantStyles: Record<ToastVariant, string> = {
  default: "border-charcoal-200 bg-white text-noir",
  success: "border-success/30 bg-success/5 text-success",
  error: "border-error/30 bg-error/5 text-error",
  warning: "border-warning/30 bg-warning/5 text-warning",
};

const variantAccent: Record<ToastVariant, string> = {
  default: "bg-charcoal-300",
  success: "bg-success",
  error: "bg-error",
  warning: "bg-warning",
};

/* ─── Toast ─── */

const Toast = React.forwardRef<
  React.ComponentRef<typeof ToastPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Root> & {
    variant?: ToastVariant;
  }
>(({ className, variant = "default", children, ...props }, ref) => (
  <ToastPrimitive.Root
    ref={ref}
    className={cn(
      "group pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden",
      "rounded-[var(--radius-md)] border shadow-elevated",
      "p-4 pr-8",
      "data-[state=open]:animate-in data-[state=open]:slide-in-from-top-full data-[state=open]:fade-in-0",
      "data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right-full data-[state=closed]:fade-out-0",
      "data-[swipe=cancel]:translate-x-0",
      "data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)]",
      "data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)]",
      "data-[swipe=move]:transition-none",
      variantStyles[variant],
      className
    )}
    {...props}
  >
    {/* Accent bar */}
    <span
      className={cn(
        "absolute left-0 top-0 h-full w-[3px]",
        variantAccent[variant]
      )}
      aria-hidden
    />
    <div className="flex flex-col gap-0.5 pl-1">{children}</div>
  </ToastPrimitive.Root>
));
Toast.displayName = "Toast";

/* ─── Title ─── */

const ToastTitle = React.forwardRef<
  React.ComponentRef<typeof ToastPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Title>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Title
    ref={ref}
    className={cn("text-sm font-medium", className)}
    {...props}
  />
));
ToastTitle.displayName = "ToastTitle";

/* ─── Description ─── */

const ToastDescription = React.forwardRef<
  React.ComponentRef<typeof ToastPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Description>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Description
    ref={ref}
    className={cn("text-xs opacity-80", className)}
    {...props}
  />
));
ToastDescription.displayName = "ToastDescription";

/* ─── Close ─── */

const ToastClose = React.forwardRef<
  React.ComponentRef<typeof ToastPrimitive.Close>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Close>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Close
    ref={ref}
    className={cn(
      "absolute right-2 top-2",
      "inline-flex items-center justify-center",
      "size-6 rounded-[var(--radius-sm)]",
      "text-current opacity-50 hover:opacity-100",
      "transition-opacity duration-150",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
      className
    )}
    aria-label="Dismiss"
    toast-close=""
    {...props}
  >
    <X className="size-3.5" />
  </ToastPrimitive.Close>
));
ToastClose.displayName = "ToastClose";

/* ─── Viewport ─── */

const ToastViewport = React.forwardRef<
  React.ComponentRef<typeof ToastPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof ToastPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <ToastPrimitive.Viewport
    ref={ref}
    className={cn(
      "fixed top-4 right-4 z-[100]",
      "flex flex-col gap-2",
      "w-full max-w-sm",
      "pointer-events-none",
      "[&>*]:pointer-events-auto",
      className
    )}
    {...props}
  />
));
ToastViewport.displayName = "ToastViewport";

/* ─── Provider (renders active toasts) ─── */

function ToastProvider({ children }: { children: React.ReactNode }) {
  const { toasts: activeToasts, dismiss } = useToast();

  return (
    <ToastPrimitive.Provider swipeDirection="right" duration={5000}>
      {children}

      {activeToasts.map((t) => (
        <Toast
          key={t.id}
          variant={t.variant}
          duration={t.duration}
          onOpenChange={(open) => {
            if (!open) dismiss(t.id);
          }}
        >
          {t.title && <ToastTitle>{t.title}</ToastTitle>}
          {t.description && <ToastDescription>{t.description}</ToastDescription>}
          <ToastClose />
        </Toast>
      ))}

      <ToastViewport />
    </ToastPrimitive.Provider>
  );
}

export {
  ToastProvider,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastViewport,
  useToast,
};
export type { ToastVariant, ToastData };
