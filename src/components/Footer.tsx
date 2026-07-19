"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <footer className="w-full bg-paper border-t border-ink shrink-0">
      {/* Newsletter Section */}
      <div className="w-full border-b border-ink/15 py-12 md:py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[10px] font-display font-bold tracking-[0.2em] text-accent-red uppercase block">
              SUBSCRIBE TO DISPATCHES
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight text-ink uppercase leading-none">
              WEEKLY INTEL & LOOKBOOKS
            </h2>
            <p className="font-serif italic text-sm md:text-base text-ink/75 max-w-lg leading-relaxed">
              Receive notifications on archival restocks, limited run leather allocations, and design-room journals written from Florence.
            </p>
          </div>
          <div className="lg:col-span-6">
            {submitted ? (
              <div className="border border-accent-red p-6 text-center text-accent-red font-display text-xs font-bold tracking-widest uppercase">
                YOUR CREDENTIALS REGISTERED. WELCOME TO THE ARCHIVE.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 relative">
                <input
                  type="email"
                  required
                  placeholder="ENTER EMAIL ADDRESS FOR INTEL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-paper border-2 border-ink p-4 text-xs tracking-wider font-display font-bold focus:outline-none focus:border-accent-red uppercase placeholder:text-ink/30 px-4"
                />
                <button
                  type="submit"
                  className="btn-brutalist px-8 py-4 sm:py-0 text-xs font-bold flex items-center justify-center gap-2 group"
                >
                  <span>SUBSCRIBE</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="w-full py-16 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-10">

          {/* Brand Info Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-display font-black text-2xl tracking-tighter text-ink uppercase">
                THE JACKET STUDIO
              </span>
              <span className="text-[7px] font-display font-extrabold tracking-[0.45em] text-accent-red uppercase block">
                PREMIUM JACKET STORE
              </span>
            </Link>
            <p className="text-xs text-ink/70 leading-relaxed font-sans max-w-sm">
              An editorial project fusing heavy brutalist tailoring with classic leathercraft. We build lifelong garments using certified full-grain hides, raw Japanese selvedge denim, and modular insulation matrices.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 border border-ink/10 hover:border-ink hover:text-accent-red transition-all cursor-pointer" aria-label="Instagram">
                <svg className="w-4 h-4 text-ink fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="p-2 border border-ink/10 hover:border-ink hover:text-accent-red transition-all cursor-pointer" aria-label="X (formerly Twitter)">
                <svg className="w-4 h-4 text-ink fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="p-2 border border-ink/10 hover:border-ink hover:text-accent-red transition-all cursor-pointer" aria-label="Facebook">
                <svg className="w-4 h-4 text-ink fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Archives */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 space-y-4">
            <span className="text-[10px] font-display font-bold tracking-widest text-ink/40 uppercase block">
              ARCHIVES
            </span>
            <ul className="space-y-2 text-xs font-semibold text-ink/75 font-display tracking-wider">
              <li><Link href="/collections" className="hover:text-accent-red transition-colors block">WINTER COLLECTION</Link></li>
              <li><Link href="/collections" className="hover:text-accent-red transition-colors block">HERITAGE LEATHEARS</Link></li>
              <li><Link href="/collections" className="hover:text-accent-red transition-colors block">UTILITY DENIM</Link></li>
              <li><Link href="/collections" className="hover:text-accent-red transition-colors block">TACTICAL BOMBERS</Link></li>
              <li><Link href="/collections" className="hover:text-accent-red transition-colors block">STREETWEAR SHIELDS</Link></li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 space-y-4">
            <span className="text-[10px] font-display font-bold tracking-widest text-ink/40 uppercase block">
              SECTIONS
            </span>
            <ul className="space-y-2 text-xs font-semibold text-ink/75 font-display tracking-wider">
              <li><Link href="/shop" className="hover:text-accent-red transition-colors block">CATALOGUE INDEX</Link></li>
              <li><Link href="/about" className="hover:text-accent-red transition-colors block">OUR CHRONOLOGY</Link></li>
              <li><Link href="/contact" className="hover:text-accent-red transition-colors block">SHOWROOM INQUIRY</Link></li>
              <li><Link href="/cart" className="hover:text-accent-red transition-colors block">BAG CHECKOUT</Link></li>
            </ul>
          </div>

          {/* Column 4: Details & Care */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 space-y-4">
            <span className="text-[10px] font-display font-bold tracking-widest text-ink/40 uppercase block">
              RELATIONS
            </span>
            <ul className="space-y-2 text-xs font-semibold text-ink/75 font-display tracking-wider">
              <li><a href="#" className="hover:text-accent-red transition-colors block">SHIPPING DISPATCH</a></li>
              <li><a href="#" className="hover:text-accent-red transition-colors block">LIFETIME RETOUCHES</a></li>
              <li><a href="#" className="hover:text-accent-red transition-colors block">REFUND PROVISIONS</a></li>
              <li><a href="#" className="hover:text-accent-red transition-colors block">METRIC SIZE GUIDE</a></li>
            </ul>
          </div>

          {/* Column 5: Coordinates */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 space-y-4">
            <span className="text-[10px] font-display font-bold tracking-widest text-ink/40 uppercase block">
              COORDINATES
            </span>
            <address className="not-italic text-xs leading-relaxed text-ink/75 font-sans">
              <span className="font-semibold block text-ink">SHOWROOM FLORENCE</span>
              VIA DEI FOSSI, 4R<br />
              50123 FIRENZE, ITALY<br />
              <span className="mt-2 block font-semibold text-ink uppercase">SHOWROOM MILAN</span>
              CORSO VENEZIA, 12<br />
              20121 MILANO, ITALY
            </address>
          </div>

        </div>
      </div>

      {/* Ticker copyright */}
      <div className="w-full bg-paper border-t border-ink/15 py-6 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] font-display font-extrabold tracking-widest text-ink/40 uppercase">
          <span>© 2026 THE JACKET STUDIO LTD. ALL ARCHIVAL RIGHTS SECURED.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-ink transition-colors">T&C REGULATIONS</a>
            <span>/</span>
            <a href="#" className="hover:text-ink transition-colors">PRIVACY MATRIX</a>
            <span>/</span>
            <a href="#" className="hover:text-ink transition-colors">ACCESSIBILITY PROTOCOLS</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
