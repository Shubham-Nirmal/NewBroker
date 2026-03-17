function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <div
        className="relative h-[90vh] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative text-center text-white px-4 max-w-3xl">
          
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Find Your Dream Property <br />
            in{" "}
            <span className="text-yellow-400">
              Baramati & Pune
            </span>
          </h1>

          <p className="mt-4 text-gray-200 text-sm md:text-base">
            Trusted Local Broker | Commission Only on Successful Deals.
            Experience seamless property journey with zero upfront fees.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex justify-center gap-4 flex-wrap">
            <button className="bg-yellow-500 text-black px-6 py-2 rounded font-semibold hover:bg-yellow-400">
              Search Properties
            </button>

            <button className="border border-white px-6 py-2 rounded hover:bg-white hover:text-black transition">
              💬 WhatsApp Us Now
            </button>
          </div>

          {/* SEARCH BOX */}
<div className="mt-8 bg-white text-black rounded-lg shadow-lg p-4 flex flex-col md:flex-row gap-3 items-center justify-between">
  
  <select className="border p-2 rounded w-full md:w-auto">
    <option>Baramati City</option>
    <option>Pune</option>
  </select>

  <select className="border p-2 rounded w-full md:w-auto">
    <option>Buy a Home</option>
    <option>Rent</option>
  </select>

  <select className="border p-2 rounded w-full md:w-auto">
    <option>₹50 Lac - ₹1 Cr</option>
    <option>₹1 Cr+</option>
  </select>

  <button className="bg-black text-white px-6 py-2 rounded w-full md:w-auto">
    🔍 Search
  </button>
