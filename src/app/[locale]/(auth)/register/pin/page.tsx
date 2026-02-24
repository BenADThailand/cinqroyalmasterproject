"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import { signIn } from "next-auth/react";
import { useAuthStore } from "@/lib/hooks/use-auth";
import { StepIndicator } from "@/components/navigation/step-indicator";
import { OtpInput } from "@/components/ui/otp-input";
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

export default function RegisterPinPage() {
  const t = useTranslations("auth.register");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const { registrationData, clearRegistrationData } = useAuthStore();

  const isReferral = registrationData.isReferral === true;

  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [step, setStep] = useState<"enter" | "confirm">("enter");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleBack() {
    if (step === "confirm") {
      setStep("enter");
      setConfirmPin("");
      setError("");
    } else {
      router.push("/register/profile");
    }
  }

  function handlePinComplete(code: string) {
    setPin(code);
    setStep("confirm");
    setError("");
  }

  function handleConfirmComplete(code: string) {
    setConfirmPin(code);
    if (code !== pin) {
      setError("PINs do not match. Please try again.");
      setConfirmPin("");
      return;
    }
    submitRegistration(code);
  }

  async function submitRegistration(confirmedPin: string) {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError("");

    try {
      // Step 1: Register the user
      const registerRes = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role: registrationData.role,
          fullName: registrationData.fullName,
          referralCode: registrationData.referralCode || undefined,
          pin: confirmedPin,
        }),
      });

      if (!registerRes.ok) {
        const data = await registerRes.json().catch(() => ({}));
        throw new Error(data.error || "Registration failed");
      }

      const { keyCode } = await registerRes.json();

      // Step 2: Sign in with next-auth
      const signInResult = await signIn("passport-pin", {
        keyCode,
        pin: confirmedPin,
        redirect: false,
      });

      if (signInResult?.error) {
        throw new Error(signInResult.error);
      }

      // Step 3: Success — clear store and navigate
      clearRegistrationData();
      router.push("/register/passport-key");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleSubmit() {
    if (step === "enter") {
      if (pin.length < 4) return;
      setStep("confirm");
    } else {
      if (confirmPin.length < 4) return;
      if (confirmPin !== pin) {
        setError("PINs do not match. Please try again.");
        setConfirmPin("");
        return;
      }
      submitRegistration(confirmPin);
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-10">
      {/* Step indicator */}
      <StepIndicator
        steps={isReferral ? REFERRAL_STEPS : REGISTER_STEPS}
        currentStep={isReferral ? 1 : 2}
        className="max-w-md"
      />

      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold text-ivory">
          {step === "enter" ? "Create Your PIN" : "Confirm Your PIN"}
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-400">
          {step === "enter"
            ? "Choose a 4-digit PIN to secure your account."
            : "Enter your PIN again to confirm."}
        </p>
      </div>

      {/* PIN card */}
      <div className="w-full rounded-sm border border-charcoal-800 bg-ivory p-8">
        <div className="flex flex-col items-center gap-6">
          {step === "enter" ? (
            <OtpInput
              key="enter"
              length={4}
              value={pin}
              onChange={(value) => {
                setPin(value);
                if (error) setError("");
              }}
              onComplete={handlePinComplete}
              error={error}
              autoFocus
            />
          ) : (
            <OtpInput
              key="confirm"
              length={4}
              value={confirmPin}
              onChange={(value) => {
                setConfirmPin(value);
                if (error) setError("");
              }}
              onComplete={handleConfirmComplete}
              error={error}
              autoFocus
              disabled={isSubmitting}
            />
          )}

          {isSubmitting && (
            <p className="font-body text-sm text-gold-500">
              Creating your account...
            </p>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex w-full items-center justify-between">
        <Button variant="ghost" size="lg" onClick={handleBack} disabled={isSubmitting}>
          {tCommon("back")}
        </Button>
        <Button
          variant="primary"
          size="lg"
          disabled={
            (step === "enter" && pin.length < 4) ||
            (step === "confirm" && confirmPin.length < 4) ||
            isSubmitting
          }
          onClick={handleSubmit}
        >
          {isSubmitting ? "Creating..." : step === "enter" ? tCommon("next") : "Create Account"}
        </Button>
      </div>
    </div>
  );
}
