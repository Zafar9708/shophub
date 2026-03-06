import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, ArrowRight } from 'lucide-react';

const Contact = () => {
  const phoneNumber = "+918521571693";
  const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}`;

  return (
    <section id="contact" className="w-full py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Simple Header */}
        <div className="mb-16">
          <h2 className="text-primary font-bold uppercase tracking-[0.3em] text-xs mb-3">Get in touch</h2>
          <h3 className="text-4xl font-light text-gray-900 leading-tight">
            We’d love to hear from you. <br /> 
            <span className="font-bold underline decoration-primary decoration-4 underline-offset-8">Reach out today.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Column 1: Contact Details */}
          <div className="space-y-12">
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Our Office</h4>
              <div className="flex items-start">
                <MapPin className="text-primary mr-4 shrink-0" size={20} />
                <p className="text-sm font-bold text-gray-800 leading-relaxed uppercase">
                  Motihari, East Champaran <br /> 
                  Bihar, 845401
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Communication</h4>
              <div className="space-y-6">
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="flex items-center group">
                  <MessageCircle className="text-green-500 mr-4 transition-transform group-hover:scale-110" size={20} />
                  <span className="text-sm font-bold text-gray-800 group-hover:text-primary transition-colors tracking-widest underline underline-offset-4">WHATSAPP CHAT</span>
                </a>
                <a href={`tel:${phoneNumber}`} className="flex items-center group">
                  <Phone className="text-primary mr-4" size={20} />
                  <span className="text-sm font-bold text-gray-800 tracking-widest">+91 85215 71693</span>
                </a>
                <div className="flex items-center">
                  <Mail className="text-primary mr-4" size={20} />
                  <span className="text-sm font-bold text-gray-800 tracking-widest lowercase">support@shophub.in</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2 & 3: Simple Professional Form */}
          <div className="lg:col-span-2 bg-gray-50 p-8 md:p-12">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Name</label>
                <input type="text" className="bg-white border border-gray-200 p-4 text-sm font-bold outline-none focus:border-primary transition-colors" placeholder="ENTER NAME" />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Email</label>
                <input type="email" className="bg-white border border-gray-200 p-4 text-sm font-bold outline-none focus:border-primary transition-colors" placeholder="ENTER EMAIL" />
              </div>
              <div className="flex flex-col md:col-span-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Message</label>
                <textarea rows="5" className="bg-white border border-gray-200 p-4 text-sm font-bold outline-none focus:border-primary transition-colors resize-none" placeholder="HOW CAN WE HELP?"></textarea>
              </div>
              <div className="md:col-span-2">
                <button className="w-full md:w-auto px-10 py-4 bg-gray-900 text-white font-black text-xs uppercase tracking-[0.3em] hover:bg-primary transition-all flex items-center justify-center">
                  Send Message <ArrowRight className="ml-3" size={16} />
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;