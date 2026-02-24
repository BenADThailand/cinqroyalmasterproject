"use client";

import { ScrollReveal } from "@/components/animation/scroll-reveal";

interface HeadlineBandProps {
  theme: string;
  headline: string;
}

export function HeadlineBand({ theme, headline }: HeadlineBandProps) {
  return (
    <section className="bg-ivory py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-16 text-center">
        <ScrollReveal animation="fade-up">
          <p className="text-gold-500 tracking-[0.25em] uppercase text-xs font-body mb-4">
            {theme}
          </p>
        </ScrollReveal>
        <ScrollReveal animation="fade-up" delay={100}>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-semibold text-noir leading-snug italic">
            {headline}
          </h2>
        </ScrollReveal>
        <ScrollReveal animation="fade-in" delay={200}>
          <div className="mx-auto mt-8 h-px w-16 bg-gold-500" />
        </ScrollReveal>
      </div>
    </section>
  );
}
