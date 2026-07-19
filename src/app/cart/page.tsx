"use client";

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    cartTotal,
    cartItemsCount,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ success: boolean; text: string } | null>(null);
  
  // Shipping estimate states
  const [country, setCountry] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [shippingRate, setShippingRate] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode) return;
    const result = applyCoupon(promoCode);
    setPromoMessage({ success: result.success, text: result.message });
    if (result.success) setPromoCode('');
  };

  const handleCalculateShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!country || !postalCode) return;
    setIsCalculating(true);
    setTimeout(() => {
      // Free shipping over $500, otherwise $25 flat
      const rate = cartSubtotal >= 500 ? 0 : 25;
      setShippingRate(rate);
      setIsCalculating(false);
    }, 800);
  };

  // Final shipping fee calculation for the summary
  const shippingFee = cartSubtotal >= 500 ? 0 : 25;

  return (
    <div className="w-full flex-1 flex flex-col bg-paper">
      
      {/* Header Banner */}
      <section className="w-full p-6 md:p-12 lg:p-16 border-b border-ink bg-paper-dark space-y-3">
        <span className="text-[10px] font-display font-bold tracking-[0.25em] text-accent-red uppercase block">LEDGER STATEMENT</span>
        <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight text-ink uppercase leading-none">
          BAG CONTENTS INDEX
        </h1>
        <p className="font-serif italic text-sm md:text-base text-ink/75 max-w-lg mt-2">
          Verify selected sizing coordinates, leather colors, and catalog quantities before proceeding to billing.
        </p>
      </section>

      {/* Cart Grid */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 flex-1 border-b border-ink">
        
        {/* Left Column: Selections Ledger */}
        <div className="lg:col-span-8 p-6 md:p-8 lg:p-12 space-y-8 border-b lg:border-b-0 lg:border-r border-ink">
          
          {cart.length === 0 ? (
            <div className="py-20 text-center space-y-6">
              <span className="font-serif italic text-3xl text-ink/30 block">The ledger is empty.</span>
              <p className="text-xs text-ink/60 uppercase tracking-widest max-w-xs mx-auto leading-relaxed">
                Explore the visual shop index to add limited allocations.
              </p>
              <Link href="/shop" className="btn-brutalist px-8 py-3 text-xs inline-block">
                SHOP COLLECTION
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="hidden md:grid grid-cols-12 pb-3 border-b border-ink font-display font-extrabold text-[9px] tracking-widest text-ink/50 uppercase">
                <span className="col-span-6">ARCHIVE PATTERN</span>
                <span className="col-span-2 text-center">QUANTITY</span>
                <span className="col-span-2 text-center">UNIT PRICING</span>
                <span className="col-span-2 text-right">TOTAL</span>
              </div>

              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}`}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-6 border-b border-ink/15 items-center group"
                >
                  {/* Product spec info */}
                  <div className="col-span-6 flex gap-4">
                    <div className="relative w-16 h-20 bg-paper-dark border border-ink/10 overflow-hidden shrink-0">
                      <Image
                        src={item.product.mainImage}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-xs uppercase text-ink hover:text-accent-red leading-snug">
                        <Link href={`/shop/${item.product.slug}`}>{item.product.name}</Link>
                      </h3>
                      <p className="text-[10px] text-ink/60 font-serif italic">{item.product.tagline}</p>
                      <p className="text-[9px] font-display font-bold text-ink/40 uppercase flex items-center gap-1.5 pt-0.5">
                        <span>SIZE: {item.selectedSize}</span>
                        <span>/</span>
                        <span className="inline-block w-2- h-2 rounded-full scale-75" style={{ backgroundColor: item.selectedColor.hex }} />
                        <span>{item.selectedColor.name}</span>
                      </p>
                    </div>
                  </div>

                  {/* Quantity adjust */}
                  <div className="col-span-2 flex justify-start md:justify-center">
                    <div className="flex items-center border border-ink/20 bg-paper">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, item.quantity - 1)}
                        className="p-1 px-2.5 hover:bg-ink/5 text-ink transition-colors border-r border-ink/20 font-bold"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="px-3.5 text-xs font-display font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor.hex, item.quantity + 1)}
                        className="p-1 px-2.5 hover:bg-ink/5 text-ink transition-colors border-l border-ink/20 font-bold"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2 text-left md:text-center">
                    <span className="font-display font-extrabold text-xs text-ink/70">${item.product.price}</span>
                  </div>

                  {/* Row Total */}
                  <div className="col-span-2 flex md:justify-end items-center justify-between">
                    <span className="font-display font-black text-xs text-ink md:hidden">SUBTOTAL:</span>
                    <span className="font-display font-black text-xs text-ink">${item.product.price * item.quantity}</span>
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor.hex)}
                      className="p-1.5 border border-transparent hover:border-accent-red/25 hover:text-accent-red text-ink/35 transition-all ml-2"
                      aria-label="Delete entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Shipping Estimate Simulator Block */}
              <div className="border border-ink/15 p-6 bg-paper-dark/30 mt-8 space-y-4">
                <span className="text-[9px] font-display font-black tracking-widest text-accent-red uppercase block">
                  SHIPPING DISPATCH SIMULATOR
                </span>
                <form onSubmit={handleCalculateShipping} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <select
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="bg-paper border border-ink/20 focus:border-ink p-2 text-xs font-semibold focus:outline-none uppercase font-display cursor-pointer"
                  >
                    <option value="">COUNTRY</option>
                    <option value="IT">ITALY</option>
                    <option value="UK">UNITED KINGDOM</option>
                    <option value="US">UNITED STATES</option>
                    <option value="OTHER">INTERNATIONAL OTHER</option>
                  </select>
                  
                  <input
                    type="text"
                    required
                    placeholder="POSTAL CODE"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="bg-paper border border-ink/20 focus:border-ink p-2 text-xs font-semibold focus:outline-none px-3 uppercase"
                  />

                  <button
                    type="submit"
                    disabled={isCalculating}
                    className="btn-brutalist py-2.5 sm:py-0 text-[10px] tracking-widest font-extrabold uppercase"
                  >
                    {isCalculating ? 'SIMULATING...' : 'CALCULATE'}
                  </button>
                </form>

                {shippingRate !== null && (
                  <p className="text-[10px] font-display font-extrabold text-accent-red uppercase tracking-wider">
                    SIMULATION QUOTE: {shippingRate === 0 ? 'FREE EXPRESS COURIER DISPATCH' : `$${shippingRate} FLAT RATE EXPRESS`}
                  </p>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Ledger Summary */}
        <div className="lg:col-span-4 p-6 md:p-8 lg:p-12 space-y-6 bg-paper-dark/40 flex flex-col justify-start">
          
          <div className="border-b border-ink pb-4">
            <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase">LEDGER SUMMARY</span>
            <h2 className="text-2xl font-display font-extrabold text-ink uppercase">ORDER TOTALS</h2>
          </div>

          <div className="space-y-4">
            {/* Promo Code Input */}
            {cart.length > 0 && (
              <div className="pb-4 border-b border-ink/10">
                {!appliedCoupon ? (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="ENTER PROMO CODE"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      className="flex-1 bg-paper border border-ink/15 p-2 text-xs font-semibold focus:outline-none px-3 uppercase placeholder:text-ink/30"
                    />
                    <button type="submit" className="btn-brutalist px-4 text-xs">APPLY</button>
                  </form>
                ) : (
                  <div className="flex justify-between items-center bg-paper p-2.5 border border-ink/15 text-xs">
                    <div>
                      <span className="text-[9px] font-display font-black text-accent-red tracking-widest block uppercase">COUPON INDEXED</span>
                      <span className="font-semibold text-ink uppercase">{appliedCoupon.code} (-{appliedCoupon.percentage}%)</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-[9px] hover:text-accent-red font-display font-bold uppercase underline"
                    >
                      REMOVE
                    </button>
                  </div>
                )}
                
                {promoMessage && (
                  <p className={`text-[9px] font-extrabold uppercase tracking-wide mt-2 ${promoMessage.success ? 'text-accent-red' : 'text-zinc-500'}`}>
                    {promoMessage.text}
                  </p>
                )}
              </div>
            )}

            {/* Calculations items */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-ink/75">
                <span className="font-display font-bold uppercase tracking-wider">SELECTIONS CODES</span>
                <span className="font-sans font-semibold">${cartSubtotal}</span>
              </div>
              
              {appliedCoupon && (
                <div className="flex justify-between text-accent-red">
                  <span className="font-display font-bold uppercase tracking-wider">PROMO DISCOUNT</span>
                  <span className="font-sans font-semibold">-${cartSubtotal - cartTotal}</span>
                </div>
              )}

              <div className="flex justify-between text-ink/75">
                <span className="font-display font-bold uppercase tracking-wider">EXPRESS DISPATCH</span>
                <span className="font-sans font-semibold">
                  {shippingFee === 0 ? 'COMPLIMENTARY' : `$${shippingFee}`}
                </span>
              </div>
            </div>

            {/* Total */}
            <div className="py-4 border-y border-ink flex justify-between items-baseline text-ink mt-3">
              <span className="font-display font-black text-sm uppercase tracking-wide">GRAND TOTAL</span>
              <span className="font-display font-black text-2xl">${cartItemsCount === 0 ? 0 : cartTotal + shippingFee}</span>
            </div>

            {cart.length > 0 ? (
              <Link href="/checkout" className="block w-full">
                <button className="btn-brutalist-red w-full py-4 text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 group">
                  <span>DISPATCH BILLING FILES</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Link>
            ) : (
              <button
                disabled
                className="w-full py-4 text-xs font-extrabold tracking-wider text-ink/30 border border-ink/15 cursor-not-allowed bg-ink/5 text-center uppercase"
              >
                BAG EMPTY / REGISTER CODES FIRST
              </button>
            )}
          </div>

          {/* Secure lock tags */}
          <div className="p-4 bg-paper border border-ink/10 flex items-start gap-3 mt-auto">
            <ShieldCheck className="w-5 h-5 text-accent-red shrink-0" />
            <div className="space-y-0.5">
              <span className="text-[9px] font-display font-extrabold tracking-widest text-ink block uppercase">SECURE DIRECTIVE</span>
              <span className="text-[10px] text-ink/65 leading-relaxed font-sans block">
                Billing files are fully encrypted under AES-256 protocols. Showrooms coordinate with SSL secure gateways.
              </span>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}
