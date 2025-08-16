import React from 'react'
import { useNavigate } from 'react-router-dom';

function ProductCard({ product, onAddToCart, onToggleWish, wished }) {
    const cn = (...classes) => classes.filter(Boolean).join(" ");
  const discount = Math.max(0, Math.round(((product.mrp - product.price) / product.mrp) * 100));
  const id=product.id;
  const navigate=useNavigate();
  const OpenProduct=()=>{
    navigate(`/product?id=${id}`);
  }
  return (
    <div className="group rounded-2xl border border-stone-200 overflow-hidden bg-white hover:shadow-md transition-shadow" onClick={OpenProduct}>
      <div className="relative">
        <img src={product.image} alt={product.title} className="aspect-square w-full object-cover" />
        {product.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold tracking-wide">
            {product.tag}
          </span>
        )}
        <button
          onClick={() => onToggleWish?.(product)}
          className={cn(
            "absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border bg-white/90 transition",
            wished ? "text-red-500 border-red-200" : "text-stone-700 border-stone-200"
          )}
          aria-label="Add to wishlist"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>
      <div className="p-4">
        <h4 className="line-clamp-2 min-h-[2.6rem] text-sm font-medium text-stone-800">{product.title}</h4>
        <div className="mt-2 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-base font-semibold">₹{product.price.toLocaleString("en-IN")}</span>
              <span className="text-xs line-through text-stone-500">₹{product.mrp.toLocaleString("en-IN")}</span>
              {discount > 0 && <span className="text-[10px] font-semibold text-emerald-600">{discount}% off</span>}
            </div>
            <div className="mt-1 text-xs text-stone-500">⭐ {product.rating.toFixed(1)} / 5</div>
          </div>
          <button
            onClick={() => onAddToCart?.(product)}
            className="rounded-full border border-stone-300 px-4 py-2 text-sm hover:bg-stone-50"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard
