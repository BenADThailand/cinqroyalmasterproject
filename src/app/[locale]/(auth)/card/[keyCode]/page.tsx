"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Link } from "@/i18n/routing";
import { OtpInput } from "@/components/ui/otp-input";
import { Button } from "@/components/ui/button";

export default function CardLoginPage() {
  const params = useParams();
  const keyCode = params.keyCode as string;

  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin(code: string) {
    if (isLoading) return;
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("passport-pin", {
        keyCode,
        pin: code,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid PIN. Please try again.");
        setPin("");
        setIsLoading(false);
        return;
      }

      // Fetch user role to determine redirect
      const res = await fetch("/api/auth/session");
      const session = await res.json();
      const role = session?.user?.role;

      if (role === "ADMIN") {
        window.location.href = "/en/portal/admin";
      } else {
        window.location.href = "/en/portal/dashboard";
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  }

  function handlePinComplete(code: string) {
    setPin(code);
    handleLogin(code);
  }

  function handleSubmit() {
    if (pin.length < 4) return;
    handleLogin(pin);
  }

  return (
    <div className="flex w-full flex-col items-center gap-10">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold text-ivory">
          Welcome Back
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-400">
          Enter your 4-digit PIN to access your portal.
        </p>
      </div>

      {/* Key Code Display */}
      <div className="rounded-sm border border-gold-500/30 bg-ivory/[0.03] px-6 py-3">
        <p className="font-heading text-lg font-semibold tracking-wider text-gold-500">
          {keyCode}
        </p>
      </div>

      {/* PIN card */}
      <div className="w-full rounded-sm border border-charcoal-800 bg-ivory p-8">
        <div className="flex flex-col items-center gap-6">
          <OtpInput
            length={4}
            value={pin}
            onChange={(value) => {
              setPin(value);
              if (error) setError("");
            }}
            onComplete={handlePinComplete}
            error={error}
            autoFocus
            disabled={isLoading}
          />

          {isLoading && (
            <p className="font-body text-sm text-gold-500">
              Signing in...
            </p>
          )}
        </div>
      </div>

      {/* Submit button */}
      <Button
        variant="primary"
        size="lg"
        className="w-full max-w-xs"
        disabled={pin.length < 4 || isLoading}
        onClick={handleSubmit}
      >
        {isLoading ? "Signing in..." : "Sign In"}
      </Button>

      {/* Register link */}
      <p className="font-body text-sm text-charcoal-400">
        Don&apos;t have a card?{" "}
        <Link
          href="/register"
          className="text-gold-500 underline underline-offset-4 transition-colors hover:text-gold-400"
        >
          Register here
        </Link>
      </p>
    </div>
  );
}
