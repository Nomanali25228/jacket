"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, addToCart, setIsCartOpen } = useCart();
  const wishlisted = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Use first available size and color
    const defaultSize = product.sizes[0] || 'M';
    const defaultColor = product.colors[0] || { name: 'Noir', hex: '#000055' };
    addToCart(product, 1, defaultSize, defaultColor);
    setIsCartOpen(true);
  };

  return (
    <div className="group relative bg-paper border-r border-b border-ink/15 hover:border-ink flex flex-col justify-between transition-all duration-500 overflow-hidden">
      {/* Top Banner / Badges */}
      <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-start pointer-events-none">
        <div>
          {product.originalPrice && (
            <span className="bg-accent-red text-paper text-[8px] font-display font-extrabold uppercase py-1 px-2.5 tracking-wider">
              ALLOCATION SALE
            </span>
          )}
          {!product.inStock && (
            <span className="bg-ink text-paper text-[8px] font-display font-extrabold uppercase py-1 px-2.5 tracking-wider">
              SOLD OUT
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="pointer-events-auto p-2 bg-paper/85 hover:bg-paper border border-ink/10 hover:border-ink hover:text-accent-red text-ink transition-all"
          aria-label="Add to wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-accent-red text-accent-red' : ''}`} />
        </button>
      </div>

      <Link href={`/shop/${product.slug}`} className="block">
        {/* Product Image Frame */}
        <div className="relative aspect-[3/4] w-full bg-paper-dark overflow-hidden">
          <Image
            src={product.mainImage}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={product.featured}
          />
          {/* Subtle vignette or overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Quick Info Overlap on Desktop Hover */}
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-paper/95 border-t border-ink z-10 hidden md:block">
            <span className="text-[8px] font-display font-bold tracking-widest text-accent-red uppercase">SPECIFICATIONS</span>
            <p className="text-[10px] text-ink/70 leading-snug mt-1 font-serif italic line-clamp-2">
              {product.tagline}
            </p>
            <div className="flex gap-1.5 mt-2">
              {product.sizes.map((s) => (
                <span key={s} className="text-[8.5px] font-display font-bold border border-ink/10 px-1.5 py-0.5 text-ink/60">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Content details */}
        <div className="p-4 md:p-6 space-y-2.5">
          <div className="flex justify-between items-start gap-4">
            <span className="text-[9px] font-display font-semibold tracking-wider text-ink/40 uppercase block">
              {product.categoryLabel} // {product.collectionLabel}
            </span>
            <span className="text-[9px] font-serif italic text-ink/50 uppercase block">
              {product.origin?.split(',')[0] || 'ITALY'}
            </span>
          </div>

          <h3 className="font-display font-black text-sm md:text-base tracking-tight text-ink group-hover:text-accent-red transition-colors duration-300 leading-tight uppercase">
            {product.name}
          </h3>

          <div className="flex items-baseline gap-2 pt-1.5 border-t border-ink/5">
            <span className="font-display font-black text-base text-ink">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="font-display text-xs text-ink/40 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Quick Add / View Button row */}
      <div className="grid grid-cols-2 border-t border-ink/15">
        <Link href={`/shop/${product.slug}`} className="flex-1">
          <button className="w-full py-3 text-[9px] font-display font-extrabold tracking-widest text-ink hover:bg-paper-dark flex items-center justify-center gap-1.5 border-r border-ink/15 uppercase transition-all">
            <Eye className="w-3.5 h-3.5" />
            <span>EXAMINE</span>
          </button>
        </Link>
        {product.inStock ? (
          <button
            onClick={handleQuickAdd}
            className="flex-1 py-3 text-[9px] font-display font-extrabold tracking-widest text-ink hover:bg-ink hover:text-paper flex items-center justify-center gap-1.5 uppercase transition-all"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>QUICK ADD</span>
          </button>
        ) : (
          <button
            disabled
            className="flex-1 py-3 text-[9px] font-display font-extrabold tracking-widest text-ink/35 bg-ink/5 pointer-events-none flex items-center justify-center gap-1.5 uppercase"
          >
            <span>OUT OF BAG</span>
          </button>
        )}
      </div>
    </div>
  );
};
