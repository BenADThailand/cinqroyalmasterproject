"use client";

import { usePathname } from "@/i18n/routing";
import { useSession } from "next-auth/react";
import { FloatingNav } from "@/components/navigation/floating-nav";
import { MobileBottomNav } from "@/components/navigation/mobile-bottom-nav";
import { NotificationBell } from "@/components/notifications/notification-bell";

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const role = (session?.user as { role?: string } | undefined)?.role;

  return (
    <div className="min-h-screen bg-ivory">
      <FloatingNav />
      <MobileBottomNav />

      {/* Agent notification bell — floating top-right */}
      {role === "AGENT" && (
        <div className="fixed right-4 top-4 z-50">
          <NotificationBell />
        </div>
      )}

      {/* Full-width content — individual pages control their own max-w */}
      <main className="lg:pl-20">
        <div key={pathname} className="animate-page-enter">
          {children}
        </div>
      </main>

      {/* Space for mobile bottom nav */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </div>
  );
}
