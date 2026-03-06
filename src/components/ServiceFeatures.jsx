import React from 'react';
import { Truck, RotateCcw, ShieldCheck, Wallet } from 'lucide-react';

const EditorialServices = () => {
  const services = [
    { icon: <Truck size={20} />, title: "Express Delivery", desc: "Pan-India shipping in 3-5 days" },
    { icon: <Wallet size={20} />, title: "Secure Checkout", desc: "UPI, Cards & COD available" },
    { icon: <RotateCcw size={20} />, title: "Returns Policy", desc: "7-day hassle-free exchanges" },
    { icon: <ShieldCheck size={20} />, title: "Authenticity", desc: "100% Handcrafted quality" },
  ];

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-b border-gray-900">
          {services.map((item, index) => (
            <div 
              key={index} 
              className={`p-10 flex flex-col justify-between min-h-[220px] transition-all duration-500 hover:bg-gray-50
                ${index !== services.length - 1 ? 'lg:border-r border-gray-900' : ''} 
                ${index < 2 ? 'border-b lg:border-b-0 border-gray-900' : 'border-b md:border-b-0 border-gray-900'}`}
            >
              <div className="flex justify-between items-start">
                <span className="text-primary font-bold text-sm tracking-tighter">0{index + 1}</span>
                <div className="text-gray-900">
                  {item.icon}
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-bold text-gray-900 uppercase tracking-tighter mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-widest leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EditorialServices;