import React from 'react';
import { ArrowRight, Star, ShoppingBag } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-24 pb-12 lg:pt-32 lg:pb-24 bg-[#fcfcfd]">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] rounded-full bg-indigo-100/50 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Content Side */}
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-xs font-bold uppercase tracking-wider">New Season Collection 2026</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-6 tracking-tight">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-600">
                Daily Routine
              </span>
            </h1>
            
            <p className="text-lg text-gray-500 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Experience the fusion of high-street fashion and premium comfort. Our new arrivals are designed for those who refuse to compromise on style.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="group flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-primary transition-all duration-300 shadow-lg hover:shadow-primary/30">
                <ShoppingBag className="mr-2 w-5 h-5" />
                Shop Now
                <ArrowRight className="ml-2 w-0 group-hover:w-5 transition-all duration-300 opacity-0 group-hover:opacity-100" />
              </button>
              <button className="px-8 py-4 border-2 border-gray-200 text-gray-900 rounded-full font-bold hover:border-primary hover:text-primary transition-all duration-300">
                View Lookbook
              </button>
            </div>

            {/* Social Proof Stats */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex flex-wrap justify-center lg:justify-start gap-8 md:gap-12">
              <div>
                <p className="text-3xl font-bold text-gray-900">12k+</p>
                <p className="text-sm text-gray-500 font-medium">Styles Curated</p>
              </div>
              <div className="w-px h-10 bg-gray-200 hidden sm:block" />
              <div>
                <p className="text-3xl font-bold text-gray-900">98%</p>
                <p className="text-sm text-gray-500 font-medium">Happy Clients</p>
              </div>
              <div className="w-px h-10 bg-gray-200 hidden sm:block" />
              <div>
                <p className="text-3xl font-bold text-gray-900">24h</p>
                <p className="text-sm text-gray-500 font-medium">Fast Delivery</p>
              </div>
            </div>
          </div>

          {/* Image Side */}
          <div className="flex-1 relative w-full max-w-[500px] lg:max-w-none">
            <div className="relative z-10 group">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border-2 border-gray-100 rounded-[2rem] -z-10 group-hover:scale-105 transition-transform duration-500" />
              
              {/* Main Image */}
              <div className="overflow-hidden rounded-[1.5rem] shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
                <img 
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80" 
                  alt="Modern Fashion Model" 
                  className="w-full h-[500px] md:h-[600px] object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl animate-bounce-slow hidden md:block">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <Star className="w-5 h-5 text-green-600 fill-current" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Customer Choice</p>
                    <p className="text-sm font-bold text-gray-900">4.9/5 Rating</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;