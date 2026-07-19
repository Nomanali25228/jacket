"use client";

import React from 'react';
import { motion, type Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const, delay },
  }),
};

const lineReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: (delay: number) => ({
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.85, ease: [0.25, 0.1, 0.25, 1] as const, delay },
  }),
};

export default function TheStoryPage() {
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
              INDEX 02 — GENESIS
            </span>
          </motion.div>

          {/* Headline: THE solid / STORY outlined */}
          <div className="flex flex-col mb-6 sm:mb-8 lg:mb-10 select-none">
            <motion.div variants={lineReveal} initial="hidden" animate="visible" custom={0.1}>
              <h1
                className="text-ink uppercase m-0 p-0 leading-[0.85]"
                style={{
                  fontFamily: 'var(--font-bebas), var(--font-syne), Impact, sans-serif',
                  fontSize: 'clamp(3.5rem, 11vw, 10rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.01em',
                }}
              >
                THE
              </h1>
            </motion.div>

            <motion.div variants={lineReveal} initial="hidden" animate="visible" custom={0.3}>
              <h1
                className="uppercase m-0 p-0 leading-[0.85]"
                style={{
                  fontFamily: 'var(--font-bebas), var(--font-syne), Impact, sans-serif',
                  fontSize: 'clamp(3.5rem, 11vw, 10rem)',
                  fontWeight: 400,
                  letterSpacing: '-0.01em',
                  color: 'transparent',
                  WebkitTextStroke: 'clamp(1px, 0.12vw, 2px) #111111',
                }}
              >
                STORY
              </h1>
            </motion.div>
          </div>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
            className="text-ink max-w-[440px] leading-[1.85] mb-10 sm:mb-12"
            style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 13px)' }}
          >
            It started simply: we noticed a pattern.{' '}
            <span style={{ color: '#c13824', fontWeight: 600 }}>
              The artists creating the most visceral, authentic work were navigating severe mental health landscapes.
            </span>{' '}
            The industry steals this aesthetic. We decided to build the inverse.
          </motion.p>

        </div>
      </section>

      {/* ── BODY CONTENT ── */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-ink/20">

        {/* Left text block */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={0.6}
          className="lg:col-span-7 px-[5%] sm:px-[6%] lg:px-[7%] py-12 lg:py-20 border-b lg:border-b-0 lg:border-r border-ink/20 space-y-8"
        >
          <p
            className="text-ink leading-[1.85] max-w-xl"
            style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 13px)' }}
          >
            The industry model steals the aesthetic of underground creators without acknowledging or compensating the struggle that produced it. Corporations mood-board the pain of artists navigating psychiatric systems.
          </p>
          <p
            className="text-ink leading-[1.85] max-w-xl"
            style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 13px)' }}
          >
            We decided to build a structural inverse.{' '}
            <span style={{ color: '#c13824', fontWeight: 600 }}>
              We don't just credit the artists — we establish a direct economic pipeline to them and the organizations attempting to keep them alive.
            </span>
          </p>
          <p
            className="text-ink leading-[1.85] max-w-xl"
            style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 13px)' }}
          >
            Every garment is co-authored. A new artist is selected each month. Their vision is printed, stitched, and shipped — and they are paid directly, on every unit, without recoupment.
          </p>
        </motion.div>

        {/* Right sidebar */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="visible" custom={0.75}
          className="lg:col-span-5 px-8 lg:px-12 py-12 lg:py-20 flex flex-col justify-center bg-paper-dark"
        >
          <div className="border-l-[2px] border-[#c13824] pl-6 space-y-6">
            <div>
              <span
                className="uppercase tracking-[0.2em] text-ink/50 block mb-2"
                style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '9px' }}
              >
                FOUNDED
              </span>
              <span
                className="text-ink block"
                style={{
                  fontFamily: 'var(--font-bebas), Impact, sans-serif',
                  fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                  lineHeight: 1,
                }}
              >
                EST. 2026
              </span>
            </div>
            <div className="pt-4 border-t border-ink/10">
              <span
                className="uppercase tracking-[0.2em] text-ink/50 block mb-2"
                style={{ fontFamily: 'var(--font-mono), monospace', fontSize: '9px' }}
              >
                OPERATING
              </span>
              <span
                className="text-ink block"
                style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 12px)', lineHeight: 1.8 }}
              >
                FOUNDED IN TOKYO.<br />
                DEVELOPED IN LONDON.<br />
                OPERATING GLOBALLY.
              </span>
            </div>
          </div>
        </motion.div>

      </section>
    </div>
  );
}
