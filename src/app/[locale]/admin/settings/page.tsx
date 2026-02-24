"use client";

import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Shield, Settings as SettingsIcon, Database } from "lucide-react";

export default function SettingsPage() {
  const t = useTranslations("common");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="font-heading text-2xl font-bold text-noir">
          Admin Settings
        </h1>
        <p className="mt-1 font-body text-sm text-charcoal-500">
          Manage your admin profile, security, and system configuration
        </p>
      </div>

      {/* Profile Section */}
      <section className="rounded-sm border border-charcoal-200 bg-white p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-pearl">
            <SettingsIcon className="h-5 w-5 text-charcoal-600" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-noir">
              Profile
            </h2>
            <p className="text-xs text-charcoal-400">
              Your administrator account details
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Admin Name"
            defaultValue="AD Burmese Desk"
            placeholder="Enter admin name"
          />
          <Input
            label="Email Address"
            type="email"
            defaultValue="admin@cinqroyal.com"
            placeholder="Enter email"
          />
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" size="sm">
            Update Profile
          </Button>
        </div>
      </section>

      <Separator />

      {/* Security Section */}
      <section className="rounded-sm border border-charcoal-200 bg-white p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-pearl">
            <Shield className="h-5 w-5 text-charcoal-600" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-noir">
              Security
            </h2>
            <p className="text-xs text-charcoal-400">
              Change your password and security settings
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Current Password"
            type="password"
            placeholder="Enter current password"
          />
          <div />
          <Input
            label="New Password"
            type="password"
            placeholder="Enter new password"
          />
          <Input
            label="Confirm New Password"
            type="password"
            placeholder="Confirm new password"
          />
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" size="sm">
            Change Password
          </Button>
        </div>
      </section>

      <Separator />

      {/* System Section */}
      <section className="rounded-sm border border-charcoal-200 bg-white p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-pearl">
            <Database className="h-5 w-5 text-charcoal-600" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-noir">
              System Information
            </h2>
            <p className="text-xs text-charcoal-400">
              Read-only deployment and database information
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-sm bg-pearl px-4 py-3">
            <span className="text-xs uppercase tracking-wider text-charcoal-500">
              Database
            </span>
            <span className="text-sm font-medium text-noir">
              PostgreSQL 16.1 (Neon)
            </span>
          </div>
          <div className="flex items-center justify-between rounded-sm bg-pearl px-4 py-3">
            <span className="text-xs uppercase tracking-wider text-charcoal-500">
              Framework
            </span>
            <span className="text-sm font-medium text-noir">
              Next.js 15.1 (App Router)
            </span>
          </div>
          <div className="flex items-center justify-between rounded-sm bg-pearl px-4 py-3">
            <span className="text-xs uppercase tracking-wider text-charcoal-500">
              Deployment
            </span>
            <span className="text-sm font-medium text-noir">
              Vercel (Production)
            </span>
          </div>
          <div className="flex items-center justify-between rounded-sm bg-pearl px-4 py-3">
            <span className="text-xs uppercase tracking-wider text-charcoal-500">
              Last Deploy
            </span>
            <span className="text-sm font-medium text-noir">
              2026-02-22 08:00 UTC
            </span>
          </div>
          <div className="flex items-center justify-between rounded-sm bg-pearl px-4 py-3">
            <span className="text-xs uppercase tracking-wider text-charcoal-500">
              i18n Locales
            </span>
            <span className="text-sm font-medium text-noir">
              en, my (English, Myanmar)
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
