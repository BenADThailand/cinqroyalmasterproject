"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { Building2, Calendar, ChevronRight, Users, TrendingUp } from "lucide-react";
import { PassportKeyCard } from "@/components/special/passport-key-card";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { StaggerChildren } from "@/components/animation/stagger-children";
import { useTilt } from "@/lib/hooks/use-tilt";
import { cn } from "@/lib/cn";

const recentActivity = [
  {
    title: "Viewing request submitted",
    description: "The Founder's Retreat — Private viewing requested",
    date: "Feb 18, 2026",
  },
  {
    title: "Event registration confirmed",
    description: "Private Golf Experience — March 15, 2026",
    date: "Feb 12, 2026",
  },
  {
    title: "Passport Key issued",
    description: "Your digital membership credential is now active",
    date: "Jan 30, 2026",
  },
];

interface PassportData {
  keyCode: string;
  fullName: string;
  role: string;
  issuedAt: string;
  qrCodeDataUri: string | null;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function TiltablePassportCard(props: {
  memberName: string;
  keyCode: string;
  issuedDate: string;
  qrValue: string;
}) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const { ref, style, handlers } = useTilt();

  if (!isDesktop) {
    return <PassportKeyCard {...props} className="w-full max-w-[420px]" />;
  }

  return (
    <div ref={ref} style={style} {...handlers}>
      <PassportKeyCard {...props} />
    </div>
  );
}

interface AgentStats {
  totalReferrals: number;
  tierLevel: string;
  totalEarnings: number;
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const t = useTranslations("portal.dashboard");
  const role = session?.user?.role;
  const isAgent = role === "AGENT";
  const [passport, setPassport] = useState<PassportData | null>(null);
  const [agentStats, setAgentStats] = useState<AgentStats | null>(null);

