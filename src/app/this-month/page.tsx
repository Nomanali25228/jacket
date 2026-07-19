import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'THIS MONTH | CREATIVE DISORDER',
  description: 'Case No. 001 - Featured Artist of the month.',
};

export default function ThisMonthPage() {
  return (
    <div className="w-full min-h-screen bg-paper flex flex-col border-b border-ink/20">
      
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 flex-1">
        
        {/* Content Side */}
        <div className="lg:col-span-6 p-8 md:p-12 xl:p-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-ink/20">
          <div className="mb-8">
            <div className="border border-ink/30 px-3 py-1.5 text-[9px] md:text-[10px] uppercase font-mono tracking-[0.2em] text-ink/70 inline-block bg-ink/5">
              INDEX 04 — CURRENT EXHIBITION
            </div>
          </div>

          <h1 className="text-[3.5rem] sm:text-[5rem] xl:text-[6.5rem] font-display font-black uppercase text-ink leading-[0.85] tracking-tight mb-4">
            CASE <span className="text-transparent [-webkit-text-stroke:1px_#111111] md:[-webkit-text-stroke:2px_#111111]">001</span>
          </h1>
          <h2 className="font-mono text-lg md:text-xl font-bold uppercase tracking-widest text-[#c13824] mb-10">FEATURED ARTIST</h2>

          <div className="border-l-[3px] border-ink pl-6 mb-12">
            <p className="font-mono text-xs sm:text-sm text-ink max-w-lg leading-[1.8] mb-6">
              Our inaugural drop partners with an anonymous digital archivist operating out of Eastern Europe. Their work interrogates the isolation of the hyper-connected era and the physical deterioration of digital memories.
            </p>
            <p className="font-mono text-xs sm:text-sm text-ink max-w-lg leading-[1.8]">
              The design spans across our heavy-weight organic French Terry cotton, printed using a discharge technique that bleaches the art directly into the fabric's DNA.
            </p>
          </div>

          <Link href="/join" className="group border border-ink text-ink px-8 py-4 font-mono text-xs tracking-widest uppercase hover:bg-ink hover:text-paper transition-all w-max flex items-center gap-4">
            <span>SUBSCRIBE FOR DROP C001</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        {/* Feature Visual Side */}
        <div className="lg:col-span-6 bg-paper-dark relative aspect-square lg:aspect-auto w-full p-8 md:p-12 flex items-center justify-center">
          <div className="relative w-full max-w-[450px] aspect-[4/5] border border-ink/20 shadow-2xl bg-paper">
             <Image
                src="/images/shearling-aviator.png"
                alt="Case 001 Featured Art Piece"
                fill
                className="object-cover grayscale contrast-125"
                priority
              />
              <div className="absolute top-4 right-4 bg-paper px-3 py-1 text-[8px] font-mono tracking-widest uppercase border border-ink">EXHIBIT A</div>
          </div>
        </div>

      </div>
    </div>
  );
}
