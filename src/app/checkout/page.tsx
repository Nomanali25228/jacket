"use client";

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { CreditCard, Truck, Receipt, CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    cartTotal,
    appliedCoupon,
    clearCart,
    shippingAddress,
    saveShippingAddress,
    user
  } = useCart();

  // Form states
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('IT');

  // Credit Card fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // Status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderCompliant, setOrderCompliant] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState('');

  // Load user default addresses if available
  useEffect(() => {
    if (user && user.savedAddresses && user.savedAddresses.length > 0) {
      const defaultAddr = user.savedAddresses[0];
      setFirstName(user.name.split(' ')[0] || '');
      setLastName(user.name.split(' ')[1] || '');
      setEmail(user.email || '');
      setPhone(defaultAddr.phone || '');
      setAddressLine1(defaultAddr.addressLine1 || '');
      setAddressLine2(defaultAddr.addressLine2 || '');
      setCity(defaultAddr.city || '');
      setState(defaultAddr.state || '');
      setPostalCode(defaultAddr.postalCode || '');
      setCountry(defaultAddr.country || 'IT');
    } else if (shippingAddress) {
      setEmail(shippingAddress.email || '');
      setPhone(shippingAddress.phone || '');
      setFirstName(shippingAddress.firstName || '');
      setLastName(shippingAddress.lastName || '');
      setAddressLine1(shippingAddress.addressLine1 || '');
      setAddressLine2(shippingAddress.addressLine2 || '');
      setCity(shippingAddress.city || '');
      setState(shippingAddress.state || '');
      setPostalCode(shippingAddress.postalCode || '');
      setCountry(shippingAddress.country || 'IT');
    }
  }, [user, shippingAddress]);

  if (cart.length === 0 && !orderCompliant) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-4 bg-paper">
        <span className="font-serif italic text-3xl text-ink/30 block">Cart files empty.</span>
        <p className="text-xs text-ink/75 font-display font-bold uppercase tracking-widest">
          No selections found for billing matrices.
        </p>
        <Link href="/shop" className="btn-brutalist px-6 py-2.5 text-xs inline-block">
          RETURN TO SHOP INDEX
        </Link>
      </div>
    );
  }

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !firstName || !lastName || !addressLine1 || !city || !postalCode || !cardNumber || !cardCvv) {
      alert('PLEASE COMPLY WITH ALL SHIELD FORM VALUES');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate transaction delay
    setTimeout(() => {
      // Save address coordinates into local state
      const addrCoords = {
        email,
        phone,
        firstName,
        lastName,
        addressLine1,
        addressLine2,
        city,
        state,
        postalCode,
        country
      };
      saveShippingAddress(addrCoords);

      const generatedReceipt = `MA-${Math.floor(100000 + Math.random() * 900000)}`;
      setReceiptNumber(generatedReceipt);
      setIsSubmitting(false);
      setOrderCompliant(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const handleFinishSession = () => {
    clearCart();
    setOrderCompliant(false);
  };

  const shippingFee = cartSubtotal >= 500 ? 0 : 25;
  const grandTotal = cartTotal + shippingFee;

  // Render receipt if ordered
  if (orderCompliant) {
    return (
      <div className="w-full flex-1 flex flex-col bg-paper items-center justify-center py-16 px-6">
        <div className="w-full max-w-2xl bg-paper border border-ink p-8 md:p-12 space-y-8 shadow-2xl relative">
          
          {/* Decorative stamp */}
          <div className="absolute right-8 top-8 w-24 h-24 border-2 border-dashed border-accent-red/25 rounded-full flex flex-col items-center justify-center select-none rotate-12 shrink-0 pointer-events-none">
            <span className="text-[7px] font-display font-extrabold text-accent-red tracking-widest text-center">APPROVED ALLOCATION</span>
            <span className="text-[9px] font-display font-black text-accent-red mt-0.5">{receiptNumber}</span>
          </div>

          <div className="text-center space-y-2 pb-6 border-b border-ink">
            <CheckCircle2 className="w-12 h-12 text-accent-red mx-auto" />
            <span className="text-[10px] font-display font-extrabold tracking-widest text-accent-red uppercase block">TRANSACTION CONCLUDED</span>
            <h1 className="text-3xl md:text-5xl font-display font-black tracking-tight text-ink uppercase leading-none">
              ALLOCATION REGISTERED
            </h1>
            <p className="font-serif italic text-xs md:text-sm text-ink/65 max-w-md mx-auto pt-1">
              Your garments have entered the Florence tailoring floor for sizing check. An automated dispatch warning has been generated.
            </p>
          </div>

          {/* Receipt Specifications */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 text-xs font-display font-bold text-ink uppercase">
              <div className="space-y-1">
                <span className="text-[9px] tracking-wider text-ink/40 block">RECEIPT FILE:</span>
                <span>{receiptNumber}</span>
              </div>
              <div className="space-y-1 text-right">
                <span className="text-[9px] tracking-wider text-ink/40 block">TIMESTAMP LOG:</span>
                <span>{new Date().toISOString().slice(0, 10)}</span>
              </div>
            </div>

            <div className="border-t border-ink/15 pt-4 space-y-1">
              <span className="text-[9px] font-display font-extrabold tracking-widest text-ink/40 uppercase block">DISPATCH COORDINATES</span>
              <p className="text-xs text-ink/80 leading-relaxed font-sans font-semibold">
                {firstName} {lastName}<br />
                {addressLine1} {addressLine2 && `, ${addressLine2}`}<br />
                {city}, {state} {postalCode}<br />
                {country === 'IT' ? 'ITALY' : country}
              </p>
            </div>

            {/* Simulated order lines */}
            <div className="border-t border-ink/15 pt-4 space-y-2">
              <span className="text-[9px] font-display font-extrabold tracking-widest text-ink/40 uppercase block">ARCHIVE MATRIX ITEMS</span>
              <div className="space-y-1">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-center text-xs">
                    <span className="font-display font-bold text-ink hover:text-accent-red uppercase">
                      {item.product.name} (SIZE {item.selectedSize}) x{item.quantity}
                    </span>
                    <span className="font-sans font-semibold text-ink">${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Calculations lines */}
            <div className="border-t-2 border-ink pt-4 space-y-1.5 text-xs">
              <div className="flex justify-between text-ink/60">
                <span className="font-display font-bold uppercase tracking-wider">SUBTOTAL MATRICES</span>
                <span className="font-sans font-semibold">${cartSubtotal}</span>
              </div>
              {appliedCoupon && (
                <div className="flex justify-between text-accent-red">
                  <span className="font-display font-bold uppercase tracking-wider">COUPON APPLIED ({appliedCoupon.code})</span>
                  <span className="font-sans font-semibold">-${cartSubtotal - cartTotal}</span>
                </div>
              )}
              <div className="flex justify-between text-ink/60">
                <span className="font-display font-bold uppercase tracking-wider">EXPRESS DISPATCH</span>
                <span className="font-sans font-semibold">{shippingFee === 0 ? 'COMPLIMENTARY' : `$${shippingFee}`}</span>
              </div>
              <div className="flex justify-between items-baseline text-ink font-bold pt-2 border-t border-ink/10">
                <span className="font-display font-black uppercase tracking-wider">GRAND TOTAL CHARGED</span>
                <span className="font-display font-black text-xl">${grandTotal} USD</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-paper-dark border border-ink/10 text-center space-y-3">
            <span className="text-[10px] font-display font-bold tracking-widest text-ink/65 uppercase block">
              WHATSAPP TRACKING ALLOCATION ACTIVE
            </span>
            <p className="text-[10px] text-ink/65 font-sans leading-relaxed">
              We have attached courier updates to WhatsApp link <a href="https://wa.me/+447490344639" target="_blank" rel="noreferrer" className="text-accent-red underline hover:font-bold">+447490344639</a>. Please save this number for live tracking support.
            </p>
          </div>

          <button
            onClick={handleFinishSession}
            className="btn-brutalist w-full py-4 text-xs font-extrabold tracking-widest text-center"
          >
            <Link href="/shop">CLOSE STATEMENT AND SHOP CATALOGUE</Link>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 flex flex-col bg-paper">
      
      {/* Header Banner */}
      <section className="w-full p-6 md:p-12 border-b border-ink bg-paper-dark space-y-2">
        <span className="text-[10px] font-display font-bold tracking-[0.25em] text-accent-red uppercase block">SECURED BILLING PORTAL</span>
        <h1 className="text-4xl md:text-5xl font-display font-black tracking-tight text-ink uppercase leading-none">
          GARMENT ACQUISITION SHEETS
        </h1>
      </section>

      {/* Forms Grid */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 flex-1 border-b border-ink">
        
        {/* Left Side: Address & Credit Forms */}
        <form onSubmit={handleCheckoutSubmit} className="lg:col-span-7 p-6 md:p-8 lg:p-12 space-y-12 border-b lg:border-b-0 lg:border-r border-ink bg-paper">
          
          {/* Member Profile helper */}
          {user ? (
            <div className="border border-accent-red p-4 flex justify-between items-center bg-accent-red/5">
              <div>
                <span className="text-[8px] font-display font-black text-accent-red tracking-widest block">MEMBER CREDENTIALS LOGGED</span>
                <span className="text-xs font-semibold text-ink uppercase">{user.name} ({user.email})</span>
              </div>
              <span className="text-[9px] font-display font-bold text-accent-red uppercase tracking-wider">Default coordinates applied</span>
            </div>
          ) : (
            <div className="border border-ink/15 p-4 flex justify-between items-center bg-paper-dark/20 text-xs">
              <span className="font-sans text-ink/70">Proceeding as Guest. Already have an Archive membership?</span>
              <Link href="/cart" className="font-display font-bold text-accent-red uppercase tracking-wider underline hover:font-black">LOG IN</Link>
            </div>
          )}

          {/* S1: Address information */}
          <div className="space-y-6">
            <div className="border-b border-ink pb-2 flex items-center gap-2">
              <Truck className="w-5 h-5 text-accent-red" />
              <span className="font-display font-extrabold text-sm tracking-wider text-ink uppercase">DISPATCH ADDRESS LINES</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">FIRST NAME</label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase"
                  placeholder="EX. ALEXANDER"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">LAST NAME</label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase"
                  placeholder="EX. VANE"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">EMAIL FOR NOTIFICATION</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none"
                  placeholder="alexander@maison.com"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">PHONE CONTACT</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none"
                  placeholder="+39 333 483902"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">STREET ADDRESS LINE 1</label>
              <input
                type="text"
                required
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
                className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase"
                placeholder="12 CORSO VENEZIA"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">STREET ADDRESS LINE 2 (OPTIONAL)</label>
              <input
                type="text"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase"
                placeholder="INTERNAL REGISTER 4B // FLOOR 3"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">CITY</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase"
                  placeholder="MILAN"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">STATE / REGION</label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase"
                  placeholder="LOMBARDY"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">POSTAL CODE</label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase"
                  placeholder="20121"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">COUNTRY</label>
              <select
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase font-display cursor-pointer"
              >
                <option value="IT">ITALY</option>
                <option value="UK">UNITED KINGDOM</option>
                <option value="US">UNITED STATES</option>
                <option value="OTHER">OTHER INTERNATIONAL</option>
              </select>
            </div>
          </div>

          {/* S2: Credit Card Payment panel */}
          <div className="space-y-6 pt-4">
            <div className="border-b border-ink pb-2 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-accent-red" />
              <span className="font-display font-extrabold text-sm tracking-wider text-ink uppercase">PAYMENT ENCRYPTION MATRIX</span>
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">CARDHOLDER FULL NAME</label>
              <input
                type="text"
                required
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none uppercase"
                placeholder="EX. ALEXANDER VANE"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">CREDIT CARD NUMBER</label>
              <input
                type="text"
                required
                maxLength={19}
                value={cardNumber}
                onChange={(e) => {
                  // Basic spacing pattern helper
                  const val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                  setCardNumber(val);
                }}
                className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none"
                placeholder="4000 1234 5678 9010"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">EXPIRY DATE</label>
                <input
                  type="text"
                  required
                  maxLength={5}
                  value={cardExpiry}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val.length === 2 && !val.includes('/')) {
                      setCardExpiry(`${val}/`);
                    } else {
                      setCardExpiry(val);
                    }
                  }}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none"
                  placeholder="MM/YY"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">CVV SECURITY CODE</label>
                <input
                  type="password"
                  required
                  maxLength={4}
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-paper border border-ink/20 focus:border-ink p-3 text-xs font-semibold focus:outline-none"
                  placeholder="•••"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-brutalist-red w-full py-4 text-xs font-extrabold tracking-wider flex items-center justify-center gap-2 group"
          >
            {isSubmitting ? (
              <span>UPLOADING SECURE CRYPTO MATRIX...</span>
            ) : (
              <>
                <span>CONFIRM ORDER TRANSACTION AND PAY ${grandTotal}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>

        </form>

        {/* Right Side: Order summary lists */}
        <div className="lg:col-span-5 p-6 md:p-8 lg:p-12 space-y-8 bg-paper-dark/40 flex flex-col justify-start">
          <div className="border-b border-ink pb-4">
            <span className="text-[10px] font-display font-bold tracking-widest text-accent-red uppercase">CATALOGUE ALLOCATIONS</span>
            <h2 className="text-2xl font-display font-extrabold text-ink uppercase">ORDER SELECTIONS</h2>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-[45vh]">
            {cart.map((item) => (
              <div
                key={`${item.product.id}-${item.selectedSize}`}
                className="flex gap-4 pb-4 border-b border-ink/10 items-center justify-between"
              >
                <div className="flex gap-3">
                  <div className="relative w-12 h-15 bg-paper border border-ink/10 overflow-hidden shrink-0">
                    <Image
                      src={item.product.mainImage}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase text-ink leading-tight">
                      {item.product.name}
                    </h4>
                    <p className="text-[9px] uppercase font-semibold text-ink/50 mt-0.5">
                      SIZE: {item.selectedSize} / {item.selectedColor.name} x{item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-display font-extrabold text-xs text-ink">
                  ${item.product.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-ink pt-4 space-y-2 text-xs">
            <div className="flex justify-between text-ink/65">
              <span className="font-display font-bold uppercase tracking-wider">SUBTOTAL</span>
              <span className="font-sans font-semibold">${cartSubtotal}</span>
            </div>
            {appliedCoupon && (
              <div className="flex justify-between text-accent-red">
                <span className="font-display font-bold uppercase tracking-wider">COUPON DISCOUNT ({appliedCoupon.code})</span>
                <span className="font-sans font-semibold">-${cartSubtotal - cartTotal}</span>
              </div>
            )}
            <div className="flex justify-between text-ink/65">
              <span className="font-display font-bold uppercase tracking-wider">EXPRESS DISPATCH</span>
              <span className="font-sans font-semibold">
                {shippingFee === 0 ? 'COMPLIMENTARY' : `$${shippingFee}`}
              </span>
            </div>
            
            <div className="flex justify-between items-baseline text-ink font-bold pt-3 border-t border-ink/10">
              <span className="font-display font-black uppercase tracking-wider">GRAND TOTAL PAYABLE</span>
              <span className="font-display font-black text-2xl">${grandTotal} USD</span>
            </div>
          </div>

          <div className="p-4 border border-ink/10 bg-paper space-y-2 mt-auto">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-accent-red" />
              <span className="text-[10px] font-display font-extrabold tracking-widest text-ink uppercase">LEDGER REGULATIONS</span>
            </div>
            <p className="text-[10px] text-ink/60 font-sans leading-relaxed">
              Upon conclusion, you will receive an allocation registration number via email. Lifetime retouch warranty credentials are automatically paired to your member name.
            </p>
          </div>
        </div>

      </section>

    </div>
  );
}
