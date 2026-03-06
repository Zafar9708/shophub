import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const FestiveSquare = () => {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="flex flex-col md:flex-row min-h-[600px]">
        
        {/* Left Side: Visual Content (The Square Image) */}
        <div className="w-full md:w-1/2 relative group overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80" 
            alt="New Indian Collection" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          {/* Subtle Color Overlay to match your brand */}
          <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
        </div>

        {/* Right Side: Textual Content */}
        <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-8 md:p-16 lg:p-24">
          <div className="max-w-md">
            <div className="flex items-center space-x-2 text-primary mb-6">
              <Sparkles className="w-5 h-5 fill-current" />
              <span className="text-sm font-bold uppercase tracking-[0.3em]">Season's Special</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-[1.1]">
              The <span className="text-primary underline decoration-primary/20 decoration-8 underline-offset-8">Ethnic</span> <br /> 
              Modernist.
            </h2>

            <p className="text-gray-600 text-lg mb-10 leading-relaxed">
              Redefining Indian silhouettes with a contemporary twist. Our new arrivals feature premium hand-loomed fabrics tailored for the modern home.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-10 py-4 bg-primary text-white font-bold rounded-none hover:bg-gray-900 transition-all duration-300 flex items-center justify-center group">
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
              <button className="px-10 py-4 border-2 border-gray-900 text-gray-900 font-bold rounded-none hover:bg-gray-900 hover:text-white transition-all duration-300">
                View Lookbook
              </button>
            </div>
            
            {/* Minimalist Stats for Trust */}
            <div className="mt-12 pt-8 border-t border-gray-200 flex space-x-8">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Shipping</p>
                <p className="text-sm font-bold text-gray-900">Pan India Delivery</p>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Returns</p>
                <p className="text-sm font-bold text-gray-900">Easy 7-Day Policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FestiveSquare;