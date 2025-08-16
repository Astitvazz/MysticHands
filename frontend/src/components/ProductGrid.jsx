import React from 'react'
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { useMemo, useState } from 'react';


function ProductGrid({ products, onAddToCart, onToggleWish, wishes ,CATEGORIES=[]}) {
    
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("featured");

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      (cat === "all" || p.category === cat) &&
      p.title.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "priceLow") list.sort((a,b) => a.price - b.price);
    if (sort === "priceHigh") list.sort((a,b) => b.price - a.price);
    if (sort === "rating") list.sort((a,b) => b.rating - a.rating);
    return list;
  }, [products, query, cat, sort]);

  return (
    <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-semibold">Featured Products</h3>
          <p className="text-sm text-stone-500">Discover new arrivals and all-time favorites</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="h-10 rounded-full border border-stone-300 px-4 text-sm"
          />
          <select value={cat} onChange={(e)=>setCat(e.target.value)} className="h-10 rounded-full border border-stone-300 px-3 text-sm">
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={sort} onChange={(e)=>setSort(e.target.value)} className="h-10 rounded-full border border-stone-300 px-3 text-sm">
            <option value="featured">Featured</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            wished={!!wishes?.find(w => w.id === p.id)}
            onAddToCart={onAddToCart}
            onToggleWish={onToggleWish}
          />
        ))}
      </div>

      {/* Load more (stub) */}
      <div className="mt-8 text-center">
        <button className="rounded-full border border-stone-300 px-5 py-2 text-sm hover:bg-stone-50">Load more</button>
      </div>
    </section>
  );
}

export default ProductGrid
