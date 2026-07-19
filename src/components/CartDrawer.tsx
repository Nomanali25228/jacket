"use client";

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ success: boolean; text: string } | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode) return;
    const result = applyCoupon(promoCode);
    setPromoMessage({ success: result.success, text: result.message });
    if (result.success) {
      setPromoCode('');
    }
  };

  const handleRemovePromo = () => {
    removeCoupon();
    setPromoMessage(null);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-paper border-l border-ink flex flex-col focus:outline-none"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-ink/15 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase">ARCHIVE BAG</span>
                <h2 className="text-2xl font-display font-extrabold tracking-tight text-ink uppercase mt-0.5">YOUR SELECTIONS</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 border border-ink/10 hover:border-ink transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5 text-ink" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <span className="font-serif italic text-2xl text-ink/40">The bag is currently empty.</span>
                  <p className="text-xs tracking-wider text-ink/65 uppercase max-w-xs">
                    Explore our visual archives to select objects of extreme craftsmanship.
                  </p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                    }}
                    className="btn-brutalist px-6 py-2.5 text-xs"
                  >
                    <Link href="/shop">SHOP THE COLLECTION</Link>
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}`}
                    className="flex gap-4 pb-6 border-b border-ink/10 group"
                  >
                    <div className="relative w-20 h-24 bg-paper-dark border border-ink/10 overflow-hidden flex-shrink-0">
                      <Image
                        src={item.product.mainImage}
                        alt={item.product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-display font-bold text-xs tracking-tight text-ink hover:text-accent-red transition-colors leading-tight">
                            <Link href={`/shop/${item.product.slug}`} onClick={() => setIsCartOpen(false)}>
                              {item.product.name}
                            </Link>
                          </h3>
                          <span className="font-display font-bold text-xs text-ink pl-1">
                            ${item.product.price * item.quantity}
                          </span>
                        </div>
                        <p className="text-[10px] uppercase font-semibold text-ink/50 mt-1 flex items-center gap-2">
                          <span>SIZE: {item.selectedSize}</span>
                          <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.selectedColor.hex }} />
                          <span>{item.selectedColor.name}</span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Selector Quantity */}
                        <div className="flex items-center border border-ink/15 bg-paper">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, item.quantity - 1)}
                            className="p-1.5 hover:bg-ink/5 text-ink transition-colors border-r border-ink/15"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-display font-bold text-ink">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, item.quantity + 1)}
                            className="p-1.5 hover:bg-ink/5 text-ink transition-colors border-l border-ink/15"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor.hex)}
                          className="text-ink/40 hover:text-accent-red font-display text-[9px] tracking-widest font-extrabold flex items-center gap-1 uppercase transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>REMOVE</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-ink bg-paper-dark space-y-4">
                {/* Coupon form */}
                {!appliedCoupon ? (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="PROMO CODE"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      className="flex-1 bg-paper border border-ink/15 p-2 text-xs tracking-wider font-display focus:outline-none focus:border-ink font-semibold uppercase placeholder:text-ink/30 px-3"
                    />
                    <button type="submit" className="btn-brutalist px-4 text-xs font-bold shrink-0">
                      APPLY
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center justify-between bg-paper p-2.5 border border-ink/15 text-xs">
                    <div className="flex flex-col">
                      <span className="font-display font-bold text-[9px] text-accent-red tracking-widest uppercase">COUPON APPLIED</span>
                      <span className="font-semibold text-ink uppercase">{appliedCoupon.code} (-{appliedCoupon.percentage}%)</span>
                    </div>
                    <button
                      onClick={handleRemovePromo}
                      className="text-[9px] font-display font-extrabold tracking-wider hover:text-accent-red transition-colors text-ink/50 uppercase underline"
                    >
                      REMOVE
                    </button>
                  </div>
                )}

                {promoMessage && (
                  <p className={`text-[10px] font-semibold uppercase tracking-wider ${promoMessage.success ? 'text-accent-red' : 'text-zinc-500'}`}>
                    {promoMessage.text}
                  </p>
                )}

                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs text-ink/70">
                    <span className="font-display font-bold uppercase tracking-wider">SUBTOTAL</span>
                    <span className="font-display font-bold">${cartSubtotal}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-xs text-accent-red">
                      <span className="font-display font-bold uppercase tracking-wider">DISCOUNT</span>
                      <span className="font-display font-bold">-${cartSubtotal - cartTotal}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-ink pt-1.5 border-t border-ink/10">
                    <span className="font-display font-extrabold uppercase tracking-wide">GRAND TOTAL</span>
                    <span className="font-display font-extrabold text-lg">${cartTotal}</span>
                  </div>
                </div>

                <Link href="/checkout" onClick={() => setIsCartOpen(false)} className="block w-full">
                  <button className="btn-brutalist-red w-full py-4 text-xs font-extrabold flex items-center justify-center gap-2 group">
                    <span>PROCEED TO CHECKOUT</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </Link>
                <div className="text-center">
                  <span className="text-[9px] font-serif italic text-ink/40">
                    Complimentary express dispatch & returns on orders over $500.
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
