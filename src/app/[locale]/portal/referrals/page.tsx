"use client";

import { useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import { useRouter } from "@/i18n/routing";
import { Copy, Check, RefreshCw } from "lucide-react";
import { createColumnHelper } from "@tanstack/react-table";
import { DataTable } from "@/components/data/data-table";
import { StatusBadge } from "@/components/data/status-badge";
import { Button } from "@/components/ui/button";

/* ─── Types ─── */

interface Referral {
  id: string;
  code: string;
  referredName: string | null;
  status: string;
  date: string;
}

interface ReferralApiItem {
  id: string;
  referralCode: string;
  status: string;
  createdAt: string;
  referredUser?: { fullName: string; status: string; createdAt: string } | null;
}

/* ─── Table Columns ─── */

const columnHelper = createColumnHelper<Referral>();

const columns = [
  columnHelper.accessor("code", {
    header: "Referral Code",
    cell: (info) => (
      <span className="font-body text-sm font-medium text-noir">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("referredName", {
    header: "Referred Name",
    cell: (info) => (
      <span className="font-body text-sm text-charcoal-700">
        {info.getValue() ?? "\u2014"}
      </span>
    ),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <StatusBadge status={info.getValue()} />,
  }),
  columnHelper.accessor("date", {
    header: "Date",
    cell: (info) => (
      <span className="font-body text-sm tabular-nums text-charcoal-600">
        {info.getValue()}
      </span>
    ),
  }),
];

/* ─── Referrals Page ─── */

export default function ReferralsPage() {
  const t = useTranslations("agent.referrals");
  const { data: session, status: sessionStatus } = useSession();
  const router = useRouter();
  const role = session?.user?.role;

  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [loading, setLoading] = useState(true);
  const [referralLink, setReferralLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);

  // Redirect non-AGENT users to dashboard
  useEffect(() => {
    if (sessionStatus === "loading") return;
    if (role && role !== "AGENT") {
      router.replace("/portal/dashboard");
    }
  }, [role, sessionStatus, router]);

  const buildLink = useCallback((code: string) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://cinqroyal.com";
    return `${origin}/register?ref=${code}`;
  }, []);

  const generateNewLink = useCallback(async () => {
    setGenerating(true);
    setCopied(false);
    try {
      const res = await fetch("/api/agent/referrals", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setReferralLink(buildLink(data.referralCode));
      }
    } catch (err) {
      console.error("Failed to generate referral link:", err);
    } finally {
      setGenerating(false);
    }
  }, [buildLink]);

  useEffect(() => {
    async function fetchReferrals() {
      try {
        const res = await fetch("/api/agent/referrals");
        if (res.ok) {
          const data: ReferralApiItem[] = await res.json();

          // Find latest PENDING referral with no referred user (reusable link)
          const reusable = data.find(
            (r) => r.status === "PENDING" && !r.referredUser
          );

          if (reusable) {
            setReferralLink(buildLink(reusable.referralCode));
          } else {
            // Auto-generate a new one
            const genRes = await fetch("/api/agent/referrals", { method: "POST" });
            if (genRes.ok) {
              const genData = await genRes.json();
              setReferralLink(buildLink(genData.referralCode));
              // Re-fetch to include the new referral in the table
              const res2 = await fetch("/api/agent/referrals");
              if (res2.ok) {
                const data2: ReferralApiItem[] = await res2.json();
                setReferrals(
                  data2.map((r) => ({
                    id: r.id,
                    code: r.referralCode,
                    referredName: r.referredUser?.fullName ?? null,
                    status: r.status,
                    date: new Date(r.createdAt).toISOString().split("T")[0],
                  }))
                );
                setLoading(false);
                return;
              }
            }
          }

          setReferrals(
            data.map((r) => ({
              id: r.id,
              code: r.referralCode,
              referredName: r.referredUser?.fullName ?? null,
              status: r.status,
              date: new Date(r.createdAt).toISOString().split("T")[0],
            }))
          );
        }
      } catch (err) {
        console.error("Failed to fetch referrals:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchReferrals();
  }, [buildLink]);

  async function handleCopy() {
    if (!referralLink) return;
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl py-20 text-center">
        <p className="font-body text-sm text-charcoal-500">Loading referrals...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-3xl font-bold text-noir">
          {t("title")}
        </h1>
        <p className="mt-1 font-body text-sm text-charcoal-500">
          {t("subtitle")}
        </p>
      </div>

      {/* Referral Link Card */}
      <div className="rounded-sm border border-charcoal-200 bg-white p-6 shadow-card">
        <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-charcoal-600">
          Your Referral Link
        </label>
        <div className="flex items-stretch gap-2">
          <div className="flex flex-1 items-center rounded-sm border border-charcoal-200 bg-pearl px-4 py-2.5">
            <span className="truncate font-body text-sm tabular-nums text-charcoal-700">
              {referralLink || "Generating..."}
            </span>
          </div>
          <Button
            variant={copied ? "secondary" : "primary"}
            size="md"
            onClick={handleCopy}
            className="shrink-0"
            disabled={!referralLink}
          >
            {copied ? (
              <>
                <Check className="size-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="size-4" />
                Copy
              </>
            )}
          </Button>
        </div>

        <div className="mt-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={generateNewLink}
            disabled={generating}
          >
            <RefreshCw className={`size-3.5 ${generating ? "animate-spin" : ""}`} />
            {generating ? "Generating..." : "Regenerate Link"}
          </Button>
        </div>
      </div>

      {/* Referrals Table */}
      <DataTable columns={columns} data={referrals} />
    </div>
  );
}
