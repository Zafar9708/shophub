const FlashSale = () => (
  <section className="bg-primary py-12">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="text-white text-center md:text-left">
        <h2 className="text-3xl font-black mb-2 uppercase tracking-tighter">Flash Sale: 50% OFF</h2>
        <p className="opacity-90">Our best-selling summer collection is clearing out fast.</p>
      </div>
      <div className="flex gap-4">
        {['05', '12', '44'].map((unit, i) => (
          <div key={i} className="bg-white/20 backdrop-blur-md rounded-xl p-4 min-w-[80px] text-center border border-white/30">
            <span className="block text-2xl font-bold text-white tracking-tighter">{unit}</span>
            <span className="text-[10px] uppercase text-white font-bold opacity-70">
              {['Hours', 'Mins', 'Secs'][i]}
            </span>
          </div>
        ))}
      </div>
      <button className="bg-white text-primary px-10 py-4 rounded-full font-black hover:scale-105 transition-transform">
        GRAB THE DEAL
      </button>
    </div>
  </section>
);

export default FlashSale