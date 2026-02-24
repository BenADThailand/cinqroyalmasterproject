"use client";

import { use, useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/data/status-badge";
import { Timeline } from "@/components/data/timeline";
import { Separator } from "@/components/ui/separator";
import {
  ChevronRight,
  Pencil,
  Trash2,
  Shield,
  UserCheck,
  Calendar,
  DollarSign,
  GitBranch,
} from "lucide-react";

/* ─── Types ─── */

interface UserDetail {
  id: string;
  fullName: string;
  email: string | null;
  phone: string;
  role: string;
  status: string;
  createdAt: string;
  passportKey?: { id: string; keyCode: string } | null;
  agentProfile?: {
    tierLevel: string;
    totalReferrals: number;
    totalEarnings: number;
    referrals: { id: string; referralCode: string; status: string; createdAt: string }[];
    commissions: { id: string; amount: number; status: string; createdAt: string }[];
  } | null;
  viewingRequests: {
    id: string;
    status: string;
    preferredDate: string | null;
    unit: { titleEn: string; slug: string };
  }[];
  eventRegistrations: {
    id: string;
    status: string;
    event: { titleEn: string };
  }[];
}

export default function UserDetailPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = use(params);
  const t = useTranslations("common");
  const [user, setUser] = useState<UserDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/users/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-charcoal-500">Loading user...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-lg text-charcoal-500">User not found</p>
        <Link href="/admin/users">
          <Button variant="ghost" size="sm" className="mt-4">
            Back to Users
          </Button>
        </Link>
      </div>
    );
  }

  const isBuyer = user.role === "BUYER";
  const isAgent = user.role === "AGENT";

  const activityItems = [
    ...user.viewingRequests.map((vr) => ({
      title: "Viewing request submitted",
      description: vr.unit.titleEn,
      date: vr.preferredDate
        ? new Date(vr.preferredDate).toLocaleDateString()
        : "N/A",
      icon: <Calendar className="h-3.5 w-3.5" />,
    })),
    ...(user.agentProfile?.referrals || []).map((ref) => ({
      title: `Referral ${ref.status.toLowerCase()}`,
      description: ref.referralCode,
      date: new Date(ref.createdAt).toLocaleDateString(),
      icon: <GitBranch className="h-3.5 w-3.5" />,
    })),
    ...(user.agentProfile?.commissions || []).map((comm) => ({
      title: `Commission $${comm.amount.toLocaleString()}`,
      description: `Status: ${comm.status}`,
      date: new Date(comm.createdAt).toLocaleDateString(),
      icon: <DollarSign className="h-3.5 w-3.5" />,
    })),
    {
      title: "Account registered",
      description: "Joined Cinq Royal",
      date: new Date(user.createdAt).toLocaleDateString(),
      icon: <UserCheck className="h-3.5 w-3.5" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-charcoal-400">
        <Link
          href="/admin/users"
          className="transition-colors hover:text-gold-500"
        >
          Users
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-noir">{user.fullName}</span>
      </div>

      {/* User Profile Card */}
      <div className="rounded-sm border border-charcoal-200 bg-white p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pearl text-xl font-heading font-bold text-charcoal-600">
              {user.fullName
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div>
              <h1 className="font-heading text-2xl font-bold text-noir">
                {user.fullName}
              </h1>
              <p className="mt-1 text-sm text-charcoal-500">{user.email}</p>
              <p className="text-sm text-charcoal-500">{user.phone}</p>
              <div className="mt-3 flex items-center gap-3">
                <Badge
                  variant={isAgent ? "gold" : "default"}
                >
                  {user.role}
                </Badge>
                <StatusBadge status={user.status} />
              </div>
              <p className="mt-2 text-xs text-charcoal-400">
                Member since {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {user.status === "ACTIVE" ? (
              <Button variant="secondary" size="sm">
                <Shield className="h-3.5 w-3.5" />
                Suspend
              </Button>
            ) : (
              <Button variant="primary" size="sm">
                <UserCheck className="h-3.5 w-3.5" />
                Activate
              </Button>
            )}
            <Button variant="secondary" size="sm">
              <Pencil className="h-3.5 w-3.5" />
              {t("edit")}
            </Button>
            <Button variant="destructive" size="sm">
              <Trash2 className="h-3.5 w-3.5" />
              {t("delete")}
            </Button>
          </div>
        </div>
      </div>

      {/* Role-specific information */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Buyer: Viewing Requests & Passport Key */}
        {isBuyer && (
          <>
            <div className="rounded-sm border border-charcoal-200 bg-white p-6">
              <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
                Passport Key
              </h2>
              <div className="flex items-center gap-3 rounded-sm bg-pearl p-4">
                <Shield className="h-5 w-5 text-gold-500" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-charcoal-500">
                    Key Code
                  </p>
                  <p className="font-heading text-lg font-bold text-noir">
                    {user.passportKey?.keyCode || "Not issued"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-charcoal-200 bg-white p-6">
              <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
                Viewing Requests
              </h2>
              {user.viewingRequests.length > 0 ? (
                <div className="space-y-3">
                  {user.viewingRequests.map((vr) => (
                    <div
                      key={vr.id}
                      className="flex items-center justify-between rounded-sm border border-charcoal-100 p-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-noir">
                          {vr.unit.titleEn}
                        </p>
                        <p className="text-xs text-charcoal-400">
                          {vr.preferredDate
                            ? new Date(vr.preferredDate).toLocaleDateString()
                            : "No date set"}
                        </p>
                      </div>
                      <StatusBadge status={vr.status} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-charcoal-400">
                  No viewing requests yet.
                </p>
              )}
            </div>
          </>
        )}

        {/* Agent: Referrals & Commissions */}
        {isAgent && (
          <>
            <div className="rounded-sm border border-charcoal-200 bg-white p-6">
              <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
                Referral Overview
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-sm bg-pearl p-4">
                  <p className="text-xs uppercase tracking-wider text-charcoal-500">
                    Total Referrals
                  </p>
                  <p className="mt-1 font-heading text-2xl font-bold text-gold-500">
                    {user.agentProfile?.totalReferrals ?? 0}
                  </p>
                </div>
                <div className="rounded-sm bg-pearl p-4">
                  <p className="text-xs uppercase tracking-wider text-charcoal-500">
                    Current Tier
                  </p>
                  <p className="mt-1 font-heading text-2xl font-bold text-gold-500">
                    {user.agentProfile?.tierLevel ?? "N/A"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-charcoal-200 bg-white p-6">
              <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
                Commission Summary
              </h2>
              <div className="rounded-sm bg-pearl p-4">
                <p className="text-xs uppercase tracking-wider text-charcoal-500">
                  Total Earned
                </p>
                <p className="mt-1 font-heading text-2xl font-bold text-gold-500">
                  ${(user.agentProfile?.totalEarnings ?? 0).toLocaleString()}
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Activity Timeline */}
      <div className="rounded-sm border border-charcoal-200 bg-white p-6">
        <h2 className="mb-4 font-heading text-lg font-semibold text-noir">
          Activity History
        </h2>
        <Timeline items={activityItems} />
      </div>
    </div>
  );
}
