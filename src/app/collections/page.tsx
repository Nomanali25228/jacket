import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { collections, products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export const metadata = {
  title: 'COLLECTIONS | MAISON ARCHIVE',
  description: 'Examine our collections list. Winter Archive, Heritage Leathers, Utility Denim, Tactical Bomber and Streetwear Collections.',
};

export default function CollectionsPage() {
  return (
    <div className="w-full flex-1 flex flex-col bg-paper">
      
      {/* Editorial Header */}
      <section className="w-full p-6 md:p-12 lg:p-16 border-b border-ink bg-paper-dark flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-3">
          <span className="text-[10px] font-display font-bold tracking-[0.2em] text-accent-red uppercase block">ARCHIVE PORTFOLIOS</span>
          <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight text-ink uppercase leading-none">
            COLLECTION VOLUMES
          </h1>
          <p className="font-serif italic text-sm md:text-base text-ink/75 max-w-lg mt-2">
            Seasonal iterations engineered under strict directives of structure and materials. Filtered by fabric matrix and historical volume numbers.
          </p>
        </div>
        
        {/* Horizontal Mini Navigation Anchors */}
        <div className="flex flex-wrap gap-2 text-[10px] font-display font-bold tracking-widest uppercase">
          {collections.map((col) => (
            <a
              key={col.id}
              href={`#${col.id}`}
              className="p-2 border border-ink/20 hover:border-ink hover:text-accent-red transition-all"
            >
              {col.name.split(' ')[0]} VOL
            </a>
          ))}
        </div>
      </section>

      {/* Collection Loop Section */}
      <div className="w-full flex flex-col">
        {collections.map((col, idx) => {
          // Get products of this collection
          const collectionProducts = products.filter((p) => p.collection === col.id);

          return (
            <section
              key={col.id}
              id={col.id}
              className={`w-full flex flex-col scroll-mt-24 border-b border-ink ${idx % 2 === 1 ? 'bg-paper-dark/20' : 'bg-paper'}`}
            >
              {/* Collection Banner Header */}
              <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-ink/15">
                {/* Column 1: Info */}
                <div className="lg:col-span-8 p-6 md:p-12 lg:p-16 flex flex-col justify-between space-y-12">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-display font-extrabold tracking-widest text-accent-red uppercase">
                        {col.subTitle}
                      </span>
                      <span className="h-[1px] w-8 bg-ink/15" />
                      <span className="text-[9px] font-display font-bold text-ink/40 uppercase">VOL. 0{idx + 1}</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight text-ink uppercase leading-none">
                      {col.name}
                    </h2>
                  </div>

                  <p className="font-serif italic text-lg md:text-2xl text-ink/80 leading-relaxed max-w-2xl">
                    “{col.description} Built strictly in handcrafted runs using specialized tanneries.”
                  </p>

                  <div className="pt-4 flex justify-between items-baseline border-t border-ink/10">
                    <span className="text-[10px] font-display font-extrabold tracking-wider text-ink/40 uppercase">
                      ALLOCATED PIECES: {collectionProducts.length} OBJECTS
                    </span>
                    <Link
                      href={`/shop?collection=${col.id}`}
                      className="text-xs font-display font-extrabold tracking-widest hover:text-accent-red transition-all flex items-center gap-1 uppercase select-none"
                    >
                      <span>SHOP VOL. 0{idx + 1}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Column 2: Big Image Preview */}
                <div className="lg:col-span-4 relative aspect-[16/9] lg:aspect-auto min-h-[250px] lg:min-h-0 bg-paper-dark border-t lg:border-t-0 lg:border-l border-ink/15 group overflow-hidden">
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-102"
                    sizes="(max-width: 1024px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-ink/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </div>

              {/* Collection Products Sub-grid */}
              <div className="w-full p-6 md:p-12">
                <span className="text-[9px] font-display font-bold tracking-widest text-ink/40 uppercase block mb-6">
                  {col.name} // CATALOG SPECIFICATIONS
                </span>
                {collectionProducts.length === 0 ? (
                  <div className="py-8 text-center text-ink/40 font-serif italic text-sm">
                    No active product allocations for this collection currently.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink/15">
                    {collectionProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Showroom Coordinates banner */}
      <section className="w-full bg-ink text-paper py-16 px-6 md:px-12 text-center space-y-6">
        <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tighter uppercase leading-none">
          EXAMINE PIECES IN PERSON
        </h2>
        <p className="font-serif italic text-sm md:text-lg text-paper/70 max-w-xl mx-auto leading-relaxed">
          Our physical showcases match the archival design language, rendering materials of texture and brutalist steel racks.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 text-xs font-display font-bold tracking-widest pt-4">
          <Link href="/contact" className="p-3 px-6 border border-paper/30 hover:border-paper hover:bg-paper hover:text-ink transition-all uppercase">
            BOOK FLORENCE APPOINTMENT
          </Link>
          <Link href="/contact" className="p-3 px-6 border border-paper/30 hover:border-paper hover:bg-paper hover:text-ink transition-all uppercase">
            BOOK MILAN APPOINTMENT
          </Link>
        </div>
      </section>

    </div>
  );
}