  useEffect(() => {
    if (!session?.user?.id) return;
    fetch(`/api/passport-key/${session.user.id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setPassport(data);
      })
      .catch(() => {});
  }, [session?.user?.id]);

  // Fetch agent-specific stats
  useEffect(() => {
    if (!isAgent) return;
    fetch("/api/agent/referrals")
      .then((res) => (res.ok ? res.json() : []))
      .then((referrals: { status: string }[]) => {
        setAgentStats({
          totalReferrals: referrals.length,
          tierLevel: "—",
          totalEarnings: 0,
        });
      })
      .catch(() => {});
  }, [isAgent]);

  function getLabel(key: string, fallback: string): string {
    try {
      return t(key);
    } catch {
      return fallback;
    }
  }

  const userName = session?.user?.name ?? "Member";
  const passportName = passport?.fullName ?? userName;
  const passportKeyCode = passport?.keyCode ?? "---";
  const passportIssuedDate = passport
    ? new Date(passport.issuedAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "---";
  const passportQrValue = passport
    ? `https://cinqroyal.com/passport/${passport.keyCode}`
    : "";

  return (
    <>
      {/* ── Section 1: Greeting Overture ── */}
      <section className="relative bg-noir overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-500/[0.03]" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-16">
          <div className="py-20 lg:py-28">
            <StaggerChildren interval={200} animation="fade-up" className="space-y-4">
              <p className="font-body text-xs uppercase tracking-[0.2em] text-gold-500">
                {getGreeting()}
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold text-ivory leading-[1.1]">
                {userName}
              </h1>
              <p className="font-body text-base text-charcoal-400 max-w-md leading-relaxed pt-2">
                Your private membership portal
              </p>
              <div className="h-px w-16 bg-gradient-to-r from-gold-500 to-transparent mt-6" />
            </StaggerChildren>
          </div>
        </div>
      </section>

      {/* ── Section 2: Passport Key Hero ── */}
      <section className="bg-charcoal-900 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-16">
          <div className="py-20 lg:py-28">
            <div className="flex flex-col lg:flex-row lg:items-center lg:gap-20">

              {/* LEFT: Passport Card */}
              <ScrollReveal animation="scale-in" className="lg:flex-1">
                <div className="flex justify-center lg:justify-start">
                  <TiltablePassportCard
                    memberName={passportName}
                    keyCode={passportKeyCode}
                    issuedDate={passportIssuedDate}
                    qrValue={passportQrValue}
                  />
                </div>
              </ScrollReveal>

              {/* RIGHT: Editorial description */}
              <div className="mt-12 lg:mt-0 lg:flex-1 lg:max-w-sm">
                <StaggerChildren interval={120} animation="fade-up" className="space-y-5">
                  <p className="font-body text-[0.625rem] uppercase tracking-[0.2em] text-gold-500">
                    Your Passport Key
                  </p>
                  <h2 className="font-heading text-2xl lg:text-3xl text-ivory leading-snug">
                    A credential of distinction
                  </h2>
                  <div className="separator-gold max-w-[50px]" />
                  <p className="font-body text-sm text-charcoal-400 leading-relaxed">
                    Your Passport Key grants exclusive access to The Collection,
                    private events, and the Cinq Royal concierge.
                  </p>
                  <Link
                    href="/portal/my-passport"
                    className="inline-flex items-center gap-2 text-gold-500 text-xs uppercase tracking-wider group"
                  >
                    View Full Passport
                    <ChevronRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </StaggerChildren>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 3: Editorial Quick Links ── */}
      <section className="bg-ivory">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-16">
          <div className="py-20 lg:py-28">
            <ScrollReveal animation="fade-up">
              <p className="font-body text-[0.625rem] uppercase tracking-[0.2em] text-gold-500 mb-16 lg:mb-20">
                Explore
              </p>
            </ScrollReveal>

            <div className="space-y-8 lg:space-y-0 lg:flex lg:gap-8">
              {/* The Collection — noir, dominant */}
              <ScrollReveal animation="fade-up" delay={100} className="lg:flex-[3]">
                <Link href="/portal/residences" className="group block relative overflow-hidden rounded-sm bg-noir p-10 lg:p-14 min-h-[280px] lg:min-h-[360px] luxury-card border border-charcoal-800">
                  <div className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full bg-gold-500/[0.04]" aria-hidden="true" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      <div className="inline-flex items-center justify-center size-12 rounded-full border border-gold-500/20 mb-6">
                        <Building2 className="size-5 text-gold-500" aria-hidden="true" />
                      </div>
                      <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body mb-3">18 Residences</p>
                      <h2 className="font-heading text-3xl lg:text-4xl text-ivory leading-tight">The Collection</h2>
                      <div className="h-px w-12 bg-gold-500/40 mt-4 mb-4" />
                      <p className="text-charcoal-400 text-sm leading-relaxed max-w-sm">Each residence tells a unique story. Discover yours.</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 mt-8 text-gold-500 text-xs uppercase tracking-wider group-hover:gap-3 transition-all duration-300">
                      Explore <ChevronRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>

              {/* Events — white, secondary */}
              <ScrollReveal animation="fade-up" delay={250} className="lg:flex-[2]">
                <Link href="/portal/events" className="group block rounded-sm bg-white border border-charcoal-200 p-10 lg:p-14 min-h-[280px] lg:min-h-[360px] luxury-card">
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="inline-flex items-center justify-center size-12 rounded-full border border-gold-500/20 mb-6">
                        <Calendar className="size-5 text-gold-500" aria-hidden="true" />
                      </div>
                      <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body mb-3">Private Gatherings</p>
                      <h2 className="font-heading text-2xl lg:text-3xl text-noir leading-tight">Upcoming Events</h2>
                      <div className="h-px w-12 bg-gold-500/40 mt-4 mb-4" />
                      <p className="text-charcoal-500 text-sm leading-relaxed max-w-xs">Exclusive experiences curated for the community.</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 mt-8 text-gold-500 text-xs uppercase tracking-wider group-hover:gap-3 transition-all duration-300">
                      View <ChevronRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Agent Section: Referral Quick Stats ── */}
      {isAgent && (
        <section className="bg-charcoal-900">
          <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-16">
            <div className="py-20 lg:py-28">
              <ScrollReveal animation="fade-up">
                <p className="font-body text-[0.625rem] uppercase tracking-[0.2em] text-gold-500 mb-16 lg:mb-20">
                  Your Referral Network
                </p>
              </ScrollReveal>

              <div className="space-y-8 lg:space-y-0 lg:flex lg:gap-8">
                {/* Referral Stats */}
                <ScrollReveal animation="fade-up" delay={100} className="lg:flex-1">
                  <div className="rounded-sm border border-charcoal-700 bg-noir p-10">
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Users className="size-4 text-gold-500" />
                          <p className="text-xs uppercase tracking-wider text-charcoal-400">Total Referrals</p>
                        </div>
                        <p className="font-heading text-3xl font-bold text-gold-500">
                          {agentStats?.totalReferrals ?? "—"}
                        </p>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <TrendingUp className="size-4 text-gold-500" />
                          <p className="text-xs uppercase tracking-wider text-charcoal-400">Current Tier</p>
                        </div>
                        <p className="font-heading text-3xl font-bold text-ivory">
                          {agentStats?.tierLevel ?? "—"}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Quick Link to Referrals */}
                <ScrollReveal animation="fade-up" delay={250} className="lg:flex-1">
                  <Link href="/portal/referrals" className="group block rounded-sm border border-charcoal-700 bg-noir p-10 min-h-[180px] luxury-card">
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="inline-flex items-center justify-center size-12 rounded-full border border-gold-500/20 mb-6">
                          <Users className="size-5 text-gold-500" aria-hidden="true" />
                        </div>
                        <h2 className="font-heading text-2xl text-ivory leading-tight">Manage Referrals</h2>
                        <p className="text-charcoal-400 text-sm leading-relaxed mt-3 max-w-xs">
                          Copy your referral link and track your introductions.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 mt-6 text-gold-500 text-xs uppercase tracking-wider group-hover:gap-3 transition-all duration-300">
                        Go to Referrals <ChevronRight className="size-3.5" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Section 4: Next Step CTA ── */}
      <section className="bg-noir py-24 md:py-32">
        <ScrollReveal animation="fade-in">
          <div className="separator-gold mx-auto max-w-[60px] mb-16" />
        </ScrollReveal>
        <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-16">
          <ScrollReveal animation="scale-in">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-sm bg-charcoal-800 p-2.5">
                    <Building2 className="size-5 text-gold-500" aria-hidden="true" />
                  </div>
                  <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body">Your Next Step</p>
                </div>
                <h3 className="font-heading text-2xl lg:text-3xl text-ivory">Discover Your Residence</h3>
                <p className="text-charcoal-400 leading-relaxed max-w-lg">
                  Explore the 18 extraordinary residences of Cinq Royal and find the story that speaks to you.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/portal/residences"
                  className="inline-flex items-center justify-center h-11 px-8 bg-gold-500 text-noir text-sm tracking-widest uppercase font-medium rounded-sm hover:bg-gold-400 transition-colors btn-shimmer"
                >
                  View The Collection
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
        <ScrollReveal animation="fade-in" delay={200}>
          <div className="separator-gold mx-auto max-w-[60px] mt-16" />
        </ScrollReveal>
      </section>

      {/* ── Section 5: Recent Activity ── */}
      <section className="bg-pearl">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-16">
          <div className="py-20 lg:py-28">
            <div className="flex flex-col lg:flex-row lg:gap-20">

              {/* Left: Section header */}
              <div className="lg:w-1/3 lg:sticky lg:top-32 lg:self-start mb-12 lg:mb-0">
                <ScrollReveal animation="fade-up">
                  <p className="font-body text-[0.625rem] uppercase tracking-[0.2em] text-gold-500 mb-4">Your Journey</p>
                  <h2 className="font-heading text-2xl lg:text-3xl text-noir leading-snug">Recent Activity</h2>
                  <div className="h-px w-12 bg-gold-500 mt-6" />
                </ScrollReveal>
              </div>

              {/* Right: Timeline */}
              <div className="lg:w-2/3">
                <StaggerChildren interval={150} animation="fade-up">
                  {recentActivity.map((item, index) => (
                    <div key={item.title} className="relative flex gap-5">
                      <div className="flex flex-col items-center">
                        <div className="relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-gold-500 bg-pearl">
                          <span className="size-2 rounded-full bg-gold-500" />
                        </div>
                        {index < recentActivity.length - 1 && (
                          <div className="w-px flex-1 bg-gold-300" />
                        )}
                      </div>
                      <div className={cn("pb-10", index === recentActivity.length - 1 && "pb-0")}>
                        <p className="font-heading text-base font-semibold text-noir leading-snug pt-1">{item.title}</p>
                        <p className="font-body text-sm text-charcoal-500 mt-1 leading-relaxed">{item.description}</p>
                        <time className="mt-2 inline-block text-[11px] font-medium uppercase tracking-wider text-charcoal-400">{item.date}</time>
                      </div>
                    </div>
                  ))}
                </StaggerChildren>
              </div>
            </div>
          </div>
        </div>
        <div className="pb-12 lg:pb-16">
          <ScrollReveal animation="fade-in">
            <div className="separator-gold mx-auto max-w-[80px]" />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
