import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Ananya Sharma",
    role: "Verified Buyer",
    location: "Mumbai",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=150&q=80",
    content: "The fabric quality of the Cotton Silk Kurta is amazing. It's perfect for Mumbai's weather and looks very elegant for office wear.",
    rating: 5,
    product: "Chanderi Silk Kurta"
  },
  {
    id: 2,
    name: "Arjun Mehta",
    role: "Verified Buyer",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80",
    content: "Ordered a Nehru Jacket for a wedding. The fit was spot on and the delivery was surprisingly fast. Great experience!",
    rating: 5,
    product: "Slim-fit Nehru Jacket"
  },
  {
    id: 3,
    name: "Priya Iyer",
    role: "Verified Buyer",
    location: "Bangalore",
    image: "https://images.unsplash.com/photo-1614289371518-722f2615943d?auto=format&fit=crop&w=150&q=80",
    content: "I love the minimalist aesthetic. The accessories are unique and definitely stand out. Will be ordering more soon!",
    rating: 4,
    product: "Handcrafted Jhumkas"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
            Trusted by Indians Everywhere
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Join thousands of happy customers who have elevated their style with ShopHub India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div 
              key={item.id} 
              className="relative bg-gray-50 rounded-[2rem] p-8 transition-all duration-300 hover:bg-white hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-gray-100 group"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-gray-200 group-hover:text-primary/10 transition-colors" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {item.location}
                  </span>
                </div>

                <p className="text-gray-700 leading-relaxed mb-8 italic text-sm">
                  "{item.content}"
                </p>

                <div className="flex items-center">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-white shadow-md"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 flex items-center">
                      {item.name}
                      <CheckCircle className="w-4 h-4 text-blue-500 ml-1.5" />
                    </h4>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">
                      {item.product}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;