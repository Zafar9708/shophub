import React from 'react';
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="group relative">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100">
        {/* Product Tag (Optional) */}
        {product.discount && (
          <span className="absolute top-4 left-4 z-10 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">
            -{product.discount}%
          </span>
        )}
        
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Hover Actions Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button className="p-3 bg-white rounded-full text-gray-900 hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 delay-[50ms]">
            <Heart className="w-5 h-5" />
          </button>
          <button className="p-4 bg-white rounded-full text-gray-900 hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 delay-[100ms] shadow-xl">
            <ShoppingCart className="w-6 h-6" />
          </button>
          <button className="p-3 bg-white rounded-full text-gray-900 hover:bg-primary hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 delay-[150ms]">
            <Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-4 px-1">
        <div className="flex justify-between items-start mb-1">
          <div>
            <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">{product.category}</p>
            <h4 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
              {product.name}
            </h4>
          </div>
          <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-lg">
            <Star className="w-3 h-3 text-yellow-500 fill-current mr-1" />
            <span className="text-[11px] font-bold text-yellow-700">4.8</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xl font-black text-gray-900">${product.price}</span>
          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through">${product.oldPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;