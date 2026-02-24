"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { settingsSchema, type SettingsInput } from "@/lib/validations/portal";
import { useTranslations } from "next-intl";
import {
  Phone,
  Mail,
  Globe,
  Edit3,
  Check,
  X,
  Loader2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/cn";

function ToggleSwitch({
  label,
  enabled = false,
}: {
  label: string;
  enabled?: boolean;
}) {
  const [on, setOn] = useState(enabled);
  return (
    <div className="flex items-center justify-between py-3">
      <span className="font-body text-sm text-noir">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn(!on)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200",
          on ? "bg-gold-500" : "bg-charcoal-200"
        )}
      >
        <span
          className={cn(
            "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200",
            on ? "translate-x-5" : "translate-x-0"
          )}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const t = useTranslations("portal.settings");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [phone, setPhone] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isDirty },
  } = useForm<SettingsInput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      fullName: "",
      email: "",
      preferredLocale: "en",
    },
  });

  function getLabel(key: string, fallback: string): string {
    try {
      return t(key);
    } catch {
      return fallback;
    }
  }

  // Fetch current settings
  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/user/settings");
        if (res.ok) {
          const data = await res.json();
          if (data) {
            reset({
              fullName: data.fullName || "",
              email: data.email || "",
              preferredLocale: data.preferredLocale || "en",
            });
            setPhone(
              data.phone
                ? `${data.countryCode || "+95"} ${data.phone.replace(/^\+?\d+\s*/, "")}`
                : ""
            );
          }
        }
      } catch {
        // silently fail - will show default values
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, [reset]);

  async function onSubmit(data: SettingsInput) {
    setSaving(true);
    setError(null);
    setSaved(false);

    try {
      const res = await fetch("/api/user/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to update settings");
      }

      const updated = await res.json();
      reset({
        fullName: updated.fullName || "",
        email: updated.email || "",
        preferredLocale: updated.preferredLocale || "en",
      });
      setSaved(true);
      setEditingField(null);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setSaving(false);
    }
  }

  function handleEditField(field: string) {
    setEditingField(field);
    setSaved(false);
  }

  function handleCancelEdit() {
    setEditingField(null);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="size-8 animate-spin text-gold-500" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-8 lg:px-16 py-16 space-y-10">
      {/* Header */}
      <div>
        <h1 className="font-heading text-3xl font-bold text-noir md:text-4xl">
          {getLabel("title", "Settings")}
        </h1>
        <p className="mt-2 font-body text-base text-charcoal-500">
          Manage your profile and preferences
        </p>
      </div>

      <Separator gold />

      <div className="max-w-2xl space-y-8">
        {/* Profile Section */}
        <section>
          <h2 className="font-heading text-xl font-semibold text-noir mb-6">
            {getLabel("profile", "Profile")}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="rounded-sm border border-charcoal-200 bg-white shadow-card divide-y divide-charcoal-100">
              {/* Name */}
              <div className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="rounded-sm bg-pearl p-2">
                    <Globe
                      className="size-4 text-charcoal-500"
                      aria-hidden="true"
                    />
                  </div>
                  {editingField === "fullName" ? (
                    <div className="flex-1">
                      <Input
                        label="Display Name"
                        {...register("fullName")}
                        error={errors.fullName?.message}
                      />
                    </div>
                  ) : (
                    <div>
                      <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
                        Display Name
                      </p>
                      <p className="mt-0.5 font-body text-sm font-medium text-noir">
                        {getValues("fullName") || "Not set"}
                      </p>
                    </div>
                  )}
                </div>
                {editingField === "fullName" ? (
                  <div className="flex items-center gap-1 ml-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="rounded-sm p-2 text-gold-600 transition-colors hover:text-gold-700 cursor-pointer"
                      aria-label="Save display name"
                    >
                      {saving ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Check className="size-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="rounded-sm p-2 text-charcoal-400 transition-colors hover:text-error cursor-pointer"
                      aria-label="Cancel editing"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleEditField("fullName")}
                    className="rounded-sm p-2 text-charcoal-400 transition-colors hover:text-gold-600 cursor-pointer"
                    aria-label="Edit display name"
                  >
                    <Edit3 className="size-4" />
                  </button>
                )}
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-sm bg-pearl p-2">
                    <Phone
                      className="size-4 text-charcoal-500"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
                      Phone
                    </p>
                    <p className="mt-0.5 font-body text-sm font-medium text-noir">
                      {phone || "Not set"}
                    </p>
                  </div>
                </div>
                {/* Phone is read-only, linked to auth */}
                <span className="font-body text-xs text-charcoal-300 px-2">
                  Linked to account
                </span>
              </div>

              {/* Email */}
              <div className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="rounded-sm bg-pearl p-2">
                    <Mail
                      className="size-4 text-charcoal-500"
                      aria-hidden="true"
                    />
                  </div>
                  {editingField === "email" ? (
                    <div className="flex-1">
                      <Input
                        label="Email"
                        type="email"
                        {...register("email")}
                        error={errors.email?.message}
                      />
                    </div>
                  ) : (
                    <div>
                      <p className="font-body text-xs uppercase tracking-wider text-charcoal-400">
                        Email
                      </p>
                      <p className="mt-0.5 font-body text-sm font-medium text-noir">
                        {getValues("email") || "Not set"}
                      </p>
                    </div>
                  )}
                </div>
                {editingField === "email" ? (
                  <div className="flex items-center gap-1 ml-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="rounded-sm p-2 text-gold-600 transition-colors hover:text-gold-700 cursor-pointer"
                      aria-label="Save email"
                    >
                      {saving ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Check className="size-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="rounded-sm p-2 text-charcoal-400 transition-colors hover:text-error cursor-pointer"
                      aria-label="Cancel editing"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleEditField("email")}
                    className="rounded-sm p-2 text-charcoal-400 transition-colors hover:text-gold-600 cursor-pointer"
                    aria-label="Edit email"
                  >
                    <Edit3 className="size-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Save all button (visible when dirty and no specific field is being edited) */}
            {isDirty && !editingField && (
              <div className="mt-4 flex items-center gap-3">
                <Button type="submit" variant="primary" disabled={saving}>
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 size-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            )}
          </form>

          {/* Success message */}
          {saved && (
            <div className="mt-4 rounded-sm border border-gold-300/30 bg-gold-200/10 px-4 py-3">
              <p className="text-sm text-gold-700">Settings saved successfully.</p>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="mt-4 rounded-sm border border-error/20 bg-error/5 px-4 py-3">
              <p className="text-sm text-error">{error}</p>
            </div>
          )}
        </section>

        <Separator />

        {/* Notifications Section */}
        <section>
          <h2 className="font-heading text-xl font-semibold text-noir mb-6">
            {getLabel("notifications", "Notifications")}
          </h2>
          <div className="rounded-sm border border-charcoal-200 bg-white px-5 shadow-card divide-y divide-charcoal-100">
            <ToggleSwitch label="Event invitations" enabled={true} />
            <ToggleSwitch label="Viewing confirmations" enabled={true} />
            <ToggleSwitch label="Concierge updates" enabled={false} />
            <ToggleSwitch label="Newsletter & announcements" enabled={true} />
            <ToggleSwitch label="SMS notifications" enabled={false} />
          </div>
        </section>
      </div>
    </div>
  );
}
