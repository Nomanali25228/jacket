"use client";

import React, { useState, useMemo, use, useRef, useEffect } from 'react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { Heart, ShoppingBag, ArrowRight, Ruler, MapPin, Sparkles, Shield, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  
  // Find product
  const product = useMemo(() => {
    return products.find((p) => p.slug === slug);
  }, [slug]);

  // States
  const [activeImage, setActiveImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<any>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'details' | 'specs' | 'curation'>('details');
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Zoom effect states
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ display: 'none' });
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize selected values on product load
  useEffect(() => {
    if (product) {
      setActiveImage(product.mainImage);
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0] || null);
      setQuantity(1);
      setErrorMsg('');
    }
  }, [product]);

  if (!product) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-4">
        <span className="font-serif italic text-3xl text-ink/30">Object missing from archives.</span>
        <p className="text-xs font-display font-semibold tracking-wider text-ink/70 uppercase">
          The requested archive resource could not be fetched.
        </p>
        <Link href="/shop" className="btn-brutalist px-6 py-2.5 text-xs">
          RETURN TO INDEX
        </Link>
      </div>
    );
  }

  // Related products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setErrorMsg('PLEASE SELECT A SIZE COORDINATE');
      return;
    }
    if (!selectedColor) {
      setErrorMsg('PLEASE SELECT A COLORWAY');
      return;
    }
    setErrorMsg('');
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setErrorMsg('PLEASE SELECT A SIZE COORDINATE');
      return;
    }
    setErrorMsg('');
    addToCart(product, quantity, selectedSize, selectedColor);
    router.push('/checkout');
  };

  const wishlisted = isInWishlist(product.id);

  // Zoom tracking math
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${activeImage})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '200%'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-paper">
      {/* Editorial breadcrumb header */}
      <section className="w-full px-6 md:px-12 py-4 border-b border-ink/15 flex justify-between items-center text-[10px] font-display font-semibold tracking-widest text-ink/50 uppercase">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-ink">MAISON</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-ink">SHOP</Link>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </div>
        <div className="hidden sm:block">STATUS: {product.inStock ? 'ALLOCATION ACTIVE' : 'FULLY EXHAUSTED'}</div>
      </section>

      {/* Product Split Grid */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-ink">
        {/* Left Side: Images & Galleries */}
        <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-ink p-6 md:p-12 flex flex-col lg:flex-row gap-6 relative">
          
          {/* Thumbnails list */}
          <div className="flex lg:flex-col gap-3 order-2 lg:order-1 overflow-x-auto lg:overflow-x-visible shrink-0 pb-3 lg:pb-0">
            {product.galleryImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`relative w-16 h-20 bg-paper-dark border overflow-hidden transition-all shrink-0 ${
                  activeImage === img ? 'border-ink shadow-md' : 'border-ink/10 hover:border-ink/40'
                }`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${idx}`}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </button>
            ))}
          </div>

          {/* Active Image Canvas with Zoom window */}
          <div className="flex-1 order-1 lg:order-2 flex flex-col justify-start">
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative aspect-[3/4] w-full bg-paper-dark border border-ink/15 overflow-hidden cursor-crosshair group"
            >
              <Image
                src={activeImage || product.mainImage}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              
              {/* Zoom Portal overlay */}
              <div
                style={zoomStyle}
                className="absolute inset-0 z-20 pointer-events-none hidden bg-no-repeat bg-paper-dark border border-ink"
              />
              
              <div className="absolute bottom-4 right-4 bg-paper/90 backdrop-blur-sm border border-ink/10 p-2 text-[8px] font-display font-black tracking-widest uppercase text-ink/75 block pointer-events-none">
                HOVER OVER IMAGE TO EXAMINE FIBERS
              </div>
            </div>
            
            {/* Origin coordinates tag */}
            <div className="mt-3 flex justify-between items-center text-[10px] font-display font-medium text-ink/50 uppercase">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-accent-red" />
                <span>ORIGIN: {product.origin}</span>
              </span>
              <span>CERTIFICATION No. {product.id.toUpperCase()}-26</span>
            </div>
          </div>

        </div>

        {/* Right Side: Product Details & Cart Action */}
        <div className="lg:col-span-5 p-6 md:p-12 space-y-8 flex flex-col justify-start">
          
          {/* Header block */}
          <div className="space-y-3">
            <div className="flex justify-between items-start gap-4">
              <span className="bg-ink/5 text-ink/60 border border-ink/10 text-[9px] font-display font-extrabold px-2.5 py-1 uppercase tracking-widest">
                {product.collectionLabel}
              </span>
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-2 border rounded-full hover:border-ink hover:text-accent-red transition-all ${
                  wishlisted ? 'border-accent-red text-accent-red bg-accent-red/5' : 'border-ink/10 text-ink/40'
                }`}
                aria-label="Add to wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-accent-red' : ''}`} />
              </button>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-black tracking-tight text-ink uppercase leading-none">
              {product.name}
            </h1>
            <p className="font-serif italic text-base md:text-lg text-ink/70 leading-relaxed">
              {product.tagline}
            </p>
          </div>

          {/* Price blocks */}
          <div className="py-4 border-y border-ink/15 flex items-baseline gap-4">
            <span className="font-display font-black text-3xl text-ink">
              ${product.price} USD
            </span>
            {product.originalPrice && (
              <span className="font-display text-base text-ink/40 line-through">
                ${product.originalPrice} USD
              </span>
            )}
            <span className="ml-auto text-[9px] font-display font-extrabold tracking-wider text-accent-red uppercase">
              VAT INCLUDED / EXPRESS FREE DISPATCH
            </span>
          </div>

          {/* Form details / selectors */}
          <div className="space-y-6">
            {errorMsg && (
              <div className="p-3 bg-accent-red/10 border border-accent-red text-accent-red font-display text-[9px] tracking-widest font-extrabold uppercase text-center">
                {errorMsg}
              </div>
            )}

            {/* Colors */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">COLORWAY</label>
                <span className="text-[9px] font-display font-extrabold tracking-wider text-ink/70 uppercase">
                  {selectedColor?.name}
                </span>
              </div>
              <div className="flex gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    className={`relative w-8 h-8 rounded-full border transition-all ${
                      selectedColor?.name === c.name ? 'border-ink scale-110 shadow-md' : 'border-ink/10 hover:border-ink/45'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    aria-label={`Select color ${c.name}`}
                  >
                    {selectedColor?.name === c.name && (
                      <span className="absolute inset-0.5 rounded-full border border-paper pointer-events-none" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">SIZE DIMENSION</label>
                <button className="text-[9px] font-display font-extrabold tracking-widest text-accent-red hover:underline uppercase flex items-center gap-1">
                  <Ruler className="w-3.5 h-3.5" />
                  <span>METRIC SIZE GUIDE</span>
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSelectedSize(s); setErrorMsg(''); }}
                    className={`py-3 text-xs font-display font-bold border transition-all uppercase ${
                      selectedSize === s
                        ? 'border-ink bg-ink text-paper font-extrabold'
                        : 'border-ink/15 text-ink/80 hover:border-ink'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase block">QUANTITY</label>
              <div className="flex items-center border border-ink/20 w-32 bg-paper">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-ink/50 hover:text-ink hover:bg-ink/5 border-r border-ink/20 transition-all font-display font-bold"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="flex-1 text-center font-display font-bold text-xs">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-ink/50 hover:text-ink hover:bg-ink/5 border-l border-ink/20 transition-all font-display font-bold"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buy button row */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              {product.inStock ? (
                <>
                  <button
                    onClick={handleAddToCart}
                    className="btn-brutalist flex-1 py-4 text-xs font-extrabold tracking-widest flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>ADD SELECTION TO BAG</span>
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="btn-brutalist-red flex-1 py-4 text-xs font-extrabold tracking-widest flex items-center justify-center gap-2 group"
                  >
                    <span>BUY IMMEDIATELY</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </>
              ) : (
                <button
                  disabled
                  className="btn-brutalist w-full py-4 text-xs font-extrabold tracking-widest text-ink/30 bg-ink/5 cursor-not-allowed pointer-events-none"
                >
                  SOLD OUT / ARCHIVED ALLOCATION CLOSED
                </button>
              )}
            </div>
          </div>

          {/* Details / Specs Tabs Component */}
          <div className="pt-6 border-t border-ink/10">
            {/* Headers */}
            <div className="flex border-b border-ink/15 text-[10px] font-display font-extrabold tracking-wider text-ink/50 uppercase">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-2.5 pr-6 border-b-2 transition-all ${
                  activeTab === 'details' ? 'border-ink text-ink font-black' : 'border-transparent hover:text-ink'
                }`}
              >
                THE ARCHIVAL STORY
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2.5 px-6 border-b-2 transition-all ${
                  activeTab === 'specs' ? 'border-ink text-ink font-black' : 'border-transparent hover:text-ink'
                }`}
              >
                COMPOSITIONS
              </button>
              <button
                onClick={() => setActiveTab('curation')}
                className={`pb-2.5 pl-6 border-b-2 transition-all ${
                  activeTab === 'curation' ? 'border-ink text-ink font-black' : 'border-transparent hover:text-ink'
                }`}
              >
                REGULATIONS
              </button>
            </div>

            {/* Content */}
            <div className="py-4 text-xs leading-relaxed text-ink/75">
              {activeTab === 'details' && (
                <div className="space-y-3 font-sans">
                  <p>{product.description}</p>
                  <ul className="list-disc pl-4 space-y-1 mt-2">
                    {product.details.map((detail, idx) => (
                      <li key={idx} className="font-semibold text-ink/85">{detail}</li>
                    ))}
                  </ul>
                </div>
              )}
              {activeTab === 'specs' && (
                <div className="space-y-2 mt-1">
                  <div className="flex justify-between py-1 border-b border-ink/5">
                    <span className="font-display font-bold uppercase tracking-wider text-ink/50">MATERIAL COMPOSITION</span>
                    <span className="font-semibold text-ink">{product.material}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-ink/5">
                    <span className="font-display font-bold uppercase tracking-wider text-ink/50">TAILOR DETAILS</span>
                    <span className="font-semibold text-ink">{product.origin}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-ink/5">
                    <span className="font-display font-bold uppercase tracking-wider text-ink/50">HARDWARE MATRIX</span>
                    <span className="font-semibold text-ink">OXIDIZED CUSTOM RECYCLED STEEL</span>
                  </div>
                </div>
              )}
              {activeTab === 'curation' && (
                <div className="space-y-3 font-sans italic text-ink/65">
                  <p className="flex items-start gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-accent-red shrink-0 mt-0.5" />
                    <span>Hides certifiably sourced from food-industry byproducts. Standard carbon offset values cataloged on shipment receipt.</span>
                  </p>
                  <p>Reproofing wax allocations are shipped along in custom cedar wood boxes. Contact showroom support for specific custom monogramming options.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Large Quote Middle Section */}
      {product.editorialQuote && (
        <section className="w-full bg-paper border-b border-ink py-20 px-6 md:px-12 text-center max-w-4xl mx-auto space-y-4">
          <span className="text-[10px] font-display font-black tracking-[0.25em] text-accent-red uppercase">DESIGN MANIFESTO JOURNAL</span>
          <blockquote className="font-serif italic text-2xl md:text-4xl text-ink leading-relaxed">
            “{product.editorialQuote}”
          </blockquote>
          <span className="text-[9px] font-display font-bold tracking-widest text-ink/40 uppercase block pt-4">
            MAISON PATTERN HOUSE // ARCHIVE REPRODUCTION DIVISION
          </span>
        </section>
      )}

      {/* Product Reviews */}
      <section className="w-full py-16 px-6 md:px-12 border-b border-ink bg-paper-dark/30">
        <div className="max-w-[1440px] mx-auto space-y-10">
          <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 border-b border-ink pb-6">
            <div>
              <span className="text-[10px] font-display font-bold tracking-[0.2em] text-accent-red uppercase">ACQUIRED VERDICTS</span>
              <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-ink uppercase leading-none mt-1">
                MEMBERS VERDICTS ({product.reviewsCount})
              </h2>
            </div>
            <div className="flex items-center gap-1.5 font-display font-extrabold text-sm text-ink">
              <span>CRITIC SCORE: {product.rating} / 5.0</span>
              <span className="text-accent-red">✦</span>
            </div>
          </div>

          {product.reviews.length === 0 ? (
            <div className="py-12 text-center text-ink/50 font-serif italic text-base">
              No allocations reviewed yet. Be the first registered owner to log a verdict.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="border border-ink/15 bg-paper p-6 space-y-4 shadow-sm hover:border-ink transition-colors">
                  <div className="flex justify-between items-center text-[10px] font-display font-bold text-ink/55 uppercase">
                    <span>{rev.author}</span>
                    <span>{rev.date}</span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-accent-red text-xs">
                      {"★".repeat(rev.rating)}
                      {"☆".repeat(5 - rev.rating)}
                    </div>
                    <h3 className="font-display font-bold text-sm tracking-tight text-ink uppercase">{rev.title}</h3>
                  </div>
                  <p className="text-xs text-ink/75 leading-relaxed font-sans">{rev.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="w-full py-16 px-6 md:px-12">
          <div className="max-w-[1440px] mx-auto space-y-10">
            <div className="border-b border-ink pb-6">
              <span className="text-[10px] font-display font-bold tracking-[0.2em] text-accent-red uppercase">COMPLEMENTARY HARMONIES</span>
              <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-ink uppercase leading-none mt-1">
                COMPARTMENTS REGISTER
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink/15">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
