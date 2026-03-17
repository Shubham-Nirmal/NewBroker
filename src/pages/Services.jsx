import React from 'react';

function Services() {
  const buyerServices = [
    {
      title: "Property Search",
      desc: "Access to off-market listings and curated portfolios matching your lifestyle.",
      icon: "🔍"
    },
    {
      title: "Site Visits",
      desc: "Private, chauffeured tours and virtual walkthroughs for global clients.",
      icon: "👁️"
    },
    {
      title: "Price Negotiation",
      desc: "Expert advocacy to ensure you secure the most competitive market price.",
      icon: "🤝"
    },
    {
      title: "Home Loan Assist",
      desc: "Direct coordination with top-tier banking partners for preferential rates.",
      icon: "🏛️"
    },
    {
      title: "Legal Verification",
      desc: "Comprehensive title search and paperwork audit by legal experts.",
      icon: "⚖️"
    }
  ];

  return (
    <>
      <section className="relative h-[500px] w-full overflow-hidden">
        {/* BACKGROUND IMAGE WITH OVERLAY */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80')` 
          }}
        >
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"></div>
        </div>

        {/* CONTENT BOX */}
        <div className="relative h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 tracking-tight">
            End-to-End Property Services
          </h1>
          
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-light">
            We handle everything — from curated search to final deal closure, 
            ensuring a seamless luxury experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="bg-[#c5a059] hover:bg-[#b38f4a] text-slate-900 px-10 py-4 rounded-lg font-bold transition-all duration-300 shadow-lg uppercase text-xs tracking-widest">
              Explore Services
            </button>
            <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-md px-10 py-4 rounded-lg font-bold transition-all duration-300 uppercase text-xs tracking-widest">
              Book Consultation
            </button>
          </div>
        </div>
      </section>

      {/* NEW BUYER SERVICES GRID */}
      <section className="bg-[#f8f9fa] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-[#c5a059] font-bold uppercase text-xs tracking-[0.3em]">
                Concierge
              </span>
              <h2 className="text-4xl font-serif text-slate-900 mt-2">
                Buyer Services
              </h2>
            </div>
            <p className="text-slate-500 max-w-md text-sm md:text-base leading-relaxed">
              Finding your next masterpiece requires precision, patience, 
              and professional guidance at every step.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {buyerServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-start"
              >
                <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center text-xl mb-6">
                  {service.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* SELLER SERVICES SECTION */}
      <section className="bg-[#0f172a] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-yellow-600 font-bold uppercase text-xs tracking-[0.3em]">
                Premium Listing
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">
                Seller Services
              </h2>
            </div>
            <p className="text-gray-400 max-w-md text-sm md:text-base leading-relaxed">
              Maximizing value through strategic positioning and global network outreach.
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* Valuation */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition duration-300">
              <div className="text-yellow-500 text-2xl mb-6">📊</div>
              <h3 className="text-lg font-bold text-white mb-3">Valuation</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Precise market appraisal using real-time data and historical trends.
              </p>
            </div>

            {/* Smart Listing */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition duration-300">
              <div className="text-yellow-500 text-2xl mb-6">🪄</div>
              <h3 className="text-lg font-bold text-white mb-3">Smart Listing</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Professional staging and high-definition photography for your asset.
              </p>
            </div>

            {/* Marketing */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition duration-300">
              <div className="text-yellow-500 text-2xl mb-6">📢</div>
              <h3 className="text-lg font-bold text-white mb-3">Marketing</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Targeted digital campaigns and exclusive luxury network showcase.
              </p>
            </div>

            {/* Buyer Matching */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition duration-300">
              <div className="text-yellow-500 text-2xl mb-6">👥</div>
              <h3 className="text-lg font-bold text-white mb-3">Buyer Matching</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Pre-vetted leads from our global database of high-net-worth individuals.
              </p>
            </div>

            {/* Deal Closure */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition duration-300">
              <div className="text-yellow-500 text-2xl mb-6">✔️</div>
              <h3 className="text-lg font-bold text-white mb-3">Deal Closure</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Seamless transition and documentation handling until final handover.
              </p>
            </div>

          </div>
        </div>
      </section>
      {/* PRICING & JOURNEY SECTION */}
      <section className="bg-[#fcfbf7] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          
          {/* Transparent Pricing Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-[#0f172a] mb-4">Transparent Pricing</h2>
            <p className="text-gray-500 mb-8">No hidden costs. No upfront fees.</p>
            <div className="inline-flex items-center gap-2 bg-[#e8f5e9] text-[#2e7d32] px-6 py-2 rounded-full text-sm font-medium border border-[#c8e6c9]">
              <span className="text-lg">✅</span> Commission charged ONLY after successful deal
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            {[
              { title: "Buying", price: "1 - 2%", sub: "of total property value", items: ["Search to Registration", "Legal Audit Included"] },
              { title: "Selling", price: "1 - 2%", sub: "of final sale value", items: ["Professional Marketing", "Lead Qualification"] },
              { title: "Rentals", price: "1 Month", sub: "of the monthly rent", items: ["Tenant Background Check", "Agreement Preparation"] }
            ].map((plan, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-4">{plan.title}</h3>
                <div className="text-4xl font-serif text-[#0f172a] mb-2">{plan.price}</div>
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-8">{plan.sub}</p>
                <ul className="space-y-4 text-sm text-gray-600">
                  {plan.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-yellow-600">✔</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* The Journey Section */}
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif text-[#0f172a] mb-4">The Journey to Your New Home</h2>
            <p className="text-gray-500">A structured approach to ensure excellence and transparency.</p>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative">
            {/* Horizontal Line (Desktop) */}
            <div className="hidden lg:block absolute top-10 left-0 w-full h-[1px] bg-gray-200 z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
              {[
                { step: "01", title: "Requirement Analysis", desc: "In-depth consultation to understand your preferences, budget, and lifestyle goals." },
                { step: "02", title: "Curated Shortlisting", desc: "Review only the properties that pass our rigorous 50-point quality check." },
                { step: "03", title: "Negotiation & Due Diligence", desc: "We fight for the best value and verify every legal document for your peace of mind." },
                { step: "04", title: "Deal Closed", desc: "Final signature, registration, and handover of your keys. Welcome home.", isLast: true }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center border-2 mb-6 transition-all duration-300 ${item.isLast ? 'bg-yellow-600 border-yellow-600 text-white shadow-lg' : 'bg-white border-yellow-600 text-gray-800 group-hover:bg-yellow-50'}`}>
                    {item.isLast ? <span className="text-2xl">🔑</span> : <span className="text-xl font-bold">{item.step}</span>}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed px-4">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
      {/* FINAL CALL TO ACTION */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#0f172a] rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
            
            {/* Subtle Gradient Background Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
                Ready to find your masterpiece?
              </h2>
              
              <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
                Join over 500+ satisfied luxury homeowners who trusted us with their real estate journey.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto bg-[#c5a059] hover:bg-[#b38f4a] text-slate-900 px-10 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg uppercase text-xs tracking-[0.2em]">
                  Get in Touch
                </button>
                
                <button className="w-full sm:w-auto bg-transparent hover:bg-white/5 border border-white/30 text-white px-10 py-4 rounded-xl font-bold transition-all duration-300 uppercase text-xs tracking-[0.2em]">
                  View Active Listings
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Services;