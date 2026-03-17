import React, { useState } from 'react';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('All Projects');

  const categories = ["All Projects", "Residential", "Commercial", "Luxury Plots", "Completed"];

  const projectList = [
    {
      id: 1,
      name: "Amanora Gateway Towers",
      location: "Hadapsar, Pune",
      price: "₹1.2Cr+",
      type: "Residential",
      status: "ONGOING",
      isRera: true,
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      features: ["🏋️ Gym", "🏊 Pool", "🌲 Gardens", "🅿️ Valet"]
    },
    {
      id: 2,
      name: "Midtown Corporate Hub",
      location: "Baramati Central",
      price: "₹45L+",
      type: "Commercial",
      status: "UPCOMING",
      isRera: false,
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=800&q=80",
      features: ["🎤 Conference", "⚡ Backup", "🛡️ 24/7 Sec", "🍽️ Food Court"]
    },
    {
      id: 3,
      name: "Royal Meadows Plots",
      location: "Hinjewadi Phase III",
      price: "₹85L+",
      type: "Luxury Plots",
      status: "ONGOING",
      isRera: false,
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
      features: ["💧 Water", "🚧 Gated", "🌳 Eco Park", "🛣️ Concrete Rd"]
    }
  ];

  const filteredProjects = activeTab === 'All Projects' 
    ? projectList 
    : projectList.filter(p => p.type === activeTab);

  return (
    <div className="bg-[#fdfcfb] min-h-screen font-sans">
      
      {/* HERO SECTION - Based on Image 2f4c64 */}
      <section className="relative h-[500px] w-full flex items-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80')` }}
        >
          {/* Brand-consistent Navy Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/95 via-[#0f172a]/80 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <span className="text-[#c5a059] font-bold uppercase text-xs tracking-[0.3em] mb-4 block">
            Premier Real Estate
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight max-w-3xl">
            Upcoming & Ongoing <br /> Projects in Baramati & Pune
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mb-10 font-light leading-relaxed">
            Curated collection of high-end residential apartments, commercial landmarks, and investment-grade plots.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#c5a059] hover:bg-[#b38f4a] text-slate-900 px-10 py-4 rounded-md font-bold transition-all uppercase text-xs tracking-widest shadow-xl">
              View All Projects
            </button>
            <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-sm px-10 py-4 rounded-md font-bold transition-all uppercase text-xs tracking-widest">
              Download Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* FILTER NAVIGATION - Based on Image 2f50dc */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-8 overflow-x-auto py-5 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`whitespace-nowrap pb-1 text-sm font-semibold tracking-wide transition-all border-b-2 ${
                activeTab === cat 
                ? 'text-[#0f172a] border-[#0f172a]' 
                : 'text-gray-400 border-transparent hover:text-[#0f172a]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </nav>

      {/* PROJECT GRID - Based on Image 3cfacd & 2f50dc */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col group">
              
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Status Badges */}
                <div className="absolute top-5 left-5 flex gap-2">
                  <span className={`text-[10px] font-bold px-3 py-1.5 rounded tracking-tighter text-white shadow-lg ${
                    project.status === 'UPCOMING' ? 'bg-[#c5a059]' : 'bg-green-600'
                  }`}>
                    {project.status}
                  </span>
                  {project.isRera && (
                    <span className="text-[10px] font-bold px-3 py-1.5 rounded bg-slate-900/90 backdrop-blur-md text-white shadow-lg">
                      RERA REGISTERED
                    </span>
                  )}
                </div>
                
                {/* Favorite Button */}
                <button className="absolute top-5 right-5 bg-white/20 backdrop-blur-md p-2.5 rounded-full text-white hover:bg-white hover:text-red-500 transition-all shadow-md">
                  ♥
                </button>

                {/* Property Type Icon */}
                <div className="absolute bottom-5 left-5 w-12 h-12 rounded-xl bg-[#0f172a]/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-white text-xl">
                   {project.type === 'Commercial' ? '🏢' : project.type === 'Luxury Plots' ? '🏞️' : '🏠'}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-[#c5a059] text-[10px] font-bold tracking-[0.2em] uppercase mb-1">
                      {project.location}
                    </p>
                    <h3 className="text-2xl font-serif text-[#0f172a] group-hover:text-[#c5a059] transition-colors">
                      {project.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest mb-1">{project.type}</p>
                    <span className="text-xl font-bold text-[#0f172a]">{project.price}</span>
                  </div>
                </div>

                {/* Amenity Grid */}
                <div className="grid grid-cols-4 gap-2 my-6 py-6 border-y border-gray-50">
                  {project.features.map((feat, i) => (
                    <div key={i} className="flex flex-col items-center gap-1.5 text-center">
                      <span className="text-lg">{feat.split(' ')[0]}</span>
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">{feat.split(' ')[1]}</span>
                    </div>
                  ))}
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-3 mt-auto">
                  <button className="flex-[1.5] bg-[#0f172a] text-white py-4 rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                    View Project
                  </button>
                  <button className="flex-1 border border-gray-200 text-slate-700 py-4 rounded-xl font-bold text-[10px] uppercase tracking-[0.1em] hover:bg-gray-50 transition-all">
                    Register Interest
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CALL TO ACTION - Based on Image 312181 */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#0f172a] rounded-[48px] p-16 md:p-24 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">
                Ready to find your <br /> next masterpiece?
              </h2>
              <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-14 font-light">
                Join over 500+ satisfied luxury homeowners who trusted us with their real estate journey.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                <button className="w-full sm:w-auto bg-[#c5a059] hover:bg-[#b38f4a] text-slate-900 px-12 py-5 rounded-xl font-bold transition-all shadow-xl uppercase text-xs tracking-widest">
                  Get in Touch
                </button>
                <button className="w-full sm:w-auto bg-transparent hover:bg-white/10 border border-white/20 text-white px-12 py-5 rounded-xl font-bold transition-all uppercase text-xs tracking-widest">
                  View Active Listings
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Projects;