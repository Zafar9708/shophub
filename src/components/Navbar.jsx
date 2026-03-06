import React, { useState, useEffect } from 'react';
import { Menu, X, User, Search, Heart } from 'lucide-react';
import CartIcon from './CartIcon';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Change background on scroll for a professional feel
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Products', href: '#products' },
    { name: 'Categories', href: '#categories' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2' : 'bg-white py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo with Brand Accent */}
          <div className="flex-shrink-0 flex items-center group cursor-pointer">
            <div className="relative w-10 h-10 mr-2 group-hover:rotate-12 transition-transform">
              <img 
                src="/shophub.png" 
                alt="ShopHub Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
              Shop<span className="text-primary">Hub</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium text-gray-600 hover:text-primary transition-colors group"
              >
                {link.name}
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-primary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </a>
            ))}
          </div>

          {/* Action Icons */}
          <div className="hidden md:flex items-center space-x-5">
            <button className="p-2 text-gray-500 hover:text-primary transition-colors">
              <span className="sr-only">Search</span>
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-500 hover:text-primary transition-colors">
              <span className="sr-only">Wishlist</span>
              <Heart className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-gray-200 mx-2" />
            <CartIcon />
            <div className="flex items-center bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors">
              <User className="w-4 h-4 text-gray-600" />
              <span className="ml-2 text-sm font-semibold text-gray-700">Login</span>
            </div>
          </div>

          {/* Mobile UI Buttons */}
          <div className="md:hidden flex items-center space-x-3">
            <CartIcon />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`md:hidden absolute w-full bg-white border-b border-gray-100 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-4 py-3 text-base font-semibold text-gray-700 hover:bg-primary/5 hover:text-primary rounded-xl transition-all"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 mt-4 border-t border-gray-100">
            <div className="flex items-center justify-around">
               <button className="flex flex-col items-center text-gray-600">
                 <Search className="w-6 h-6" />
                 <span className="text-[10px] mt-1">Search</span>
               </button>
               <button className="flex flex-col items-center text-gray-600">
                 <Heart className="w-6 h-6" />
                 <span className="text-[10px] mt-1">Wishlist</span>
               </button>
               <button className="flex flex-col items-center text-primary">
                 <User className="w-6 h-6" />
                 <span className="text-[10px] mt-1">Account</span>
               </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;