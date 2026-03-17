import React, { useState } from 'react';
// Added ChevronDown to the imports
import { Mail, MapPin, Clock, Phone, MessageSquare, ChevronDown } from 'lucide-react';

const Contact = () => {
  const [activeTab, setActiveTab] = useState('Buyer Enquiry');
  const tabs = ['Buyer Enquiry', 'Seller Listing', 'Callback Request'];

  return (
    <> {/* <--- Add this opening Fragment */}
      <section className="bg-[#f9f7f2] min-h-screen py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* LEFT COLUMN: BRANDING & INFO */}
          <div className="space-y-12">
            <div>
              <h1 className="text-5xl md:text-6xl font-serif text-slate-900 leading-tight mb-6">
                Let's Discuss Your <br /> Legacy
              </h1>
              <p className="text-slate-600 text-lg max-w-md leading-relaxed">
                Connect with our principal brokers for a confidential consultation regarding your real estate portfolio.
              </p>
            </div>

            {/* AGENT CARD */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6 max-w-md">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alexander" 
                alt="Agent" 
                className="w-24 h-24 rounded-full bg-orange-100 object-cover"
              />
              <div>
                <h3 className="text-xl font-bold text-slate-900">Alexander Sterling</h3>
                <p className="text-[#c5a059] text-[10px] font-bold tracking-widest uppercase mb-2">
                  Principal Consultant | Luxury Residential
                </p>
                <p className="text-slate-500 text-xs italic mb-4">
                  "Securing exceptional assets for discerning clients globally."
                </p>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold">
                    <Phone size={14} /> Call Now
                  </button>
                  <button className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg text-xs font-bold">
                    <MessageSquare size={14} /> WhatsApp
                  </button>
                </div>
              </div>
            </div>

            {/* CONTACT DETAILS */}
            <div className="space-y-6 text-sm text-slate-600">
              <div className="flex items-start gap-4">
                <Mail className="text-[#c5a059] mt-1" size={18} />
                <div>
                  <p className="uppercase font-bold tracking-tighter text-[10px] text-slate-400">Email Address</p>
                  <p className="font-medium">concierge@luxuryestates.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="text-[#c5a059] mt-1" size={18} />
                <div>
                  <p className="uppercase font-bold tracking-tighter text-[10px] text-slate-400">Global Headquarters</p>
                  <p className="font-medium">123 Golden Plaza, Elite District, Dubai</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-[#c5a059] mt-1" size={18} />
                <div>
                  <p className="uppercase font-bold tracking-tighter text-[10px] text-slate-400">Consultation Hours</p>
                  <p className="font-medium">Mon – Sat: 09:00 AM – 08:00 PM GST</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: THE FORM CARD */}
          <div className="bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-50">
            <div className="flex border-b mb-10">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 pb-4 text-xs font-bold uppercase tracking-widest transition-all ${
                    activeTab === tab 
                    ? 'border-b-2 border-[#c5a059] text-slate-900' 
                    : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Full Name</label>
                  <input type="text" placeholder="Shubham Nirmal" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#c5a059] transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Email Address</label>
                  <input type="email" placeholder="shubham@example.com" className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#c5a059] transition-all" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Interested Area</label>
                  <select className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#c5a059] outline-none">
                    <option>Downtown Penthouse</option>
                    <option>Beachfront Villa</option>
                    <option>Suburban Estate</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Investment Range</label>
                  <select className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#c5a059] outline-none">
                    <option>$5M – $10M</option>
                    <option>$10M – $25M</option>
                    <option>$25M+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Specific Requirements</label>
                <textarea 
                  rows="4" 
                  placeholder="Tell us about your preferred lifestyle..."
                  className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#c5a059] transition-all"
                ></textarea>
              </div>

              <button className="w-full bg-slate-900 text-white py-5 rounded-xl font-bold uppercase text-xs tracking-[0.2em] hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                Request Exclusive Details
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* NEW SECTION: COMMON ENQUIRIES & CTA */}
      <section className="bg-[#f9f7f2] pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-slate-900 mb-4">Common Enquiries</h2>
            <p className="text-slate-500">Everything you need to know about the luxury acquisition process.</p>
          </div>

          <div className="space-y-4 mb-24">
            {[
              { q: "What are the standard brokerage commissions?", a: "Typically 2-5%." },
              { q: "Is RERA compliance guaranteed for all listings?", a: "Yes, 100% compliance guaranteed." },
              { q: "Do you provide bespoke mortgage and financing solutions?", a: "Yes, through elite banking partners." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden group">
                <button className="w-full p-6 text-left flex justify-between items-center hover:bg-slate-50 transition-colors">
                  <span className="font-bold text-slate-900">{item.q}</span>
                  <ChevronDown className="text-slate-400 group-hover:text-[#c5a059] transition-transform" size={20} />
                </button>
              </div>
            ))}
          </div>

          {/* CTA BANNER */}
          <div className="relative bg-[#0f172a] rounded-[2rem] p-8 md:p-16 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="absolute right-[-5%] bottom-[-20%] w-64 h-64 bg-white/5 rounded-full pointer-events-none"></div>
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Join our Exclusive Network</h2>
              <p className="text-slate-400 max-w-md leading-relaxed">Join our WhatsApp Channel for off-market listings.</p>
            </div>
            <button className="relative z-10 flex items-center gap-3 bg-[#c5a059] hover:bg-[#b38f4a] text-slate-900 px-8 py-4 rounded-full font-bold transition-all shadow-xl whitespace-nowrap">
              <MessageSquare size={20} />
              Join our WhatsApp Channel
            </button>
          </div>
        </div>
      </section>
    </> // <--- Add this closing Fragment
  );
};

export default Contact;