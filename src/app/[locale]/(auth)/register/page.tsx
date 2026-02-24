"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { useSearchParams } from "next/navigation";
import { StepIndicator } from "@/components/navigation/step-indicator";
import { RoleSelector, type RegistrationRole } from "@/components/special/role-selector";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/hooks/use-auth";

const REGISTER_STEPS = [
  "Role",
  "Details",
  "PIN",
  "Your Card",
];

export default function RegisterRolePage() {
  const t = useTranslations("auth.register");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const searchParams = useSearchParams();

  const { setRegistrationData } = useAuthStore();
  const [selectedRole, setSelectedRole] = useState<RegistrationRole | undefined>();

  // Auto-detect referral link: ?ref=CODE → skip role selection
  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref) {
      setRegistrationData({
        role: "BUYER",
        referralCode: ref,
        isReferral: true,
      });
      router.replace("/register/profile");
    }
  }, [searchParams, setRegistrationData, router]);

  function handleNext() {
    if (!selectedRole) return;
    setRegistrationData({ role: selectedRole.toUpperCase(), isReferral: false });
    router.push("/register/profile");
  }

  return (
    <div className="flex w-full flex-col items-center gap-10">
      {/* Step indicator */}
      <StepIndicator
        steps={REGISTER_STEPS}
        currentStep={0}
        className="max-w-md"
      />

      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold text-ivory">
          {t("step1.title")}
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-400">
          {t("step1.description")}
        </p>
      </div>

      {/* Role cards */}
      <div className="w-full rounded-sm bg-ivory/[0.03] p-6 backdrop-blur-sm">
        <RoleSelector
          selectedRole={selectedRole}
          onSelect={setSelectedRole}
        />
      </div>

      {/* Navigation */}
      <div className="flex w-full justify-end">
        <Button
          variant="primary"
          size="lg"
          disabled={!selectedRole}
          onClick={handleNext}
        >
          {tCommon("next")}
        </Button>
      </div>
    </div>
  );
}
