"use client";

import * as React from "react";
import { Upload, X, FileText } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FileUploadProps {
  /** Accepted MIME types (e.g. "image/*,.pdf") */
  accept?: string;
  /** Allow multiple files */
  multiple?: boolean;
  /** Max file size in bytes */
  maxSize?: number;
  /** Callback when files are selected */
  onFilesSelected?: (files: File[]) => void;
  /** Error message */
  error?: string;
  /** Helper text below the icon */
  helperText?: string;
  /** Label text */
  label?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Additional class for the wrapper */
  className?: string;
}

const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
  (
    {
      accept,
      multiple = false,
      maxSize,
      onFilesSelected,
      error,
      helperText = "Drag and drop files here, or click to browse",
      label,
      disabled = false,
      className,
    },
    ref
  ) => {
    const [isDragging, setIsDragging] = React.useState(false);
    const [files, setFiles] = React.useState<File[]>([]);
    const [sizeError, setSizeError] = React.useState<string | null>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const dragCounter = React.useRef(0);

    const validateAndSetFiles = (incoming: File[]) => {
      setSizeError(null);

      if (maxSize) {
        const oversized = incoming.filter((f) => f.size > maxSize);
        if (oversized.length > 0) {
          const limitMB = (maxSize / (1024 * 1024)).toFixed(1);
          setSizeError(`File size must be under ${limitMB} MB`);
          return;
        }
      }

      const accepted = multiple ? incoming : incoming.slice(0, 1);
      setFiles(accepted);
      onFilesSelected?.(accepted);
    };

    const handleDragEnter = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter.current += 1;
      if (dragCounter.current === 1) {
        setIsDragging(true);
      }
    };

    const handleDragLeave = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dragCounter.current -= 1;
      if (dragCounter.current === 0) {
        setIsDragging(false);
      }
    };

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      dragCounter.current = 0;

      if (disabled) return;

      const dropped = Array.from(e.dataTransfer.files);
      if (dropped.length > 0) {
        validateAndSetFiles(dropped);
      }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const selected = Array.from(e.target.files || []);
      if (selected.length > 0) {
        validateAndSetFiles(selected);
      }
      /* Reset so re-selecting the same file triggers onChange */
      e.target.value = "";
    };

    const removeFile = (index: number) => {
      const next = files.filter((_, i) => i !== index);
      setFiles(next);
      onFilesSelected?.(next);
    };

    const openFileDialog = () => {
      if (!disabled) {
        inputRef.current?.click();
      }
    };

    const formatSize = (bytes: number) => {
      if (bytes < 1024) return `${bytes} B`;
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    const displayError = error || sizeError;

    return (
      <div className={cn("flex flex-col gap-1.5", className)} ref={ref}>
        {label && (
          <span className="text-xs font-medium uppercase tracking-wider text-charcoal-600">
            {label}
          </span>
        )}

        {/* Drop zone */}
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-label="Upload files"
          aria-disabled={disabled || undefined}
          onClick={openFileDialog}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openFileDialog();
            }
          }}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={cn(
            "relative flex flex-col items-center justify-center gap-3 p-8",
            "rounded-[var(--radius-md)]",
            "border border-dashed border-charcoal-300",
            "bg-ivory",
            "cursor-pointer",
            "transition-all duration-200",
            "hover:border-charcoal-400 hover:bg-pearl/50",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
            isDragging && "border-gold-500 bg-gold-200/10",
            displayError && "border-error",
            disabled && "pointer-events-none opacity-50 cursor-not-allowed"
          )}
        >
          <div
            className={cn(
              "flex size-10 items-center justify-center",
              "rounded-full bg-pearl",
              "text-charcoal-500",
              isDragging && "text-gold-600 bg-gold-200/30"
            )}
          >
            <Upload className="size-5" />
          </div>

          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-sm text-charcoal-700">
              {isDragging ? "Drop files here" : helperText}
            </p>
            {accept && (
              <p className="text-xs text-charcoal-400">
                Accepted: {accept}
              </p>
            )}
            {maxSize && (
              <p className="text-xs text-charcoal-400">
                Max size: {formatSize(maxSize)}
              </p>
            )}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            onChange={handleInputChange}
            className="sr-only"
            tabIndex={-1}
            disabled={disabled}
          />
        </div>

        {/* Error */}
        {displayError && (
          <p className="text-xs text-error" role="alert">
            {displayError}
          </p>
        )}

        {/* File list */}
        {files.length > 0 && (
          <ul className="flex flex-col gap-1.5 mt-1">
            {files.map((file, i) => (
              <li
                key={`${file.name}-${file.size}-${i}`}
                className={cn(
                  "flex items-center gap-2 px-3 py-2",
                  "rounded-[var(--radius-md)]",
                  "bg-pearl border border-charcoal-200",
                  "text-sm text-noir"
                )}
              >
                <FileText className="size-4 shrink-0 text-charcoal-500" />
                <span className="flex-1 truncate">{file.name}</span>
                <span className="shrink-0 text-xs text-charcoal-400 tabular-nums">
                  {formatSize(file.size)}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(i);
                  }}
                  className={cn(
                    "shrink-0 p-0.5 rounded-[var(--radius-sm)]",
                    "text-charcoal-400 hover:text-error hover:bg-error/10",
                    "transition-colors duration-150"
                  )}
                  aria-label={`Remove ${file.name}`}
                >
                  <X className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);

FileUpload.displayName = "FileUpload";

export { FileUpload };
