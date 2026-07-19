"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '@/context/CartContext';
import { X, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/data/products';
import { Product } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useCart();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setResults([]);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    const filtered = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.categoryLabel.toLowerCase().includes(query.toLowerCase()) ||
        product.tagline.toLowerCase().includes(query.toLowerCase()) ||
        product.collectionLabel.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-black cursor-pointer"
          />

          {/* Modal Container */}
          <div className="flex min-h-screen items-start justify-center p-4 pt-[10vh]">
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative z-50 w-full max-w-2xl bg-paper border border-ink p-6 shadow-2xl space-y-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsSearchOpen(false)}
                className="absolute top-4 right-4 p-2 border border-ink/5 hover:border-ink transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5 text-ink" />
              </button>

              {/* Title Section */}
              <div className="pb-2 border-b border-ink/10">
                <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase">CATALOGUE QUERY</span>
                <h2 className="text-xl font-display font-extrabold tracking-tight text-ink uppercase">SEARCH ARCHIVES</h2>
              </div>

              {/* Form Input */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="ENTER KEYWORDS (E.G. SHEARLING, TRENCH, DENIM...)"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-paper border-2 border-ink p-4 pl-12 text-sm tracking-wider font-display font-bold focus:outline-none focus:border-accent-red placeholder:text-ink/30 px-3 uppercase"
                />
              </div>

              {/* Results Container */}
              <div className="max-h-[50vh] overflow-y-auto space-y-4 pr-2">
                {query && results.length === 0 ? (
                  <div className="py-8 text-center text-ink/50 font-serif italic">
                    No archives found matching "{query}"
                  </div>
                ) : results.length > 0 ? (
                  <div className="space-y-3">
                    <span className="text-[9px] font-display font-bold tracking-wider text-ink/40 uppercase block mb-1">
                      MATCHING PIECES ({results.length})
                    </span>
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        href={`/shop/${product.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="flex gap-4 p-3 border border-ink/10 hover:border-ink bg-paper hover:bg-paper-dark transition-all duration-300 group"
                      >
                        <div className="relative w-12 h-16 bg-paper-dark border border-ink/5 overflow-hidden flex-shrink-0">
                          <Image
                            src={product.mainImage}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                          <h3 className="font-display font-bold text-xs tracking-tight text-ink group-hover:text-accent-red transition-colors leading-tight">
                            {product.name}
                          </h3>
                          <span className="text-[10px] uppercase font-semibold text-ink/40 mt-1">
                            {product.categoryLabel} / {product.collectionLabel}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className="font-display font-bold text-xs text-ink">
                            ${product.price}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3 py-2">
                    <span className="text-[9px] font-display font-bold tracking-wider text-ink/40 uppercase block">
                      POPULAR FASHION ARCHIVES
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {products.slice(0, 4).map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            setQuery(p.categoryLabel);
                          }}
                          className="p-2 border border-ink/10 hover:border-ink text-left font-display font-bold text-[10px] tracking-wide text-ink uppercase bg-paper hover:bg-paper-dark transition-all"
                        >
                          {p.categoryLabel}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
