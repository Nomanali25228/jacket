"use client";

import React from 'react';
import { useCart } from '@/context/CartContext';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
    setIsCartOpen
  } = useCart();

  const handleMoveToBag = (product: any) => {
    // Pick the first size and color as default when moving from wishlist
    const defaultSize = product.sizes[0] || 'M';
    const defaultColor = product.colors[0] || { name: 'Noir', hex: '#000000' };
    addToCart(product, 1, defaultSize, defaultColor);
    toggleWishlist(product); // Remove from wishlist
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsWishlistOpen(false)}
            className="fixed inset-0 z-50 bg-black cursor-pointer"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-paper border-l border-ink flex flex-col focus:outline-none"
          >
            {/* Header */}
            <div className="p-6 border-b border-ink/15 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase">ARCHIVE CURATION</span>
                <h2 className="text-2xl font-display font-extrabold tracking-tight text-ink uppercase mt-0.5">WISHLIST</h2>
              </div>
              <button
                onClick={() => setIsWishlistOpen(false)}
                className="p-2 border border-ink/10 hover:border-ink transition-colors"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5 text-ink" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <span className="font-serif italic text-2xl text-ink/40">No curated objects.</span>
                  <p className="text-xs tracking-wider text-ink/65 uppercase max-w-xs">
                    Save pieces you desire to review or acquire later.
                  </p>
                  <button
                    onClick={() => setIsWishlistOpen(false)}
                    className="btn-brutalist px-6 py-2.5 text-xs"
                  >
                    <Link href="/shop">DISCOVER THE SHOP</Link>
                  </button>
                </div>
              ) : (
                wishlist.map((product) => (
                  <div key={product.id} className="flex gap-4 pb-6 border-b border-ink/10 group">
                    <div className="relative w-20 h-24 bg-paper-dark border border-ink/10 overflow-hidden flex-shrink-0">
                      <Image
                        src={product.mainImage}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-display font-bold text-xs tracking-tight text-ink hover:text-accent-red transition-colors leading-tight">
                            <Link href={`/shop/${product.slug}`} onClick={() => setIsWishlistOpen(false)}>
                              {product.name}
                            </Link>
                          </h3>
                          <span className="font-display font-bold text-xs text-ink">
                            ${product.price}
                          </span>
                        </div>
                        <p className="font-serif italic text-[11px] text-ink/50 mt-1 leading-snug">
                          {product.tagline}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Move to bag */}
                        <button
                          onClick={() => handleMoveToBag(product)}
                          className="flex items-center gap-1.5 p-1 px-2 border border-ink text-ink hover:bg-ink hover:text-paper font-display text-[9px] font-extrabold tracking-wider transition-all uppercase"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>MOVE TO BAG</span>
                        </button>

                        {/* Remove */}
                        <button
                          onClick={() => toggleWishlist(product)}
                          className="text-ink/40 hover:text-accent-red font-display text-[9px] tracking-widest font-extrabold flex items-center gap-1 uppercase transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>ELIMINATE</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-ink/15 bg-paper-dark text-center">
              <span className="text-[10px] uppercase font-display font-bold tracking-wider text-ink/60">
                CURATED ITEMS ARE PERSISTED TEMPORARILY.
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
