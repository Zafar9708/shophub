import React from 'react';
import { Instagram, Facebook, Twitter, Youtube, ArrowUpRight, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#121212] text-white overflow-hidden">
      {/* 1. Newsletter Section - Direct & Bold */}
      <div className="flex flex-col lg:flex-row border-b border-white/10">
        <div className="flex-1 p-10 md:p-16 lg:border-r border-white/10">
          <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 italic">
            Stay in the <span className="text-primary">Loop.</span>
          </h3>
          <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-8">
            Get updates on new drops and exclusive Indian festive sales.
          </p>
          <div className="flex items-center border-b-2 border-primary py-2">
            <input 
              type="email" 
              placeholder="ENTER YOUR EMAIL" 
              className="bg-transparent w-full outline-none text-sm font-bold placeholder:text-gray-600"
            />
            <button className="text-primary hover:scale-125 transition-transform">
              <Send size={20} />
            </button>
          </div>
        </div>
        
        <div className="flex-1 p-10 md:p-16 flex flex-col justify-center">
          <div className="flex space-x-10 mb-6">
            <a href="#" className="hover:text-primary transition-colors"><Instagram size={24} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Facebook size={24} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Twitter size={24} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Youtube size={24} /></a>
          </div>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em]">
            Connecting Indian Heritage to the World.
          </p>
        </div>
      </div>

      {/* 2. Main Links Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
        {[
          { title: "Collections", links: ["Men's Wear", "Women's Ethnic", "Accessories", "Home Decor"] },
          { title: "Customer Care", links: ["Track Order", "Returns & Exchange", "Shipping Info", "FAQs"] },
          { title: "Our Story", links: ["About ShopHub", "Artisan Craft", "Sustainability", "Careers"] },
          { title: "Privacy", links: ["Terms of Service", "Privacy Policy", "Cookie Policy", "Legal"] }
        ].map((section, idx) => (
          <div key={idx} className="p-10 border-b md:border-b-0 md:border-r border-white/5 last:border-r-0 hover:bg-white/[0.02] transition-colors">
            <h4 className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-8">{section.title}</h4>
            <ul className="space-y-4">
              {section.links.map((link) => (
                <li key={link}>
                  <a href="#" className="group flex items-center text-[11px] font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-wider">
                    {link} <ArrowUpRight size={12} className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 3. Bottom Bar: Trust & Payments */}
      <div className="p-10 flex flex-col md:flex-row justify-between items-center gap-8 bg-black">
        <div className="text-center md:text-left">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            © 2026 ShopHub India. Designed for the Modern Indian.
          </p>
        </div>
        
        <div className="flex items-center space-x-6 grayscale opacity-40 hover:opacity-100 transition-opacity">
          <span className="text-[9px] font-black border border-white/20 px-2 py-1 tracking-tighter">UPI</span>
          <span className="text-[9px] font-black border border-white/20 px-2 py-1 tracking-tighter">VISA</span>
          <span className="text-[9px] font-black border border-white/20 px-2 py-1 tracking-tighter">MASTERCARD</span>
          <span className="text-[9px] font-black border border-white/20 px-2 py-1 tracking-tighter">CASH ON DELIVERY</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;