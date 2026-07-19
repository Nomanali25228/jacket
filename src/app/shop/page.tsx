"use client";

import React, { useState, useMemo } from 'react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { SlidersHorizontal, Search, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ShopPage() {
  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [sortOption, setSortOption] = useState<string>('default');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 6;

  // Filter Categories
  const categoriesList = [
    { value: 'all', label: 'ALL ARCHIVES' },
    { value: 'winter', label: 'WINTER SPEC' },
    { value: 'leather', label: 'HERITAGE LEATHER' },
    { value: 'denim', label: 'UTILITY DENIM' },
    { value: 'bomber', label: 'TACTICAL BOMBER' },
    { value: 'streetwear', label: 'AVANT STREETWEAR' }
  ];

  // Filter Collections
  const collectionsList = [
    { value: 'all', label: 'ALL CAMPAIGNS' },
    { value: 'winter-archive', label: 'WINTER ARCHIVE' },
    { value: 'heritage-leather', label: 'HERITAGE LEATHER' },
    { value: 'utility-denim', label: 'UTILITY DENIM' },
    { value: 'tactical-bomber', label: 'TACTICAL BOMBER' },
    { value: 'avant-streetwear', label: 'AVANT STREETWEAR' }
  ];

  // Price ranges
  const priceRanges = [
    { value: 'all', label: 'ALL PRICES' },
    { value: 'under-1000', label: 'UNDER $1,000' },
    { value: '1000-1800', label: '$1,000 - $1,800' },
    { value: 'over-1800', label: 'OVER $1,800' }
  ];

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedCollection('all');
    setSortOption('default');
    setPriceRange('all');
    setCurrentPage(1);
  };

  // Filter & Sort core logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Collection filter
    if (selectedCollection !== 'all') {
      result = result.filter((p) => p.collection === selectedCollection);
    }

    // Price query filter
    if (priceRange !== 'all') {
      if (priceRange === 'under-1000') {
        result = result.filter((p) => p.price < 1000);
      } else if (priceRange === '1000-1800') {
        result = result.filter((p) => p.price >= 1000 && p.price <= 1800);
      } else if (priceRange === 'over-1800') {
        result = result.filter((p) => p.price > 1800);
      }
    }

    // Sort order
    if (sortOption === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [searchQuery, selectedCategory, selectedCollection, sortOption, priceRange]);

  // Paginated products
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-paper">
      {/* Header Banner */}
      <section className="w-full p-6 md:p-12 lg:p-16 border-b border-ink flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-paper-dark">
        <div className="space-y-3">
          <span className="text-[10px] font-display font-bold tracking-[0.2em] text-accent-red uppercase block">INDEX DIRECTORY</span>
          <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight text-ink uppercase leading-none">
            CATALOGUE ARCHIVE
          </h1>
          <p className="font-serif italic text-sm md:text-base text-ink/70 max-w-lg mt-2">
            Filter our database of bespoke woolen shearling aviators, tailored full-grain Italian leather, and hand-waxed workwear.
          </p>
        </div>
        <div className="text-[10px] font-display font-bold tracking-widest text-ink/40 uppercase">
          SHOWING {filteredProducts.length} OF {products.length} OBJECTIVES
        </div>
      </section>

      {/* Filter / Layout Board */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 flex-1 border-b border-ink">
        {/* Left Sidebar Filters (Desktop) */}
        <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-ink p-6 md:p-8 space-y-8 bg-paper">
          <div className="flex items-center justify-between pb-4 border-b border-ink">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-ink" />
              <span className="font-display font-bold text-xs tracking-wider text-ink uppercase">FILTERS MATRIX</span>
            </div>
            <button
              onClick={handleResetFilters}
              className="text-[9px] font-display font-extrabold tracking-widest text-accent-red hover:underline uppercase flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>RESET</span>
            </button>
          </div>

          {/* Search bar */}
          <div className="space-y-2">
            <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase">TEXT QUERY</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
              <input
                type="text"
                placeholder="KEYWORDS..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                className="w-full bg-paper border border-ink/20 focus:border-ink p-3 pl-9 text-xs font-semibold focus:outline-none uppercase placeholder:text-ink/30 px-3"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="space-y-3">
            <span className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase block">OUTERWEAR MATRIX</span>
            <div className="flex flex-col gap-1.5">
              {categoriesList.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => { setSelectedCategory(cat.value); setCurrentPage(1); }}
                  className={`text-left text-xs font-display font-semibold transition-all px-2.5 py-1.5 border ${
                    selectedCategory === cat.value
                      ? 'border-ink bg-ink text-paper font-bold'
                      : 'border-transparent text-ink/75 hover:border-ink/10 hover:bg-paper-dark'
                  } uppercase`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Collection Filter */}
          <div className="space-y-3">
            <span className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase block">CAMPAIGN SERIES</span>
            <div className="flex flex-col gap-1.5">
              {collectionsList.map((col) => (
                <button
                  key={col.value}
                  onClick={() => { setSelectedCollection(col.value); setCurrentPage(1); }}
                  className={`text-left text-xs font-display font-semibold transition-all px-2.5 py-1.5 border ${
                    selectedCollection === col.value
                      ? 'border-ink bg-ink text-paper font-bold'
                      : 'border-transparent text-ink/75 hover:border-ink/10 hover:bg-paper-dark'
                  } uppercase`}
                >
                  {col.label}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3">
            <span className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase block">PRICE BOUNDS</span>
            <div className="flex flex-col gap-1.5">
              {priceRanges.map((range) => (
                <button
                  key={range.value}
                  onClick={() => { setPriceRange(range.value); setCurrentPage(1); }}
                  className={`text-left text-xs font-display font-semibold transition-all px-2.5 py-1.5 border ${
                    priceRange === range.value
                      ? 'border-ink bg-ink text-paper font-bold'
                      : 'border-transparent text-ink/75 hover:border-ink/10 hover:bg-paper-dark'
                  } uppercase`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Main Grid */}
        <main className="lg:col-span-9 flex flex-col justify-between bg-paper p-0">
          {/* Top Bar Sorting & Results */}
          <div className="p-6 border-b border-ink/15 flex flex-col sm:flex-row justify-between items-center gap-4 bg-paper-dark/30">
            <span className="text-[11px] font-display font-bold tracking-widest text-ink/60 uppercase">
              SHOWING {paginatedProducts.length} OF {filteredProducts.length} MATCHING PIECES
            </span>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <label className="text-[9px] font-display font-extrabold tracking-widest text-ink/50 uppercase whitespace-nowrap">SORT RATIO:</label>
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="bg-paper border border-ink/20 focus:border-ink text-xs font-semibold p-2 focus:outline-none w-full sm:w-44 font-display uppercase tracking-wider cursor-pointer"
              >
                <option value="default">DEFAULT CHRONOLOGY</option>
                <option value="price-asc">PRICE: LOWEST FIRST</option>
                <option value="price-desc">PRICE: HIGHEST FIRST</option>
                <option value="rating">HIGHEST CRITIC SCORE</option>
              </select>
            </div>
          </div>

          {/* Grid list */}
          {paginatedProducts.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 py-32 space-y-4">
              <span className="font-serif italic text-2xl text-ink/40">Zero coordinates match the criteria.</span>
              <p className="text-xs tracking-wider text-ink/65 uppercase max-w-xs leading-relaxed">
                Try widening your bounds, resetting the keyword search or checking alternate collections.
              </p>
              <button
                onClick={handleResetFilters}
                className="btn-brutalist px-6 py-2.5 text-xs"
              >
                RESET SEARCH FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-r-0">
              {paginatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="p-6 border-t border-ink/15 flex items-center justify-between bg-paper-dark/20 text-xs mt-auto">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`p-2 border border-ink/15 hover:border-ink flex items-center gap-1.5 uppercase font-display font-extrabold tracking-widest transition-colors ${currentPage === 1 ? 'opacity-30 pointer-events-none' : ''}`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>PREVIOUS</span>
              </button>
              
              <span className="font-display font-extrabold tracking-widest text-ink/50 uppercase">
                PAGE {currentPage.toString().padStart(2, '0')} / {totalPages.toString().padStart(2, '0')}
              </span>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`p-2 border border-ink/15 hover:border-ink flex items-center gap-1.5 uppercase font-display font-extrabold tracking-widest transition-colors ${currentPage === totalPages ? 'opacity-30 pointer-events-none' : ''}`}
              >
                <span>NEXT</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </main>
      </section>
    </div>
  );
}
