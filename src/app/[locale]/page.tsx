"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/animation/scroll-reveal";
import { StaggerChildren } from "@/components/animation/stagger-children";
import { AnimatedCounter } from "@/components/animation/animated-counter";

export default function LandingPage() {
  const t = useTranslations("landing");

  return (
    <main>
      {/* ── Section 1: Full-Viewport Hero ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with slow zoom */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-noir via-charcoal-900 to-charcoal-800 animate-slow-zoom origin-center"
          aria-hidden="true"
        />

        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-noir/70 via-noir/40 to-noir"
          aria-hidden="true"
        />

        {/* Staggered content reveal */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <StaggerChildren interval={200} animation="fade-up" className="flex flex-col items-center">
            {/* Gold rule */}
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

            {/* Overline */}
            <p className="mt-8 text-gold-500 tracking-[0.3em] uppercase text-sm font-body">
              Cinq Royal
            </p>

            {/* Heading */}
            <h1 className="mt-6 font-heading text-5xl md:text-7xl font-bold leading-tight text-ivory">
              {t("hero.title")}
            </h1>

            {/* Subtitle */}
            <p className="mt-6 text-charcoal-300 text-lg md:text-xl max-w-2xl leading-relaxed">
              {t("hero.subtitle")}
            </p>

            {/* CTA */}
            <Link
              href="/register"
              className="mt-12 inline-block bg-gold-500 text-noir px-10 py-4 text-sm tracking-widest uppercase font-medium hover:bg-gold-400 transition-colors rounded-sm btn-shimmer"
            >
              {t("hero.cta")}
            </Link>
          </StaggerChildren>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float-up">
            <ChevronDown className="size-6 text-charcoal-400" />
          </div>
        </div>
      </section>

      {/* ── Section 2: Animated Stats ── */}
      <section className="bg-charcoal-900 py-20">
        <StaggerChildren interval={150} className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl text-gold-500 mb-2">
              <AnimatedCounter target={18} />
            </div>
            <div className="separator-gold mx-auto max-w-[40px] mb-3" />
            <div className="text-charcoal-400 text-sm tracking-wider uppercase">
              Residences
            </div>
          </div>

          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl text-gold-500 mb-2">
              <AnimatedCounter target={27} />
            </div>
            <div className="separator-gold mx-auto max-w-[40px] mb-3" />
            <div className="text-charcoal-400 text-sm tracking-wider uppercase">
              Holes of Golf
            </div>
          </div>

          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl text-gold-500 mb-2">
              <AnimatedCounter target={48} />
            </div>
            <div className="separator-gold mx-auto max-w-[40px] mb-3" />
            <div className="text-charcoal-400 text-sm tracking-wider uppercase">
              Acres
            </div>
          </div>

          <div className="text-center">
            <div className="font-heading text-4xl md:text-5xl text-gold-500 mb-2">
              <AnimatedCounter target={18} />
            </div>
            <div className="separator-gold mx-auto max-w-[40px] mb-3" />
            <div className="text-charcoal-400 text-sm tracking-wider uppercase">
              Families
            </div>
          </div>
        </StaggerChildren>
      </section>

      {/* ── Section 3: Exclusivity Statement ── */}
      <section className="py-28 bg-ivory">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal animation="fade-up">
            <h2 className="font-heading text-3xl md:text-5xl mb-8">
              {t("exclusivity.title")}
            </h2>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={200}>
            <p className="text-charcoal-500 text-lg leading-relaxed max-w-2xl mx-auto">
              {t("exclusivity.description")}
            </p>
          </ScrollReveal>

          <ScrollReveal animation="fade-in" delay={400}>
            <div className="separator-gold mt-12 max-w-xs mx-auto" />
          </ScrollReveal>
        </div>
      </section>

      {/* ── Section 4: Residence Preview ── */}
      <section className="py-24 bg-pearl">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-16">
              <p className="text-gold-500 tracking-[0.3em] uppercase text-sm font-body mb-4">
                The Collection
              </p>
              <h2 className="font-heading text-3xl md:text-5xl">
                {t("lifestyle.title")}
              </h2>
            </div>
          </ScrollReveal>

          {/* Residence 1 — image left */}
          <div className="grid md:grid-cols-5 gap-8 lg:gap-16 items-center">
            <ScrollReveal animation="slide-left" className="md:col-span-3">
              <div className="aspect-[4/3] bg-charcoal-100 rounded-sm overflow-hidden flex items-center justify-center">
                <span className="text-charcoal-400 text-sm">Residence Image</span>
              </div>
            </ScrollReveal>
            <StaggerChildren interval={100} animation="fade-up" className="md:col-span-2 space-y-4">
              <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body">Residence I</p>
              <h3 className="font-heading text-2xl md:text-3xl">The Founder&apos;s Retreat</h3>
              <div className="h-px w-12 bg-gold-500" />
              <p className="text-charcoal-500 leading-relaxed">
                A sanctuary of space and light, where architecture meets the landscape in perfect harmony.
              </p>
              <p className="text-charcoal-400 text-sm">5 Bedrooms &middot; 6 Bathrooms &middot; 8,200 ft&sup2;</p>
            </StaggerChildren>
          </div>

          {/* Residence 2 — image right */}
          <div className="grid md:grid-cols-5 gap-8 lg:gap-16 items-center">
            <StaggerChildren interval={100} animation="fade-up" className="md:col-span-2 space-y-4 md:order-1">
              <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body">Residence II</p>
              <h3 className="font-heading text-2xl md:text-3xl">The Diplomat&apos;s Villa</h3>
              <div className="h-px w-12 bg-gold-500" />
              <p className="text-charcoal-500 leading-relaxed">
                Graceful proportions and timeless materials create a residence worthy of international distinction.
              </p>
              <p className="text-charcoal-400 text-sm">4 Bedrooms &middot; 5 Bathrooms &middot; 7,400 ft&sup2;</p>
            </StaggerChildren>
            <ScrollReveal animation="slide-right" className="md:col-span-3 md:order-2">
              <div className="aspect-[4/3] bg-charcoal-100 rounded-sm overflow-hidden flex items-center justify-center">
                <span className="text-charcoal-400 text-sm">Residence Image</span>
              </div>
            </ScrollReveal>
          </div>

          {/* Residence 3 — image left */}
          <div className="grid md:grid-cols-5 gap-8 lg:gap-16 items-center">
            <ScrollReveal animation="slide-left" className="md:col-span-3">
              <div className="aspect-[4/3] bg-charcoal-100 rounded-sm overflow-hidden flex items-center justify-center">
                <span className="text-charcoal-400 text-sm">Residence Image</span>
              </div>
            </ScrollReveal>
            <StaggerChildren interval={100} animation="fade-up" className="md:col-span-2 space-y-4">
              <p className="text-gold-500 tracking-[0.2em] uppercase text-xs font-body">Residence III</p>
              <h3 className="font-heading text-2xl md:text-3xl">The Horizon Estate</h3>
              <div className="h-px w-12 bg-gold-500" />
              <p className="text-charcoal-500 leading-relaxed">
                Commanding views across the golf course, where every sunrise unfolds as a private performance.
              </p>
              <p className="text-charcoal-400 text-sm">5 Bedrooms &middot; 7 Bathrooms &middot; 9,100 ft&sup2;</p>
            </StaggerChildren>
          </div>

          {/* View The Collection CTA */}
          <ScrollReveal animation="fade-up" className="text-center">
            <Link
              href="/register"
              className="inline-block border border-gold-500 text-gold-600 px-10 py-4 text-sm tracking-widest uppercase hover:bg-gold-500 hover:text-noir transition-colors rounded-sm"
            >
              View The Collection
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Section 5: Lifestyle Parallax Band ── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900 via-noir to-charcoal-800" aria-hidden="true" />
        <div className="absolute inset-0 bg-noir/60" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal animation="fade-in">
            <blockquote className="font-heading text-2xl md:text-4xl italic leading-relaxed text-ivory">
              &ldquo;Home is not a place. It is a feeling of belonging to a legacy that endures.&rdquo;
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Section 6: Exclusive Invitation CTA ── */}
      <section id="roles" className="py-24 bg-noir">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal animation="fade-up" className="text-center mb-16">
            <p className="text-gold-500 tracking-[0.3em] uppercase text-sm font-body mb-4">
              Begin Your Journey
            </p>
            <h2 className="font-heading text-3xl md:text-5xl text-ivory">
              {t("roles.title")}
            </h2>
          </ScrollReveal>

          <StaggerChildren interval={150} animation="scale-in" className="grid md:grid-cols-2 gap-8">
            {(["buyer", "agent"] as const).map((role) => (
              <div
                key={role}
                className="backdrop-blur-sm bg-white/5 border border-white/10 p-10 rounded-sm hover:border-gold-500/40 transition-all duration-300 group"
              >
                <h3 className="font-heading text-2xl mb-4 text-ivory">
                  {t(`roles.${role}.title`)}
                </h3>
                <p className="text-charcoal-400 mb-8 leading-relaxed">
                  {t(`roles.${role}.description`)}
                </p>
                <Link
                  href={`/register?role=${role}`}
                  className="inline-block border border-gold-500 text-gold-500 px-8 py-3 text-sm tracking-widest uppercase hover:bg-gold-500 hover:text-noir transition-colors rounded-sm"
                >
                  {t(`roles.${role}.cta`)}
                </Link>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-noir text-charcoal-400 py-16 border-t border-charcoal-800">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-gold-500 tracking-[0.3em] uppercase text-sm mb-4">
            Cinq Royal
          </p>
          <p className="text-sm">
            An exclusive development by AD. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
