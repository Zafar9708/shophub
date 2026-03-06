import React from 'react';
import { Shirt, Watch, ShoppingBag, Briefcase, ArrowRight } from 'lucide-react';

const categories = [
  { 
    name: "Men's Fashion", 
    icon: Shirt, 
    count: "120+ Items", 
    color: "from-blue-500/10 to-blue-600/5", 
    iconColor: "text-blue-600",
    glow: "group-hover:shadow-blue-200"
  },
  { 
    name: "Women's Fashion", 
    icon: ShoppingBag, 
    count: "150+ Items", 
    color: "from-pink-500/10 to-pink-600/5", 
    iconColor: "text-pink-600",
    glow: "group-hover:shadow-pink-200"
  },
  { 
    name: "Accessories", 
    icon: Briefcase, 
    count: "80+ Items", 
    color: "from-purple-500/10 to-purple-600/5", 
    iconColor: "text-purple-600",
    glow: "group-hover:shadow-purple-200"
  },
  { 
    name: "Watches", 
    icon: Watch, 
    count: "45+ Items", 
    color: "from-amber-500/10 to-amber-600/5", 
    iconColor: "text-amber-600",
    glow: "group-hover:shadow-amber-200"
  },
];

const Categories = () => {
  return (
    <section id="categories" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-3">
              Curated Collections
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
              Shop by Category
            </h3>
            <p className="mt-4 text-gray-500 text-lg">
              Explore our diverse range of premium styles, meticulously selected for the modern lifestyle.
            </p>
          </div>
          <button className="hidden md:flex items-center text-gray-900 font-bold hover:text-primary transition-colors group">
            View All Categories 
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        {/* Category Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={index}
                className="group relative bg-white border border-gray-100 rounded-[2rem] p-6 md:p-8 hover:border-transparent hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden"
              >
                {/* Subtle Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  {/* Icon Container */}
                  <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-xl transition-all duration-500 ${category.glow}`}>
                    <Icon className={`w-7 h-7 md:w-8 md:h-8 ${category.iconColor}`} />
                  </div>
                  
                  {/* Text Content */}
                  <h4 className="text-lg md:text-xl font-bold text-gray-900 mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h4>
                  <p className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wide">
                    {category.count}
                  </p>
                  
                  {/* Explore Link */}
                  <div className="flex items-center text-primary font-bold text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Explore <ArrowRight className="ml-1 w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile-only CTA */}
        <div className="mt-10 md:hidden text-center">
          <button className="inline-flex items-center text-primary font-bold">
            View All Categories <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Categories;