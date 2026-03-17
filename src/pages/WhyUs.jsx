import React from 'react';

function WhyUs() {
  const stats = [
    { label: "Deals Closed", value: "480+", sub: "Successful transactions in Pune & Baramati" },
    { label: "Trust Rating", value: "4.9/5", sub: "Average client satisfaction score" },
    { label: "Expertise", value: "10+", sub: "Years of local market experience" }
  ];

  const pillars = [
    {
      title: "Trusted Local Broker",
      desc: "Deep roots in Chhatrapati Sambhaji Nagar and Pune mean we know the 'off-market' deals before anyone else.",
      icon: "📍"
    },
    {
      title: "Zero Hidden Charges",
      desc: "No administrative fees or hidden marketing costs. What you see is what you pay. Absolute transparency.",
      icon: "💵"
    },
    {
      title: "Commission After Deal",
      desc: "We are incentivized to get you the best value. Our payment is tied solely to your successful closure.",
      icon: "🤝"
    },
    {
      title: "Legal Peace of Mind",
      desc: "Every property undergoes a rigorous 50-point quality and legal title check by our experts.",
      icon: "🛡️"
    }
  ];

  return (
    <section className="bg-white py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col lg:flex-row items-start justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[#c5a059] font-bold uppercase text-xs tracking-[0.3em] mb-4 block">
              Our Philosophy
            </span>
            <h1 className="text-4xl md:text-6xl font-serif text-[#0f172a] leading-tight">
              Why Choose Our <br /> Specialized Expertise?
            </h1>
          </div>
          <div className="lg:pt-12">
            <p className="text-gray-500 max-w-sm leading-relaxed border-l-2 border-gray-100 pl-6">
              We've built our reputation on a "Client-First" philosophy, redefining real estate through transparency and trust.
            </p>
          </div>
        </div>

        {/* IMAGE SECTION */}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="relative group overflow-hidden rounded-3xl h-96">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80" 
              alt="Pune Luxury Apartment" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
              <h3 className="text-3xl font-serif text-white">Pune Luxury Living</h3>
            </div>
          </div>
          
          <div className="relative group overflow-hidden rounded-3xl h-96">
            <img 
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80" 
              alt="Baramati Property Landscape" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
              <h3 className="text-3xl font-serif text-white">Baramati Property Views</h3>
            </div>
          </div>
        </div>

        {/* STATS STRIP */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24 border-y border-gray-100 py-12">
          {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="text-4xl font-serif text-[#0f172a] mb-2">{stat.value}</div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#c5a059] mb-2">{stat.label}</div>
              <p className="text-gray-400 text-sm">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* FEATURES GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, i) => (
            <div key={i} className="group p-8 rounded-2xl border border-gray-50 hover:border-white hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 bg-white">
              <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center text-2xl mb-8 group-hover:bg-[#0f172a] group-hover:text-white transition-colors duration-300">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-4">{pillar.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* BOTTOM CALLOUT */}
        <div className="mt-20 bg-[#0f172a] rounded-[32px] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
           {/* Decorative background element */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
           
           <div className="relative z-10">
             <h2 className="text-2xl md:text-3xl font-serif text-white mb-2">Ready to find your masterpiece?</h2>
             <p className="text-gray-400">Schedule a free consultation with our local experts today.</p>
           </div>
           
           <button className="relative z-10 bg-[#c5a059] hover:bg-[#b38f4a] text-white px-8 py-4 rounded-xl font-bold transition-all uppercase text-xs tracking-widest shadow-lg">
             Request Callback
           </button>
        </div>

      </div>
    </section>
  );
}

export default WhyUs;