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

const splits = [
  {
    percent: '20%',
    outlined: false,
    title: 'DIRECT TO THE ARTIST',
    body: 'One fifth of all gross revenue from every drop goes directly to the underground artist who contributed the featured piece. No caps. No shady recoupments. Instant liquidation.',
    tag: 'TRANSPARENCY INITIATIVE',
    borderColor: '#c13824',
  },
  {
    percent: '10%',
    outlined: true,
    title: 'TO MENTAL HEALTH ORGS',
    body: 'We allocate a tenth of the drop revenue strictly to vetted non-profit organizations operating in proactive mental healthcare and psychiatric harm reduction.',
    tag: 'COMMUNITY INFRASTRUCTURE',
    borderColor: '#111111',
  },
  {
    percent: '70%',
    outlined: true,
    title: 'PRODUCTION & BRAND',
    body: 'The remainder builds the heavy-grade blanks, funds the cut-and-sew operations, handles worldwide logistics, and keeps the Creative Disorder engine operational for the next month.',
    tag: 'OPERATIONAL SUSTAINABILITY',
    borderColor: '#111111',
  },
];

export default function TheSplitPage() {
  return (
    <div className="w-full flex flex-col bg-paper">

      {/* ── HERO ── */}
      <section className="w-full border-b border-ink/20 px-[5%] sm:px-[6%] lg:px-[7%] pt-8 sm:pt-12 lg:pt-14 pb-10 sm:pb-14 lg:pb-16">
        <div style={{ maxWidth: '900px' }}>

          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0} className="mb-6 sm:mb-8 lg:mb-10">
            <span
              className="border border-ink/30 px-3 py-[5px] text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-ink/60 inline-block"
              style={{ fontFamily: 'var(--font-mono), monospace' }}
            >
              INDEX 03 — ECONOMICS
            </span>
          </motion.div>

          <div className="flex flex-col mb-6 sm:mb-8 select-none">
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
                SPLIT
              </h1>
            </motion.div>
          </div>

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={0.5}
            className="text-ink max-w-[440px] leading-[1.85]"
            style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 'clamp(10px, 1vw, 13px)' }}
          >
            Every dollar is accounted for.{' '}
            <span style={{ color: '#c13824', fontWeight: 600 }}>
              No hidden fees. No VC extraction. A direct economic loop between the brand, the artist, and the cause.
            </span>
          </motion.p>

        </div>
      </section>

      {/* ── SPLIT CARDS ── */}
      <section className="w-full grid grid-cols-1 md:grid-cols-3 border-b border-ink/20">
        {splits.map((s, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.6 + i * 0.15}
            className="flex flex-col p-8 lg:p-10 border-b md:border-b-0 border-ink/20"
            style={{
              borderRight: i < 2 ? '1px solid rgba(17,17,17,0.12)' : 'none',
              background: i === 1 ? 'rgba(17,17,17,0.025)' : 'transparent',
            }}
          >
            {/* Big percent */}
            <span
              className="block leading-none mb-3"
              style={{
                fontFamily: 'var(--font-bebas), Impact, sans-serif',
                fontSize: 'clamp(3rem, 7vw, 6rem)',
                color: s.outlined ? 'transparent' : '#111111',
                WebkitTextStroke: s.outlined ? '1.5px #111111' : 'none',
                letterSpacing: '-0.01em',
              }}
            >
              {s.percent}
            </span>

            {/* Title */}
            <span
              className="block mb-4 text-ink"
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: 'clamp(9px, 0.9vw, 11px)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}
            >
              {s.title}
            </span>

            {/* Body */}
            <p
              className="text-ink/70 leading-[1.8] flex-1"
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: 'clamp(9px, 0.85vw, 11px)',
              }}
            >
              {s.body}
            </p>

            {/* Bottom tag */}
            <div
              className="mt-8 pt-4"
              style={{ borderTop: `2px solid ${s.borderColor}` }}
            >
              <span
                className="uppercase tracking-widest"
                style={{
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: '8px',
                  color: '#111111',
                  opacity: 0.4,
                }}
              >
                {s.tag}
              </span>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
