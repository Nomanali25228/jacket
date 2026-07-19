import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ShieldCheck, Truck, RefreshCw, Scissors } from 'lucide-react';
import { products, collections } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { HeroSection } from '@/components/HeroSection';

export const metadata = {
  title: 'MAISON ARCHIVE | The Premium Jacket Studio',
  description: 'Explore our latest Winter Archive, Heritage Leathers, and Japanese Selvedge Denim collections. Constructed under rigorous standards of design and durability.',
};

export default function HomePage() {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="w-full flex flex-col bg-paper border-b border-ink/15">

      {/* SECTION 1: Editorial Hero */}
      <HeroSection />


      {/* SECTION 2: Structural Brand Manifesto / Core Values */}
      <section className="w-full bg-paper border-b border-ink grid grid-cols-1 md:grid-cols-3">
        <div className="p-8 border-b md:border-b-0 md:border-r border-ink/15 space-y-4">
          <Scissors className="w-6 h-6 text-accent-red" />
          <h3 className="font-display font-bold text-sm tracking-widest text-ink uppercase">RESTRICTED EDITIONS</h3>
          <p className="text-xs text-ink/70 leading-relaxed font-sans">
            To prevent overproduction and preserve material exclusivity, each jacket is individually numbered upon stitching completion. No restocks are guaranteed once an allocation closes.
          </p>
        </div>
        <div className="p-8 border-b md:border-b-0 md:border-r border-ink/15 space-y-4">
          <ShieldCheck className="w-6 h-6 text-accent-red" />
          <h3 className="font-display font-bold text-sm tracking-widest text-ink uppercase">HERITAGE MATRICES</h3>
          <p className="text-xs text-ink/70 leading-relaxed font-sans">
            Hides are sourced exclusively from Florence tanneries certifying gold-standard clean process water. Buttons are cast in sand molds utilizing recycled oxidized iron.
          </p>
        </div>
        <div className="p-8 space-y-4">
          <RefreshCw className="w-6 h-6 text-accent-red" />
          <h3 className="font-display font-bold text-sm tracking-widest text-ink uppercase">LIFETIME RETOUCHES</h3>
          <p className="text-xs text-ink/70 leading-relaxed font-sans">
            Every garment carries a lifelong restoration warranty. Bring your piece to any designated showroom in Italy for stitching reinforcement or wax re-proofing free of charge.
          </p>
        </div>
      </section>

      {/* SECTION 3: Featured Catalog Grid (4 main curated pieces) */}
      <section className="w-full py-16 px-6 md:px-12 border-b border-ink">
        <div className="max-w-[1440px] mx-auto space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 border-b border-ink pb-6">
            <div>
              <span className="text-[10px] font-display font-bold tracking-[0.2em] text-accent-red uppercase">SEASONAL SPECIFICATION</span>
              <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight text-ink uppercase leading-none mt-1">
                FEATURED OBJECTS
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-display font-extrabold tracking-widest hover:text-accent-red transition-colors flex items-center gap-1.5 uppercase pb-1 border-b border-ink hover:border-accent-red"
            >
              <span>EXPLORE ALL ARCHIVES ({products.length})</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/15">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Double Campaign Editorial Grid */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-ink">
        {/* Left Side: Campaign Text and Typography */}
        <div className="lg:col-span-7 bg-paper-dark p-8 md:p-16 lg:p-20 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-ink space-y-16">
          <div>
            <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase">THE DESIGN PROCESS</span>
            <blockquote className="font-serif italic text-3xl md:text-5xl text-ink leading-tight mt-6">
              “We build from the yarn upward. We do not paint over the cracks; we let the raw margins speak. Beauty lies in the functional scar.”
            </blockquote>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-ink/20">
            <div className="space-y-2">
              <span className="text-xs font-display font-bold tracking-wide text-ink uppercase">THE FLORENTINE HARNESS</span>
              <p className="text-xs text-ink/75 leading-relaxed">
                By integrating secondary nylon webbing lines directly to inner canvas frames, our outerwear transfers its center of gravity. Designed to release quickly when crossing indoor thresholds.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-display font-bold tracking-wide text-ink uppercase">JAPANESE DENIMS</span>
              <p className="text-xs text-ink/75 leading-relaxed">
                Woven on traditional shuttle looms in Kojima, our denim fibers present heavy slub textures. Hand-waxed using natural beeswax to deliver high water repelling thresholds.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Brutalist split visual grid */}
        <div className="lg:col-span-5 grid grid-rows-2">
          {/* Top row image */}
          <div className="relative aspect-[16/9] lg:aspect-auto w-full bg-paper-dark group overflow-hidden border-b border-ink">
            <Image
              src="/images/leather-trench.png"
              alt="Heavy Leather tailoring detail"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-102"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-ink/10 group-hover:bg-transparent transition-colors duration-500" />
            <span className="absolute bottom-4 left-4 bg-paper py-1 px-3 text-[9px] font-display font-bold border border-ink text-ink uppercase tracking-wider">
              MATERIAL SPEC 02 / CALFSKIN
            </span>
          </div>

          {/* Bottom row image */}
          <div className="relative aspect-[16/9] lg:aspect-auto w-full bg-paper-dark group overflow-hidden">
            <Image
              src="/images/denim-worker.png"
              alt="Raw denim weaving detailing"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-102"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-ink/10 group-hover:bg-transparent transition-colors duration-500" />
            <span className="absolute bottom-4 left-4 bg-paper py-1 px-3 text-[9px] font-display font-bold border border-ink text-ink uppercase tracking-wider">
              MATERIAL SPEC 03 / SELVEDGE INDIGO
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 5: Collections Index Grid */}
      <section className="w-full py-16 px-6 md:px-12 border-b border-ink">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="text-center md:text-left space-y-2 border-b border-ink pb-6">
            <span className="text-[10px] font-display font-bold tracking-[0.2em] text-accent-red uppercase">ARCHIVAL PORTFOLIOS</span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-ink uppercase leading-none">
              DESIGN COLLECTIONS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.slice(0, 3).map((col) => (
              <div
                key={col.id}
                className="border border-ink bg-paper p-6 hover:bg-paper-dark hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-[420px] group"
              >
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-display font-extrabold tracking-widest text-accent-red">
                      {col.subTitle}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-ink/30 group-hover:text-ink transition-colors" />
                  </div>
                  <h3 className="font-display font-black text-3xl tracking-tight text-ink uppercase mt-3">
                    {col.name}
                  </h3>
                  <p className="text-xs text-ink/75 leading-relaxed font-serif italic mt-3 max-w-sm">
                    {col.description}
                  </p>
                </div>

                <div className="relative w-full h-[200px] mt-6 bg-paper-dark overflow-hidden border border-ink/10">
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    className="object-cover group-hover:scale-102 transition-transform duration-500"
                    sizes="320px"
                  />
                </div>

                <Link
                  href={`/collections#${col.id}`}
                  className="btn-brutalist w-full py-3 text-[10px] tracking-widest font-extrabold uppercase mt-6"
                >
                  VIEW COLLECTION ARCHIVE
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Magazine Print Testimonials */}
      <section className="w-full bg-paper border-b border-ink py-16 md:py-24 px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-4 space-y-4">
          <span className="text-[10px] font-display font-bold tracking-[0.2em] text-accent-red uppercase block">
            THE CRITICAL VOICES
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-black tracking-tight text-ink uppercase leading-none">
            PRESS HIGHLIGHTS
          </h2>
          <p className="text-xs text-ink/70 leading-relaxed">
            Reviews from major luxury publication journals covering our experimental tailors.
          </p>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-ink/15 p-8 bg-paper-dark space-y-6">
            <p className="font-serif italic text-lg text-ink/90 leading-relaxed">
              “MAISON ARCHIVE strips away standard brand hype, delivering jackets of absolute raw structural beauty. The Combat Aviator is heavy, imposing, and perfectly tailored.”
            </p>
            <div className="border-t border-ink/10 pt-4 flex justify-between items-center text-[10px] font-display font-bold tracking-wider text-ink/50 uppercase">
              <span>DESIGN JOURNAL MONOCLE</span>
              <span className="text-accent-red">★ ★ ★ ★ ★</span>
            </div>
          </div>

          <div className="border border-ink/15 p-8 bg-paper-dark space-y-6">
            <p className="font-serif italic text-lg text-ink/90 leading-relaxed">
              “The architectural border curves on their leather trench coat create a distinct graphic line in motion. A brutalist masterworks project that feels incredibly premium.”
            </p>
            <div className="border-t border-ink/10 pt-4 flex justify-between items-center text-[10px] font-display font-bold tracking-wider text-ink/50 uppercase">
              <span>HYPEBEAST LUXURY</span>
              <span className="text-accent-red">★ ★ ★ ★ ★</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Dispatch Coordinates (Trust Badges row) */}
      <section className="w-full bg-ink text-paper py-10 px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div className="space-y-1.5">
          <span className="text-accent-red font-display text-xs font-black tracking-widest block">EXPRESS SHIPMENT</span>
          <span className="text-[10px] text-paper/70 font-serif italic block">Complimentary premium Courier</span>
        </div>
        <div className="space-y-1.5 border-l border-paper/10">
          <span className="text-accent-red font-display text-xs font-black tracking-widest block">28-DAY COMPLIANCE</span>
          <span className="text-[10px] text-paper/70 font-serif italic block">Worldwide returns and retouches</span>
        </div>
        <div className="space-y-1.5 border-l border-paper/10">
          <span className="text-accent-red font-display text-xs font-black tracking-widest block">RAW RECYCLABILITY</span>
          <span className="text-[10px] text-paper/70 font-serif italic block">100% circular packaging</span>
        </div>
        <div className="space-y-1.5 border-l border-paper/10">
          <span className="text-accent-red font-display text-xs font-black tracking-widest block">AUTHENTIC MATRIX</span>
          <span className="text-[10px] text-paper/70 font-serif italic block">Blockchain traceable hides</span>
        </div>
      </section>
      
    </div>
  );
}
