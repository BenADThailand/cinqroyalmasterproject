"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerDetailsSchema, type RegisterDetailsInput } from "@/lib/validations/auth";
import { useAuthStore } from "@/lib/hooks/use-auth";
import { StepIndicator } from "@/components/navigation/step-indicator";
import { Input } from "@/components/ui/input";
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

export default function RegisterProfilePage() {
  const t = useTranslations("auth.register");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const { registrationData, setRegistrationData } = useAuthStore();

  const isReferral = registrationData.isReferral === true;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDetailsInput>({
    resolver: zodResolver(registerDetailsSchema),
    defaultValues: {
      fullName: "",
      referralCode: isReferral ? registrationData.referralCode || "" : "",
    },
  });

  function handleBack() {
    router.push("/register");
  }

  function onSubmit(data: RegisterDetailsInput) {
    setRegistrationData({
      fullName: data.fullName,
      referralCode: isReferral ? registrationData.referralCode || "" : data.referralCode || "",
    });
    router.push("/register/pin");
  }

  return (
    <div className="flex w-full flex-col items-center gap-10">
      {/* Step indicator */}
      <StepIndicator
        steps={isReferral ? REFERRAL_STEPS : REGISTER_STEPS}
        currentStep={isReferral ? 0 : 1}
        className="max-w-md"
      />

      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold text-ivory">
          {t("step2.title")}
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-400">
          {t("step2.description")}
        </p>
      </div>

      {/* Form card */}
      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <div className="w-full rounded-sm border border-charcoal-800 bg-ivory p-8">
          <div className="flex flex-col gap-6">
            {/* Full Name */}
            <Input
              label={t("step2.fullName")}
              placeholder={t("step2.fullNamePlaceholder")}
              {...register("fullName")}
              error={errors.fullName?.message}
            />

            {/* Referral Code */}
            {isReferral ? (
              <Input
                label={t("step2.referralCode")}
                value={registrationData.referralCode || ""}
                readOnly
                className="bg-charcoal-50 text-charcoal-500"
              />
            ) : (
              <Input
                label={`${t("step2.referralCode")} ${t("step2.referralCodeOptional")}`}
                placeholder={t("step2.referralCodePlaceholder")}
                {...register("referralCode")}
                error={errors.referralCode?.message}
              />
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-10 flex w-full items-center justify-between">
          {!isReferral && (
            <Button type="button" variant="ghost" size="lg" onClick={handleBack}>
              {tCommon("back")}
            </Button>
          )}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            className={isReferral ? "ml-auto" : ""}
          >
            {isSubmitting ? "..." : tCommon("next")}
          </Button>
        </div>
      </form>
    </div>
  );
}