</div>

        </div>
      </div>


      {/* SERVICES SECTION */}
    <div className="bg-[#f8f6f2] py-16 px-6 text-center">

  {/* Heading */}
  <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
    Bespoke Real Estate Services
  </h2>

  {/* Underline */}
  <div className="w-16 h-1 bg-yellow-500 mx-auto mt-3 mb-10"></div>

  {/* Cards */}
  <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

    {/* Card 1 */}
    <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-500 text-2xl">
        🏠
      </div>
      <h3 className="text-lg font-semibold text-gray-800">
        Buy a Property
      </h3>
      <p className="text-gray-500 text-sm mt-3">
        Find verified residential and commercial properties in prime
        locations with full legal verification and negotiation support.
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-500 text-2xl">
        🏷️
      </div>
      <h3 className="text-lg font-semibold text-gray-800">
        Sell Your Property
      </h3>
      <p className="text-gray-500 text-sm mt-3">
        Get the best market value for your assets. We manage marketing,
        site visits, and documentation from start to finish.
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-500 text-2xl">
        🏢
      </div>
      <h3 className="text-lg font-semibold text-gray-800">
        Rent a Property
      </h3>
      <p className="text-gray-500 text-sm mt-3">
        Exclusive listings of premium rental spaces. Hassle-free lease
        agreements and tenant background checks for owners.
      </p>
    </div>

  </div>
     </div>

     {/* FEATURED PROPERTIES SECTION */}
      <div className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-yellow-600 font-medium text-xs uppercase tracking-widest">
                Curated Listings
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mt-1">
                Featured Properties
              </h2>
            </div>
            <button className="text-sm font-semibold border-b-2 border-yellow-500 pb-1 hover:text-yellow-600 transition">
              View All Properties
            </button>
          </div>

          {/* Property Cards Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Property 1 */}
            <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750" 
                  alt="Amanora Gateway Towers" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                  Urgent Sale
                </span>
                <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">Amanora Gateway Towers</h3>
                  <p className="text-yellow-600 font-bold">₹2.4 Cr</p>
                </div>
                <p className="text-gray-400 text-sm flex items-center gap-1 mb-4">
                  📍 Hadapsar, Pune
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-6">
                  <span className="flex items-center gap-1">🛏️ 3 BHK</span>
                  <span className="flex items-center gap-1">📐 1,850 sq ft</span>
                  <span className="flex items-center gap-1">🚗 2 Parking</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-[#0f172a] text-white py-2.5 rounded-lg font-medium hover:bg-black transition">View Details</button>
                  <button className="px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <span className="text-lg">💬</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Property 2 */}
            <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1518780664697-55e3ad937233" 
                  alt="Baramati Garden Villa" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-black text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                  Exclusive
                </span>
                <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">Baramati Garden Villa</h3>
                  <p className="text-yellow-600 font-bold">₹1.1 Cr</p>
                </div>
                <p className="text-gray-400 text-sm flex items-center gap-1 mb-4">
                  📍 MIDC Road, Baramati
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-6">
                  <span className="flex items-center gap-1">🛏️ 4 BHK</span>
                  <span className="flex items-center gap-1">📐 2,400 sq ft</span>
                  <span className="flex items-center gap-1">🌳 Balcony</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-[#0f172a] text-white py-2.5 rounded-lg font-medium hover:bg-black transition">View Details</button>
                  <button className="px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <span className="text-lg">💬</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Property 3 */}
            <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1484154218962-a197022b5858" 
                  alt="Eon Waterfront II" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-gray-800">Eon Waterfront II</h3>
                  <p className="text-yellow-600 font-bold">₹3.8 Cr</p>
                </div>
                <p className="text-gray-400 text-sm flex items-center gap-1 mb-4">
                  📍 Kharadi, Pune
                </p>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-6">
                  <span className="flex items-center gap-1">🛏️ 4.5 BHK</span>
                  <span className="flex items-center gap-1">📐 3,200 sq ft</span>
                  <span className="flex items-center gap-1">🌊 River View</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-[#0f172a] text-white py-2.5 rounded-lg font-medium hover:bg-black transition">View Details</button>
                  <button className="px-4 py-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <span className="text-lg">💬</span>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* TRUST & PROMISE SECTION */}
      <div className="bg-[#0f172a] py-20 px-6 text-white">
        <div className="max-w-6xl mx-auto">
          {/* Header Area */}
          <div className="max-w-3xl mb-16">
            <span className="text-yellow-500 font-medium text-xs uppercase tracking-[0.2em]">
              Our Promise
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-6 leading-tight">
              Transparency & Trust in Every Square Foot
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              We've built our reputation on a "Client-First" philosophy. Unlike typical brokers, we don't 
              charge a penny until your deal is legally closed.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Feature 1 */}
            <div>
              <div className="text-yellow-500 text-4xl mb-6">
                🛡️ {/* Replace with a Lucide or Heroicon Shield icon if preferred */}
              </div>
              <h3 className="text-xl font-semibold mb-3">RERA Registered</h3>
              <p className="text-gray-400 text-sm leading-6">
                Operated by licensed professionals adhering to strict legal and ethical real estate guidelines.
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <div className="text-yellow-500 text-4xl mb-6">
                💵 {/* Replace with a Banknote icon */}
              </div>
              <h3 className="text-xl font-semibold mb-3">Zero Hidden Charges</h3>
              <p className="text-gray-400 text-sm leading-6">
                No administrative fees or hidden marketing costs. What you see is what you pay.
              </p>
            </div>

            {/* Feature 3 */}
            <div>
              <div className="text-yellow-500 text-4xl mb-6">
                🤝 {/* Replace with a Handshake icon */}
              </div>
              <h3 className="text-xl font-semibold mb-3">Commission After Deal Only</h3>
              <p className="text-gray-400 text-sm leading-6">
                We are incentivized to get you the best deal. Our payment is tied solely to your success.
              </p>
            </div>

            {/* Feature 4 */}
            <div>
              <div className="text-yellow-500 text-4xl mb-6">
                🗺️ {/* Replace with a Map icon */}
              </div>
              <h3 className="text-xl font-semibold mb-3">Local Market Expert</h3>
              <p className="text-gray-400 text-sm leading-6">
                Deep roots in Baramati and Pune mean we know the 'off-market' deals before anyone else.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* TESTIMONIALS SECTION */}
      <div className="bg-[#fcfbf7] py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
          
          {/* Left Stats Section */}
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-serif text-[#0f172a] mb-8 leading-tight">
              What Our Clients <br /> Are Saying
            </h2>
            <div className="flex gap-10">
              <div>
                <p className="text-4xl font-bold text-[#0f172a]">480+</p>
                <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">Deals Closed</p>
              </div>
              <div className="border-l border-gray-300 pl-10">
                <p className="text-4xl font-bold text-[#0f172a]">4.9/5</p>
                <div className="text-yellow-500 text-sm mt-1">⭐⭐⭐⭐⭐</div>
              </div>
            </div>
          </div>

          {/* Right Reviews Grid */}
          <div className="lg:w-2/3 grid md:grid-cols-2 gap-6">
            {/* Review 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="text-yellow-500 mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 italic mb-8 leading-relaxed">
                "The transparency was refreshing. They handled all the paperwork for my Baramati plot while I was in Pune. Highly recommended!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Amit" alt="Amit" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Amit Deshmukh</h4>
                  <p className="text-gray-400 text-xs">Business Owner, Baramati</p>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="text-yellow-500 mb-4">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 italic mb-8 leading-relaxed">
                "Found a premium 3BHK in Baner within a week. No pressure, no constant calling. Their commission model is very fair."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-pink-100 rounded-full overflow-hidden">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Priya" alt="Priya" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Priya Sharma</h4>
                  <p className="text-gray-400 text-xs">IT Professional, Pune</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LEAD GENERATION FORM SECTION */}
      <div className="bg-[#0f172a] pb-20 px-6">
        <div className="max-w-6xl mx-auto -translate-y-12">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-10">
            
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-serif text-[#0f172a] mb-4">Looking to Buy or Sell?</h2>
              <p className="text-gray-500 text-lg">
                Get a <span className="text-yellow-600 font-bold uppercase text-base">Free Consultation</span> today. Our experts will call you within 24 hours.
              </p>
            </div>

            <div className="lg:w-1/2 w-full">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-yellow-500 transition"
                />
                <input 
                  type="text" 
                  placeholder="Phone Number" 
                  className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-yellow-500 transition"
                />
                <select className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-yellow-500 transition text-gray-500">
                  <option>I want to Buy</option>
                  <option>I want to Sell</option>
                  <option>I want to Rent</option>
                </select>
                <button className="bg-[#0f172a] text-white font-bold py-3 px-6 rounded-lg hover:bg-black transition uppercase tracking-wider text-sm">
                  Request Callback
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div> 
  );
}

export default Home;