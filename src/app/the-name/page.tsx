"use client";

import React from 'react';
import { motion, type Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const, delay },
  }),
};

const lineReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: (delay: number) => ({
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.85, ease: [0.25, 0.1, 0.25, 1] as const, delay },
  }),
};

export default function TheNamePage() {
  return (
    <div className="w-full flex flex-col bg-paper">

      {/* ── HERO ── */}
      <section className="w-full border-b border-ink/20 px-[5%] sm:px-[6%] lg:px-[7%] pt-8 sm:pt-12 lg:pt-14 pb-10 sm:pb-14 lg:pb-16">
        <div style={{ maxWidth: '900px' }}>

          {/* Badge */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0} className="mb-6 sm:mb-8 lg:mb-10">
            <span
              className="border border-ink/30 px-3 py-[5px] text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-ink/60 inline-block"
              style={{ fontFamily: 'var(--font-mono), monospace' }}
            >
              INDEX 01 — IDENTITY
            </span>
          </motion.div>

          {/* Headline: THE NAME solid / ORIGIN outlined — smaller clamp */}
          <div className="flex flex-col mb-6 sm:mb-8 select-none">
            <motion.div variants={lineReveal} initial="hidden" animate="visible" custom={0.1}>
              <h1
                className="text-ink uppercase m-0 p-0 leading-[0.85]"
                style={{
                  fontFamily: 'var(--font-bebas), var(--font-syne), Impact, sans-serif',
                  fontSize: 'clamp(3.2rem, 9.5vw, 8.5rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.01em',
                }}
              >
                THE NAME
              </h1>
            </motion.div>

            <motion.div variants={lineReveal} initial="hidden" animate="visible" custom={0.3}>
              <h1
                className="uppercase m-0 p-0 leading-[0.85]"
                style={{
                  fontFamily: 'var(--font-bebas), var(--font-syne), Impact, sans-serif',
                  fontSize: 'clamp(3.2rem, 9.5vw, 8.5rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.01em',
                  color: 'transparent',
                  WebkitTextStroke: 'clamp(1px, 0.12vw, 1.8px) #111111',
                }}
              >
                ORIGIN
              </h1>
            </motion.div>
          </div>

          {/* Description */}
          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={0.5}
            className="text-ink max-w-[440px] leading-[1.85] mb-10 sm:mb-12"
            style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 13px)' }}
          >
            The term{' '}
            <span style={{ color: '#c13824', fontWeight: 600 }}>
              "CREATIVE DISORDER"
            </span>{' '}
            isn't a romanticization of pain. It is an acknowledgment of the chaotic wiring that often accompanies profound artistic expression.
          </motion.p>

        </div>
      </section>

      {/* ── BODY ── */}
      <section className="w-full border-b border-ink/20 px-[5%] sm:px-[6%] lg:px-[7%] py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 max-w-[900px]">

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.6} className="space-y-6">
            <p
              className="text-ink leading-[1.85]"
              style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 13px)' }}
            >
              We live in a world that medicates the margin and standardizes the mind. But the most culturally significant shifts in art, fashion, and design have always been authored by those who think irregularly.
            </p>
            <p
              className="text-ink leading-[1.85]"
              style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 13px)' }}
            >
              <span style={{ color: '#c13824', fontWeight: 600 }}>
                Our name is a permanent manifesto.
              </span>{' '}
              A reminder that perfection is sterile, and true innovation requires a calculated disruption of the norm.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.75}>
            <div className="border-l-[2px] border-[#c13824] pl-6 space-y-6">
              <blockquote
                className="text-ink leading-[1.7] italic"
                style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 13px)' }}
              >
                "Perfection is sterile. Every flawless surface hides a dead idea."
              </blockquote>
              <span
                className="uppercase tracking-widest text-ink/40 block"
                style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '8px' }}
              >
                — CREATIVE DISORDER MANIFESTO, 2026
              </span>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
