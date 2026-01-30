
import React from 'react';
import { ShoppingCart, Heart, Star, Zap } from 'lucide-react';
import { HOME_THEMES } from './themeConfigs';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  isAiRecommended?: boolean;
}

// Giả lập lấy theme key từ môi trường hoặc props (ở đây App quản lý nên ta dùng cấu trúc CSS của themeConfigs)
export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div className="group relative transition-all duration-500 overflow-hidden
      [&:has(.corporate)]:rounded-none [&:has(.corporate)]:border-slate-200
      [&:has(.startup)]:rounded-3xl [&:has(.startup)]:bg-slate-900/40 [&:has(.startup)]:border-slate-800
      [&:has(.creative)]:rounded-[2.5rem] [&:has(.creative)]:border-4 [&:has(.creative)]:border-[#432818]
      [&:has(.luxury)]:rounded-none [&:has(.luxury)]:bg-[#111] [&:has(.luxury)]:border-[#d4af37]/10
      bg-white border hover:shadow-xl hover:-translate-y-1">
      
      {/* AI Badge */}
      {product.isAiRecommended && (
        <div className="absolute top-3 left-3 z-10 text-[10px] font-black px-2.5 py-1 flex items-center gap-1 shadow-lg animate-pulse rounded-full bg-indigo-600 text-white">
          <Zap size={10} fill="currentColor" />
          AI PICK
        </div>
      )}

      {/* Action Buttons */}
      <button className="absolute top-3 right-3 z-10 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all opacity-0 group-hover:opacity-100 translate-y-[-10px] group-hover:translate-y-0">
        <Heart size={18} />
      </button>

      {/* Image Wrapper */}
      <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={12} 
              fill={i < Math.floor(product.rating) ? "currentColor" : "transparent"} 
              className={i < Math.floor(product.rating) ? "text-amber-400" : "text-slate-300"}
            />
          ))}
          <span className="text-[10px] opacity-40 ml-1 font-bold">({product.reviews})</span>
        </div>

        <h3 className="text-base font-black mb-3 line-clamp-2 leading-tight">
          {product.name}
        </h3>

        <div className="flex items-end justify-between mt-4">
          <div>
            <div className="text-xl font-black">${product.price.toLocaleString()}</div>
            {product.originalPrice && (
              <div className="text-xs opacity-40 line-through">${product.originalPrice.toLocaleString()}</div>
            )}
          </div>

          <button className="p-3 bg-slate-900 text-white rounded-xl shadow-lg hover:scale-110 transition-all active:scale-95">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
