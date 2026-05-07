import React from 'react';
import { Play, Flame, TrendingUp } from 'lucide-react';

export default function DiscoverView() {
  const trending = [
    { id: 1, title: 'Cool Tech 2026', author: 'ExtremeTV', icon: <Play /> },
    { id: 2, title: 'Morning Routine', author: 'DailyLife', icon: <Flame /> },
    { id: 3, title: 'Extreme Sports', author: 'GoBig', icon: <TrendingUp /> }
  ];

  return (
    <div className="h-full bg-white text-black flex flex-col">
      <div className="pt-16 px-4 pb-4 bg-white z-10 sticky top-0 border-b border-gray-100">
        <h1 className="text-2xl font-black">Discover</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <div>
          <h2 className="text-lg font-bold mb-3 flex items-center">
            <Flame size={20} className="text-red-500 mr-2" />
            Trending
          </h2>
          <div className="space-y-4">
            {trending.map(item => (
              <div key={item.id} className="relative aspect-video rounded-2xl overflow-hidden shadow-md bg-gray-900 group">
                <img 
                  src={`https://picsum.photos/seed/discover${item.id}/800/450`} 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform" 
                  alt="Video thumbnail"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-black text-lg">{item.title}</p>
                  <p className="text-white/60 text-sm">{item.author}</p>
                </div>
                <div className="absolute top-4 right-4 text-white">
                  {item.icon}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
           <h2 className="text-lg font-bold mb-3">Snap Originals</h2>
           <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-[3/4] bg-gray-100 rounded-2xl overflow-hidden relative shadow-sm">
                   <img 
                    src={`https://picsum.photos/seed/orig${i}/400/600`} 
                    className="w-full h-full object-cover" 
                    alt="Original"
                    referrerPolicy="no-referrer"
                   />
                   <div className="absolute inset-0 bg-black/20" />
                   <div className="absolute bottom-3 left-3">
                      <p className="text-white font-bold text-sm">Original {i}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
