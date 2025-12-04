import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  const [isEmbed, setIsEmbed] = useState(false);

  useEffect(() => {
    // Check if running in embed mode via URL parameter
    const params = new URLSearchParams(window.location.search);
    setIsEmbed(params.get('embed') === 'true');
  }, []);

  return (
    <div className="relative min-h-screen bg-[#e8e6e1] selection:bg-orange-200 selection:text-orange-900">
      
      {/* Navigation - Hidden in Embed Mode */}
      {!isEmbed && (
        <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 mix-blend-difference text-white">
          <div className="font-['Syne'] font-bold text-xl tracking-wide">ODILE</div>
          <div className="flex gap-6 text-sm font-medium tracking-widest uppercase">
            <a href="#" className="hover:opacity-50 transition-opacity">Work</a>
            <a href="#" className="hover:opacity-50 transition-opacity">About</a>
            <a href="#" className="hover:opacity-50 transition-opacity">Contact</a>
          </div>
        </nav>
      )}

      <main>
        <Hero isEmbed={isEmbed} />
        {!isEmbed && <Gallery />}
      </main>

      {/* Footer - Hidden in Embed Mode */}
      {!isEmbed && (
        <footer className="bg-neutral-900 text-neutral-400 py-12 text-center">
          <p className="font-['Syne'] text-2xl text-white mb-4">Let's grow together.</p>
          <div className="flex justify-center gap-4 mb-8">
             <a href="#" className="hover:text-white transition-colors">Instagram</a>
             <a href="#" className="hover:text-white transition-colors">Behance</a>
             <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          <p className="text-xs tracking-wider opacity-50">&copy; {new Date().getFullYear()} Odile Williams. All rights reserved.</p>
        </footer>
      )}

      {/* Chat is always available, but simpler in embed if desired */}
      <ChatWidget />
    </div>
  );
};

export default App;