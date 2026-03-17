import React from 'react';


function Properties() {
  const propertyList = [
    {
      id: 1,
      name: "The Azure Pavilion",
      price: "$8,450,000",
      location: "PALM JUMEIRAH, DUBAI",
      badges: ["FEATURED", "URGENT SALE"],
      specs: { area: "4,500 sqft", beds: "5 BHK", status: "Ready" },
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    },
    {
      id: 2,
      name: "Opal Heights Manor",
      price: "$12,200,000",
      location: "BEL AIR, CALIFORNIA",
      badges: ["EXQUISITE"],
      specs: { area: "8,200 sqft", beds: "7 BHK", status: "Under-Con" },
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
    },
    {
      id: 3,
      name: "The Crown Penthouse",
      price: "$15,000,000",
      location: "MAYFAIR, LONDON",
      badges: ["FEATURED"],
      specs: { area: "3,800 sqft", beds: "4 BHK", status: "Ready" },
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
},
    {
      id: 4,
      name: "Villa Mediterranea",
      price: "€6,900,000",
      location: "COSTA SMERALDA, ITALY",
      badges: ["NEW LISTING"],
      specs: { area: "5,200 sqft", beds: "6 BHK", status: "Ready" },
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9",
     }
  ];

  return (
    <div className="bg-[#fdfcfb] min-h-screen">
      {/* TOP FILTER BAR */}
      <div className="border-b bg-white p-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3 justify-center">
          <select className="border p-2 rounded text-sm w-40"><option>Dubai, UAE</option></select>
          <select className="border p-2 rounded text-sm w-40"><option>All Types</option></select>
          <select className="border p-2 rounded text-sm w-40"><option>BHK</option></select>
          <div className="flex items-center gap-2 border p-2 rounded text-sm">
            <span>Price Range</span>
            <input type="range" className="accent-yellow-600" />
          </div>
          <button className="bg-[#0f172a] text-white px-6 py-2 rounded text-sm">Sort</button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* HEADER */}
        <div className="border-l-4 border-yellow-600 pl-6 mb-12">
          <h1 className="text-4xl font-serif text-[#0f172a]">Curated Masterpieces</h1>
          <p className="text-gray-500 mt-2 max-w-xl">
            Discover an exclusive collection of high-end residences, from penthouses in the clouds to sprawling coastal villas.
          </p>
        </div>

        {/* PROPERTY GRID (2 Columns as requested) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {propertyList.map((item) => (
            <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
              {/* IMAGE SECTION */}
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {item.badges.map((b) => (
                    <span key={b} className={`text-[10px] font-bold px-2 py-1 rounded ${b === 'URGENT SALE' ? 'bg-red-600 text-white' : 'bg-yellow-600/90 text-white'}`}>
                      {b}
                    </span>
                  ))}
                </div>
                <button className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white">
                  ♡
                </button>
              </div>

              {/* CONTENT SECTION */}
              <div className="p-6">
                <p className="text-yellow-700 text-[10px] font-bold tracking-widest uppercase mb-1">
                  📍 {item.location}
                </p>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-serif text-gray-800">{item.name}</h2>
                  <p className="text-xl font-bold text-[#0f172a]">{item.price}</p>
                </div>

                {/* SPECS */}
                <div className="flex gap-4 text-xs text-gray-500 mb-8 border-t pt-4">
                  <span className="flex items-center gap-1">📐 {item.specs.area}</span>
                  <span className="flex items-center gap-1">🛏️ {item.specs.beds}</span>
                  <span className="flex items-center gap-1">✅ {item.specs.status}</span>
                </div>

                {/* BUTTONS */}
                <div className="flex gap-3">
                  <button className="flex-1 border border-gray-300 py-3 rounded-md font-semibold text-gray-700 hover:bg-gray-50 transition uppercase text-xs tracking-widest">
                    Details
                  </button>
                  <button className="flex-1 bg-yellow-600 text-white py-3 rounded-md font-semibold hover:bg-yellow-700 transition uppercase text-xs tracking-widest">
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="mt-16 flex justify-center gap-2">
          {[1, 2, 3, '...', 12].map((page, i) => (
            <button key={i} className={`w-10 h-10 rounded flex items-center justify-center text-sm ${page === 1 ? 'bg-[#0f172a] text-white' : 'bg-white border text-gray-600'}`}>
              {page}
            </button>
          ))}
        </div>
      </div>
      {/* NEW SECTION: LIFESTYLE CATEGORIES */}
        <div className="mt-24 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-[#0f172a]">Explore by Lifestyle</h2>
            <p className="text-gray-500 mt-2">Find a home that matches your way of living</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[500px]">
            {/* Coastal Living */}
            <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Coastal"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-white text-2xl font-serif">Coastal Retreats</h3>
                <p className="text-gray-300 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity">12 Properties</p>
              </div>
            </div>

            {/* Urban Penthouses */}
            <div className="md:col-span-1 grid grid-rows-2 gap-6">
              <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt="Urban"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-serif">City Penthouses</h3>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  alt="Modern"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-serif">Modern Minimalist</h3>
                </div>
              </div>
            </div>

            {/* Countryside Estates */}
            <div className="relative group overflow-hidden rounded-2xl cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Nature"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-white text-2xl font-serif">Countryside Estates</h3>
                <p className="text-gray-300 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity">8 Properties</p>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}

export default Properties;