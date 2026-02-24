"use client";

import * as React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
} from "./modal";
import { Button } from "@/components/ui/button";

/* ─── Types ─── */

interface ConfirmDialogProps {
  /** Controlled open state */
  open: boolean;
  /** Called when the open state changes */
  onOpenChange: (open: boolean) => void;
  /** Dialog title */
  title: string;
  /** Dialog description / body text */
  description: string;
  /** Callback fired when the user confirms */
  onConfirm: () => void;
  /** Custom label for the confirm button */
  confirmLabel?: string;
  /** Custom label for the cancel button */
  cancelLabel?: string;
  /** When true, the confirm button uses a destructive (red) style */
  destructive?: boolean;
}

/* ─── Component ─── */

function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  onConfirm,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
}: ConfirmDialogProps) {
  const handleConfirm = React.useCallback(() => {
    onConfirm();
    onOpenChange(false);
  }, [onConfirm, onOpenChange]);

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-sm" hideClose>
        <ModalHeader>
          <ModalTitle>{title}</ModalTitle>
          <ModalDescription className="mt-1">{description}</ModalDescription>
        </ModalHeader>

        <ModalFooter>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "destructive" : "primary"}
            size="sm"
            onClick={handleConfirm}
          >
            {confirmLabel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

ConfirmDialog.displayName = "ConfirmDialog";

export { ConfirmDialog };
export type { ConfirmDialogProps };
