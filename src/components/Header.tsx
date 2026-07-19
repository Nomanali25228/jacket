"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'THE NAME', href: '/the-name' },
    { name: 'THE STORY', href: '/the-story' },
    { name: 'THE SPLIT', href: '/the-split' },
    { name: 'THIS MONTH', href: '/this-month' }
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-paper text-ink border-b border-ink/20">
        <div className="w-full flex items-center justify-between px-4 sm:px-8 md:px-12" style={{ height: 'clamp(56px, 8vw, 96px)' }}>

          {/* Left Brand Logo — always visible, never cut */}
          <Link
            href="/"
            className="flex items-center gap-2 font-display font-black uppercase tracking-tighter leading-none whitespace-nowrap shrink-0"
            style={{ fontSize: 'clamp(11px, 2vw, 22px)' }}
          >
            <span
              className="rounded-full bg-accent-red block shrink-0"
              style={{ width: 'clamp(6px, 1vw, 12px)', height: 'clamp(6px, 1vw, 12px)' }}
            />
            CREATIVE DISORDER
          </Link>

          {/* Desktop Center Nav */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-12 font-mono text-[10px] tracking-widest uppercase">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-accent-red transition-colors whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Button */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/join"
              className="font-mono text-[10px] tracking-widest uppercase border border-ink px-5 py-2 hover:bg-ink hover:text-paper transition-colors whitespace-nowrap"
            >
              JOIN THE DROP
            </Link>
          </div>

          {/* Mobile: Hamburger only on right */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -mr-1 text-ink hover:text-accent-red transition-colors shrink-0"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-ink lg:hidden cursor-pointer"
            />
            {/* Left Sidebar Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-[280px] bg-paper shadow-2xl border-r border-ink/20 flex flex-col p-6"
            >
              <div className="flex justify-between items-center pb-6 border-b border-ink/20">
                <div className="flex items-center gap-2 font-display font-black text-sm tracking-tighter uppercase">
                  <span className="w-2 h-2 rounded-full bg-accent-red block" />
                  <span>CREATIVE DISORDER</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="p-1 -mr-1">
                  <X className="w-5 h-5 text-ink" />
                </button>
              </div>
              
              <nav className="flex flex-col gap-6 pt-8 flex-1">
                {navLinks.map(link => (
                  <Link key={link.name} href={link.href} className="font-mono text-xs tracking-widest uppercase hover:text-accent-red transition-colors" onClick={() => setMobileMenuOpen(false)}>
                    {link.name}
                  </Link>
                ))}
                
                <div className="mt-8">
                  <Link href="/join" className="inline-block font-mono text-[10px] tracking-widest uppercase border border-ink px-6 py-2.5 hover:bg-ink hover:text-paper transition-colors" onClick={() => setMobileMenuOpen(false)}>
                    JOIN THE DROP
                  </Link>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
