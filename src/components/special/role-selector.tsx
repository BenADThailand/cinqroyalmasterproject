"use client";

import { Users, Handshake } from "lucide-react";
import { cn } from "@/lib/cn";

export type RegistrationRole = "buyer" | "agent";

export interface RoleSelectorProps {
  /** Currently selected role */
  selectedRole?: RegistrationRole;
  /** Called when a role card is clicked */
  onSelect: (role: RegistrationRole) => void;
  /** Additional class names */
  className?: string;
}

interface RoleOption {
  role: RegistrationRole;
  icon: typeof Users;
  title: string;
  description: string;
}

const roleOptions: RoleOption[] = [
  {
    role: "buyer",
    icon: Users,
    title: "Buyer",
    description:
      "Register as a prospective buyer to explore and secure your dream residence.",
  },
  {
    role: "agent",
    icon: Handshake,
    title: "Agent",
    description:
      "Join as an agent to refer buyers and earn tiered commissions.",
  },
];

/**
 * Two large selectable cards for choosing between Family and Introducer
 * registration roles. Selected card receives a gold border accent.
 */
export function RoleSelector({
  selectedRole,
  onSelect,
  className,
}: RoleSelectorProps) {
  return (
    <div
      className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2", className)}
      role="radiogroup"
      aria-label="Select registration role"
    >
      {roleOptions.map(({ role, icon: Icon, title, description }) => {
        const isSelected = selectedRole === role;

        return (
          <button
            key={role}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(role)}
            className={cn(
              "group flex flex-col items-center gap-4 rounded-sm p-8",
              "border bg-ivory text-center",
              "transition-all duration-200 ease-out",
              "cursor-pointer",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
              isSelected
                ? "border-gold-500 shadow-elevated"
                : "border-charcoal-200 shadow-card hover:border-charcoal-300 hover:shadow-elevated",
            )}
          >
            {/* Icon */}
            <div
              className={cn(
                "flex h-14 w-14 items-center justify-center rounded-sm border",
                "transition-colors duration-200",
                isSelected
                  ? "border-gold-400 bg-gold-500/10 text-gold-600"
                  : "border-charcoal-200 bg-pearl text-charcoal-500 group-hover:border-charcoal-300",
              )}
            >
              <Icon size={24} aria-hidden="true" />
            </div>

            {/* Title */}
            <h3
              className={cn(
                "font-heading text-lg font-bold tracking-wide",
                isSelected ? "text-noir" : "text-charcoal-700",
              )}
            >
              {title}
            </h3>

            {/* Description */}
            <p className="font-body text-sm leading-relaxed text-charcoal-500">
              {description}
            </p>

            {/* Selection indicator */}
            <div
              className={cn(
                "mt-auto h-1 w-10 rounded-full transition-colors duration-200",
                isSelected ? "bg-gold-500" : "bg-charcoal-100",
              )}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}
