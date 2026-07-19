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

export function HeroSection() {
  return (
    <section
      id="hero-section"
      className="w-full bg-paper border-b border-ink/20"
    >
      {/* All content left-aligned, max 60% width on desktop */}
      <div
        className="px-[5%] sm:px-[6%] lg:px-[7%] pt-8 sm:pt-12 lg:pt-14 pb-10 sm:pb-14 lg:pb-16"
        style={{ maxWidth: '900px' }}
      >

        {/* Badge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-6 sm:mb-8 lg:mb-10"
        >
          <span
            className="border border-ink/30 px-3 py-[5px] text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-ink/60 inline-block"
            style={{ fontFamily: 'var(--font-mono), monospace' }}
          >
            CASE NO. 001 — OPEN FILE
          </span>
        </motion.div>

        {/* Headline — JACKET solid + COLLECTION outline */}
        <div className="flex flex-col mb-6 sm:mb-8 lg:mb-10 select-none">

          <motion.div
            variants={lineReveal}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <h1
              className="text-ink uppercase m-0 p-0 leading-[0.85]"
              style={{
                fontFamily: 'var(--font-bebas), var(--font-syne), Impact, sans-serif',
                fontSize: 'clamp(3.5rem, 11vw, 10rem)',
                fontWeight: 400,
                letterSpacing: '-0.01em',
              }}
            >
              JACKET
            </h1>
          </motion.div>

          <motion.div
            variants={lineReveal}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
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
              COLLECTION
            </h1>
          </motion.div>
        </div>

        {/* Description paragraph */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.5}
          className="text-ink max-w-[440px] leading-[1.85] mb-10 sm:mb-12 lg:mb-14"
          style={{
            fontFamily: 'var(--font-mono), monospace',
            fontSize: 'clamp(10px, 1vw, 13px)',
          }}
        >
          A streetwear label built on one idea:{' '}
          <span style={{ color: '#c13824', fontWeight: 600 }}>
            art and mental illness can share the same sentence, and the same hanger.
          </span>{' '}
          Every piece is designed by a different artist we found on the internet — a new one, every month.
        </motion.p>

        {/* Stats Row */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0.7}
          className="flex flex-row flex-wrap gap-y-6"
        >
          {[
            { value: '20%', label: 'TO THE ARTIST' },
            { value: '10%', label: 'TO MENTAL HEALTH ORGS' },
            { value: '01',  label: 'NEW ARTIST / MONTH' },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col"
              style={{
                borderLeft: '2px solid #c13824',
                paddingLeft: '12px',
                paddingRight: i < 2 ? 'clamp(24px, 4vw, 56px)' : '0',
              }}
            >
              <span
                className="text-ink block leading-none mb-1"
                style={{
                  fontFamily: 'var(--font-bebas), Impact, sans-serif',
                  fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
                  letterSpacing: '-0.01em',
                }}
              >
                {stat.value}
              </span>
              <span
                className="uppercase tracking-widest block"
                style={{
                  fontFamily: 'var(--font-mono), monospace',
                  fontSize: 'clamp(7px, 0.7vw, 9px)',
                  color: '#111111',
                  opacity: 0.5,
                  maxWidth: '110px',
                  lineHeight: 1.5,
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
