"use client";

import { QRCodeSVG } from "qrcode.react";
import { cn } from "@/lib/cn";

export interface PassportKeyCardProps {
  /** Full name of the member */
  memberName: string;
  /** Unique key code, e.g. CR-2026-001 */
  keyCode: string;
  /** Date the passport key was issued */
  issuedDate: string;
  /** Value encoded in the QR code — defaults to keyCode if omitted */
  qrValue?: string;
  /** Additional class names */
  className?: string;
}

/**
 * Matte-black VIP membership card with white typography and subtle
 * topographic line art. Inspired by "Real Luxury" card aesthetic.
 */
export function PassportKeyCard({
  memberName,
  keyCode,
  issuedDate,
  qrValue,
  className,
}: PassportKeyCardProps) {
  return (
    <div
      className={cn(
        "relative w-full max-w-[420px] min-w-[300px]",
        "bg-[#0D0D0D]",
        "border border-[#1F1F1F]",
        "shadow-[0_2px_8px_rgba(0,0,0,0.4),0_8px_32px_rgba(0,0,0,0.3)]",
        "overflow-hidden",
        "aspect-[1.3/1]",
        "select-none",
        className,
      )}
    >
      {/* Topographic wave line art — dark on dark */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[55%] w-full opacity-[0.07]"
        viewBox="0 0 420 140"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        {[0, 12, 24, 36, 48, 60, 72, 84, 96].map((offset) => (
          <path
            key={offset}
            d={`M0 ${100 - offset} Q60 ${70 - offset} 105 ${85 - offset} T210 ${75 - offset} T315 ${90 - offset} T420 ${70 - offset}`}
            stroke="white"
            strokeWidth="0.8"
          />
        ))}
      </svg>

      {/* Very subtle top highlight edge */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />

      <div className="relative flex h-full flex-col justify-between px-6 py-4">
        {/* Header — boxed logo + brand */}
        <div className="flex items-start justify-between">
          <p className="font-heading text-[14px] font-light tracking-[0.28em] text-white/90 sm:text-[16px]">
            Cinq Royal
            <br />
            Bangna KM 7
          </p>

          {/* Passport Key label — top right */}
          <p className="font-body text-[9px] font-light uppercase tracking-[0.3em] text-[#555]">
            Passport Key
          </p>
        </div>

        {/* Key code — centrepiece */}
        <div>
          <p className="font-body text-[19px] font-extralight tracking-[0.35em] text-white sm:text-[22px]">
            {keyCode}
          </p>
          <p className="mt-1 font-body text-[9px] font-light uppercase tracking-[0.25em] text-[#555]">
            VIP Membership Card
          </p>
        </div>

        {/* Project details — three columns with vertical dividers */}
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p className="font-body text-[9px] font-normal uppercase tracking-[0.25em] text-[#555]">
              Developer
            </p>
            <p className="mt-0.5 font-body text-[11px] font-light text-[#999]">
              Asset 5
            </p>
          </div>

          <div className="w-px self-stretch bg-[#222]" />

          <div className="min-w-0 flex-1">
            <p className="font-body text-[9px] font-normal uppercase tracking-[0.25em] text-[#555]">
              Agency
            </p>
            <p className="mt-0.5 font-body text-[11px] font-light text-[#999]">
              A.D. Advisory
            </p>
          </div>
        </div>

        {/* Footer: member info + QR */}
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="font-body text-[9px] font-normal uppercase tracking-[0.25em] text-[#555]">
              Member
            </p>
            <p className="mt-0.5 truncate font-body text-[13px] font-light tracking-[0.08em] text-white/90">
              {memberName}
            </p>

            <div className="mt-2">
              <p className="font-body text-[9px] font-normal uppercase tracking-[0.25em] text-[#555]">
                Issued
              </p>
              <p className="mt-0.5 font-body text-[11px] font-light tabular-nums text-[#777]">
                {issuedDate}
              </p>
            </div>
          </div>

          {/* QR Code — white on black, minimal border */}
          <div className="shrink-0 border border-[#2A2A2A] bg-[#0D0D0D] p-1.5">
            <QRCodeSVG
              value={qrValue ?? keyCode}
              size={44}
              level="M"
              bgColor="#0D0D0D"
              fgColor="#FFFFFF"
            />
          </div>
        </div>
      </div>

      {/* Bottom edge highlight */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#333] to-transparent" />
    </div>
  );
}
