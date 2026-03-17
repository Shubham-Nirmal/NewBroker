function Footer() {
  return (
    <footer className="bg-[#0b1221] text-white py-20 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="text-yellow-500 text-2xl">🏢</div>
            <h2 className="text-2xl font-serif font-semibold tracking-wide">PuneBroker</h2>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Redefining real estate brokerage in Maharashtra through luxury services, 
            absolute transparency, and a client-first commission model.
          </p>
          <div className="flex gap-4 pt-4">
            <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-all cursor-pointer text-gray-400">
              <span className="text-sm">🔗</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-all cursor-pointer text-gray-400">
              <span className="text-sm">🌐</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-all cursor-pointer text-gray-400">
              <span className="text-sm">👥</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-yellow-500 font-serif text-xl mb-8">Quick Links</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer transition">Residential Properties</li>
            <li className="hover:text-white cursor-pointer transition">Commercial Spaces</li>
            <li className="hover:text-white cursor-pointer transition">Plots for Sale</li>
            <li className="hover:text-white cursor-pointer transition">Legal Consultation</li>
          </ul>
        </div>

        {/* Locations */}
        <div>
          <h3 className="text-yellow-500 font-serif text-xl mb-8">Locations</h3>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer transition">Baramati MIDC</li>
            <li className="hover:text-white cursor-pointer transition">Pune – Koregaon Park</li>
            <li className="hover:text-white cursor-pointer transition">Pune – Baner/Hinjewadi</li>
            <li className="hover:text-white cursor-pointer transition">Pune – Kharadi/Hadapsar</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-yellow-500 font-serif text-xl mb-8">Contact</h3>
          <ul className="space-y-6 text-gray-400 text-sm">
            <li className="flex items-center gap-3">
              <span className="text-yellow-500">📞</span>
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-yellow-500">✉️</span>
              <span>contact@punebroker.com</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-yellow-500">📍</span>
              <span>MG Road, Pune – 411001</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-900 text-center text-gray-600 text-xs uppercase tracking-widest">
        © 2026 PuneBroker Website | All rights reserved
      </div>
    </footer>
  );
}

export default Footer;