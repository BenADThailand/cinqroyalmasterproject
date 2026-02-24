"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { KeyRound, Download } from "lucide-react";
import { PassportKeyCard } from "@/components/special/passport-key-card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface PassportData {
  keyCode: string;
  fullName: string;
  role: string;
  issuedAt: string;
  qrCodeDataUri: string | null;
}

export default function MyPassportPage() {
  const { data: session } = useSession();
  const t = useTranslations("portal.passport");
  const [passport, setPassport] = useState<PassportData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user?.id) return;
    fetch(`/api/passport-key/${session.user.id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setPassport(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [session?.user?.id]);

  function getLabel(key: string, fallback: string): string {
    try {
      return t(key);
    } catch {
      return fallback;
    }
  }

  const memberName = passport?.fullName ?? session?.user?.name ?? "---";
  const keyCode = passport?.keyCode ?? "---";
  const issuedDate = passport
    ? new Date(passport.issuedAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "---";
  const qrValue = passport
    ? `https://cinqroyal.com/passport/${passport.keyCode}`
    : "";
  const memberRole = passport?.role === "AGENT" ? "Agent" : "Founding Member";

  return (
    <div className="mx-auto max-w-5xl px-8 lg:px-16 py-16 space-y-10">
      {/* Header */}
      <div>
        <h1 className="font-heading text-3xl font-bold text-noir md:text-4xl">
          {getLabel("title", "My Passport Key")}
        </h1>
        <p className="mt-2 font-body text-base text-charcoal-500">
          {getLabel("subtitle", "Your digital membership credential")}
        </p>
      </div>

      <Separator gold />

      {/* Passport Card -- centered */}
      <div className="flex flex-col items-center py-8">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <p className="font-body text-charcoal-400">Loading passport...</p>
          </div>
        ) : (
          <PassportKeyCard
            memberName={memberName}
            keyCode={keyCode}
            issuedDate={issuedDate}
            qrValue={qrValue}
            className="w-full max-w-[420px]"
          />
        )}

        {/* Download button */}
        <div className="mt-8">
          <Button variant="primary" size="lg">
            <Download className="size-4" />
            {getLabel("download", "Download QR")}
          </Button>
        </div>
      </div>

      <Separator />

      {/* Passport details */}
      <div className="mx-auto max-w-md space-y-6">
        <div className="flex items-center justify-between rounded-sm border border-charcoal-200 bg-white px-5 py-4 shadow-card">
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
              {getLabel("member", "Member")}
            </p>
            <p className="mt-1 font-body text-sm font-medium text-noir">
              {memberName}
            </p>
          </div>
          <div className="rounded-sm bg-pearl p-2.5">
            <KeyRound className="size-5 text-gold-600" aria-hidden="true" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-sm border border-charcoal-200 bg-white px-5 py-4 shadow-card">
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
              {getLabel("keyCode", "Key Code")}
            </p>
            <p className="mt-1 font-body text-sm font-medium tracking-wider text-noir">
              {keyCode}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-sm border border-charcoal-200 bg-white px-5 py-4 shadow-card">
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
              {getLabel("issuedDate", "Issued Date")}
            </p>
            <p className="mt-1 font-body text-sm font-medium text-noir">
              {issuedDate}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-sm border border-charcoal-200 bg-white px-5 py-4 shadow-card">
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
              Membership Status
            </p>
            <p className="mt-1 font-body text-sm font-medium text-gold-600">
              Active — {memberRole}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
