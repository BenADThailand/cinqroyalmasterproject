"use client";

import { useState, useEffect, useRef } from "react";
import { toPng } from "html-to-image";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { useSession } from "next-auth/react";
import { StepIndicator } from "@/components/navigation/step-indicator";
import { PassportKeyCard } from "@/components/special/passport-key-card";
import { Button } from "@/components/ui/button";

const REGISTER_STEPS = [
  "Role",
  "Details",
  "PIN",
  "Your Card",
];

const REFERRAL_STEPS = [
  "Details",
  "PIN",
  "Your Card",
];

interface PassportKeyData {
  keyCode: string;
  fullName: string;
  qrValue: string;
  issuedAt: string;
}

export default function RegisterPassportKeyPage() {
  const t = useTranslations("auth.register");
  const router = useRouter();
  const { data: session } = useSession();

  // Check if user came through referral flow (session role would be BUYER with referral)
  // Since store was cleared after registration, we check the session role
  const role = (session?.user as { role?: string } | undefined)?.role;
  // We default to full steps since store was cleared; in practice the user just sees all complete
  const isReferral = role === "BUYER";

  const cardRef = useRef<HTMLDivElement>(null);
  const [passportKey, setPassportKey] = useState<PassportKeyData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchPassportKey() {
      const userId = (session?.user as { id?: string })?.id;
      if (!userId) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch(`/api/passport-key/${userId}`);
        if (res.ok) {
          const data = await res.json();
          setPassportKey({
            keyCode: data.keyCode,
            fullName: data.fullName,
            qrValue: data.qrValue,
            issuedAt: data.issuedAt,
          });
        }
      } catch {
        // Failed to fetch — will show fallback
      } finally {
        setIsLoading(false);
      }
    }

    fetchPassportKey();
  }, [session]);

  async function handleDownloadQr() {
    if (!cardRef.current) return;
    const dataUrl = await toPng(cardRef.current, { pixelRatio: 2 });
    const link = document.createElement("a");
    link.download = `${passportKey?.keyCode ?? "passport-key"}-card.png`;
    link.href = dataUrl;
    link.click();
  }

  function handleEnterPortal() {
    router.push("/portal/dashboard" as never);
  }

  // Use shorter steps for referral-based BUYER registrations, full steps otherwise
  const steps = isReferral ? REFERRAL_STEPS : REGISTER_STEPS;
  const currentStep = steps.length; // All complete

  return (
    <div className="flex w-full flex-col items-center gap-10">
      {/* Step indicator — all steps completed */}
      <StepIndicator
        steps={steps}
        currentStep={currentStep}
        className="max-w-md"
      />

      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold text-gold-500">
          {t("step5.title")}
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-400">
          {t("step5.description")}
        </p>
      </div>

      {/* Passport Key Card */}
      <div className="flex w-full justify-center">
        {isLoading ? (
          <div className="flex h-48 items-center justify-center">
            <p className="font-body text-sm text-charcoal-400">Loading...</p>
          </div>
        ) : (
          <div ref={cardRef} className="inline-block">
            <PassportKeyCard
              keyCode={passportKey?.keyCode ?? "CR-2026-001"}
              memberName={passportKey?.fullName ?? session?.user?.name ?? "Member"}
              qrValue={passportKey?.qrValue ?? `${window.location.origin}/en/card/CR-2026-001`}
              issuedDate={passportKey?.issuedAt ? new Date(passportKey.issuedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
            />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex w-full flex-col items-center gap-4">
        <Button
          variant="secondary"
          size="lg"
          className="w-full max-w-xs"
          onClick={handleDownloadQr}
        >
          {t("step5.downloadQr")}
        </Button>
        <Button
          variant="primary"
          size="lg"
          className="w-full max-w-xs"
          onClick={handleEnterPortal}
        >
          {t("step5.enterPortal")}
        </Button>
      </div>
    </div>
  );
}
