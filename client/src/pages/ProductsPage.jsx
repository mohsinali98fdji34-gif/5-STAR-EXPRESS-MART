import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Sparkles, Tag, Star, PackageCheck } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { products } from '../data/products';
import { categories } from '../data/categories';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState('featured');
  const [priceFilter, setPriceFilter] = useState('all');
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setQuery(searchParams.get('search') || '');
  }, [searchParams]);

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next);
  };

  const resetAllFilters = () => {
    setQuery('');
    setPriceFilter('all');
    setOnlyDiscounted(false);
    setSortBy('featured');
    handleCategoryChange('all');
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (priceFilter === 'under-500') list = list.filter((p) => p.price < 500);
    else if (priceFilter === '500-1000') list = list.filter((p) => p.price >= 500 && p.price <= 1000);
    else if (priceFilter === 'over-1000') list = list.filter((p) => p.price > 1000);

    if (onlyDiscounted) {
      list = list.filter((p) => p.originalPrice && p.originalPrice > p.price);
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCategory, query, sortBy, priceFilter, onlyDiscounted]);

  return (
    <div className="bg-[#F6F8F7] min-h-screen py-6 sm:py-8">
      <div className="max-w-[1440px] mx-auto px-4">
        {/* Clean Executive Headline Banner */}
        <div className="rounded-2xl bg-white border border-emerald-900/10 shadow-[0_6px_22px_-10px_rgba(6,78,59,0.12)] px-5 py-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-center md:text-left">
            <h1 className="font-display font-black text-lg sm:text-xl text-[#052E16] tracking-tight">
              <span className="text-[#006837]">5 STARS EXPRESS MART</span>
              <span className="hidden sm:inline text-emerald-900/35 mx-2">—</span>
              <span className="block sm:inline text-sm sm:text-base font-bold text-[#052E16]/85">
                Johar Town&apos;s Premium Grocery &amp; Cafeteria Hub | Express Delivery &amp; Deals
              </span>
            </h1>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-emerald-900/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search groceries, bakery, café..."
              className="w-full h-10 pl-10 pr-8 rounded-xl bg-[#F4F7F5] border border-emerald-900/10 text-sm text-[#052E16] focus:outline-none focus:bg-white focus:border-[#16A34A]"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-emerald-900/40 hover:text-emerald-900"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Main Sidebar + 3D Pedestal Grid Layout */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Left Category & Filter Sidebar */}
          <aside className="w-full lg:w-56 xl:w-60 shrink-0 lg:sticky lg:top-32 space-y-5">
            {/* Categories */}
            <div className="bg-white rounded-2xl border border-emerald-900/10 shadow-card-soft p-4">
              <h2 className="font-display font-extrabold text-sm text-[#052E16] mb-3 px-2">
                Category
              </h2>
              <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible no-scrollbar pb-1 lg:pb-0">
                <button
                  onClick={() => handleCategoryChange('all')}
                  className={`text-left px-3 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-all border ${
                    selectedCategory === 'all'
                      ? 'bg-emerald-50 text-[#006837] border-[#16A34A]/50 font-bold shadow-sm'
                      : 'border-transparent text-emerald-950/75 hover:bg-emerald-50/50 hover:text-[#006837]'
                  }`}
                >
                  All Products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.slug)}
                    className={`text-left px-3 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-all border ${
                      selectedCategory === cat.slug
                        ? 'bg-emerald-50 text-[#006837] border-[#16A34A]/50 font-bold shadow-sm'
                        : 'border-transparent text-emerald-950/75 hover:bg-emerald-50/50 hover:text-[#006837]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Filters (Desktop + collapsible look) */}
            <div className="hidden lg:block bg-white rounded-2xl border border-emerald-900/10 shadow-card-soft p-4 space-y-4">
              <div className="flex items-center justify-between px-2">
                <h2 className="font-display font-extrabold text-sm text-[#052E16]">Filters</h2>
                <button
                  onClick={resetAllFilters}
                  className="text-[11px] font-bold text-[#006837] hover:underline"
                >
                  Reset
                </button>
              </div>

              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 px-2 mb-1">
                  Price Range
                </p>
                {[
                  { id: 'all', label: 'All Prices' },
                  { id: 'under-500', label: 'Under Rs. 500' },
                  { id: '500-1000', label: 'Rs. 500 – Rs. 1,000' },
                  { id: 'over-1000', label: 'Above Rs. 1,000' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setPriceFilter(opt.id)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-colors ${
                      priceFilter === opt.id
                        ? 'bg-[#064E3B] text-white font-bold'
                        : 'text-emerald-950/75 hover:bg-emerald-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="pt-2 border-t border-emerald-900/8">
                <label className="flex items-center gap-2.5 px-2 py-1 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={onlyDiscounted}
                    onChange={(e) => setOnlyDiscounted(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#006837]"
                  />
                  <span className="text-[12.5px] font-semibold text-[#052E16] inline-flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5 text-[#D4A64A]" /> Special Deals Only
                  </span>
                </label>
              </div>

              <div className="pt-2 border-t border-emerald-900/8 space-y-2 px-2 text-[11.5px] text-emerald-900/70">
                <div className="flex items-center gap-2">
                  <PackageCheck className="w-4 h-4 text-[#16A34A]" /> Fresh Daily Stock
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" /> Top-Rated Picks
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4A64A]" /> 5★ Rewards Eligible
                </div>
              </div>
            </div>
          </aside>

          {/* Right Results Bar + 3D Pedestal Product Grid */}
          <div className="flex-1 min-w-0 w-full">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
              <p className="text-xs sm:text-sm font-medium text-neutral-600">
                Showing <strong className="text-[#052E16]">{filtered.length}</strong> of{' '}
                <strong className="text-[#052E16]">{products.length}</strong> results
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-neutral-500 hidden sm:inline">Sort by</span>
                <div className="relative flex items-center">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-[#052E16] absolute left-3 pointer-events-none" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-9 pl-8 pr-4 rounded-lg bg-white border border-emerald-900/15 text-xs font-bold text-[#052E16] focus:outline-none focus:border-[#16A34A] cursor-pointer shadow-sm"
                  >
                    <option value="featured">Most Popular</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-3xl bg-white border border-emerald-900/10 p-14 text-center shadow-card-soft">
                <h3 className="font-display font-bold text-xl text-[#052E16]">No matching products</h3>
                <p className="text-sm text-emerald-900/60 mt-1">
                  Try clearing your filters or searching for another item.
                </p>
                <button
                  onClick={resetAllFilters}
                  className="mt-5 btn-3d-emerald px-6 py-2.5 rounded-full text-sm font-bold"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
                {filtered.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
