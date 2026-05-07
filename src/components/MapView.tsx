import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

export default function MapView() {
  return (
    <div className="h-full bg-blue-100 flex items-center justify-center relative overflow-hidden">
      {/* Mock Map Texture */}
      <div className="absolute inset-0 opacity-40">
        <div className="w-full h-full" style={{ 
          backgroundImage: 'radial-gradient(circle at 10px 10px, #94a3b8 1px, transparent 0)',
          backgroundSize: '40px 40px' 
        }} />
      </div>
      
      <div className="relative z-10 text-center p-8">
        <div className="w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center mx-auto mb-4 border-4 border-blue-400">
           <MapPin size={40} className="text-blue-500" />
        </div>
        <h1 className="text-2xl font-black text-blue-900 mb-2">Snap Map</h1>
        <p className="text-blue-700/60 max-w-xs">See where in the world your friends are snapping from!</p>
        
        <div className="mt-8 flex flex-col items-center">
           <div className="w-12 h-12 bg-white rounded-2xl shadow-md rotate-12 flex items-center justify-center overflow-hidden mb-[-10px] z-20">
              <img src="https://picsum.photos/seed/friend1/100/100" alt="Friend" referrerPolicy="no-referrer" />
           </div>
           <div className="w-12 h-12 bg-white rounded-2xl shadow-md -rotate-12 flex items-center justify-center overflow-hidden z-10">
              <img src="https://picsum.photos/seed/friend2/100/100" alt="Friend" referrerPolicy="no-referrer" />
           </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6">
        <button className="w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-blue-500 hover:scale-110 active:scale-95 transition-transform">
           <Navigation size={28} />
        </button>
      </div>
    </div>
  );
}
