import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import { ChevronRight } from 'lucide-react';

const Products = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'New Arrivals', 'Best Sellers', 'Trending'];

  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(p => p.tag === filter); // Assuming your data has tags

  return (
    <section id="products" className="py-24 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Filter Tabs */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Our Collection</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-8">Featured Products</h3>
          
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 p-1.5 bg-gray-100 rounded-2xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  filter === cat 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {/* View All Action */}
        <div className="text-center mt-16">
          <button className="inline-flex items-center px-8 py-4 bg-white border-2 border-gray-900 text-gray-900 font-bold rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300 group">
            Explore Full Catalog
            <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;