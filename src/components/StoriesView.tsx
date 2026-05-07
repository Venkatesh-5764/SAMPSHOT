import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Plus, MoreHorizontal, X, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Story } from '../types';

export default function StoriesView() {
  const [stories, setStories] = useState<Story[]>([]);
  const [activeStoryIdx, setActiveStoryIdx] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetchStories();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeStoryIdx !== null) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            handleNextStory();
            return 0;
          }
          return prev + 1;
        });
      }, 50); // 5 seconds total (100 * 50ms)
    }
    return () => clearInterval(interval);
  }, [activeStoryIdx]);

  const fetchStories = async () => {
    const res = await fetch('/api/stories');
    const data = await res.json();
    setStories(data);
  };

  const handleNextStory = () => {
    if (activeStoryIdx !== null) {
      if (activeStoryIdx < stories.length - 1) {
        setActiveStoryIdx(activeStoryIdx + 1);
      } else {
        setActiveStoryIdx(null);
      }
    }
  };

  const handlePrevStory = () => {
    if (activeStoryIdx !== null) {
      if (activeStoryIdx > 0) {
        setActiveStoryIdx(activeStoryIdx - 1);
      } else {
        setActiveStoryIdx(null);
      }
    }
  };

  return (
    <div className="h-full bg-white text-black flex flex-col">
      <div className="pt-16 px-4 pb-4 border-b border-gray-100 bg-white z-10">
        <h1 className="text-2xl font-black">Stories</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Friends Section */}
        <section className="mb-8">
          <h2 className="text-lg font-bold mb-4">Friends</h2>
          <div className="grid grid-cols-2 gap-4">
            {stories.map((story, idx) => (
              <button 
                key={story.id} 
                onClick={() => setActiveStoryIdx(idx)}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg group active:scale-95 transition-transform"
              >
                <img 
                  src={story.imageUrl} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                  alt="Story"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white font-bold text-sm">@{story.username}</p>
                </div>
                <div className="absolute top-2 left-2 w-10 h-10 border-2 border-white rounded-full overflow-hidden shadow-md">
                   <img src={`https://picsum.photos/seed/${story.username}/100/100`} alt="Avatar" referrerPolicy="no-referrer" />
                </div>
              </button>
            ))}
            
            {/* Add Story Button Placeholder */}
            {stories.length === 0 && (
              <div className="aspect-[3/4] rounded-2xl bg-gray-100 flex flex-col items-center justify-center border-2 border-dashed border-gray-300">
                <Plus size={32} className="text-gray-400 mb-2" />
                <p className="text-gray-500 font-medium text-sm">No stories yet</p>
              </div>
            )}
          </div>
        </section>

        {/* Subscriptions Section (Mock) */}
        <section>
          <h2 className="text-lg font-bold mb-4">Subscriptions</h2>
          <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex-shrink-0 w-32 flex flex-col items-center">
                <div className="w-20 h-20 bg-gray-200 rounded-full mb-2 overflow-hidden border-2 border-purple-500 p-0.5 shadow-sm">
                   <img src={`https://picsum.photos/seed/sub${i}/200/200`} className="rounded-full w-full h-full object-cover" alt="Sub" referrerPolicy="no-referrer" />
                </div>
                <span className="text-xs font-bold text-center">Creator {i}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Story Viewer Overlay */}
      <AnimatePresence>
        {activeStoryIdx !== null && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="absolute inset-0 z-[100] bg-black flex items-center justify-center"
          >
            <div className="relative h-full w-full max-w-lg mx-auto overflow-hidden shadow-2xl">
              <img 
                src={stories[activeStoryIdx].imageUrl} 
                className="w-full h-full object-cover" 
                alt="Story content"
                referrerPolicy="no-referrer"
              />

              {/* Progress Bars */}
              <div className="absolute top-2 inset-x-2 flex space-x-1 z-[110]">
                {stories.map((_, idx) => (
                  <div key={idx} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-white"
                      initial={{ width: 0 }}
                      animate={{ 
                        width: idx === activeStoryIdx ? `${progress}%` : idx < activeStoryIdx ? '100%' : '0%' 
                      }}
                      transition={{ duration: 0.05 }}
                    />
                  </div>
                ))}
              </div>

              {/* Story Header */}
              <div className="absolute top-6 left-4 flex items-center space-x-3 z-[110]">
                <div className="w-10 h-10 bg-white rounded-full p-0.5">
                   <img src={`https://picsum.photos/seed/${stories[activeStoryIdx].username}/100/100`} className="rounded-full w-full h-full object-cover" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm leading-tight">@{stories[activeStoryIdx].username}</h3>
                  <span className="text-white/60 text-xs">2h ago</span>
                </div>
              </div>

              <button 
                onClick={() => setActiveStoryIdx(null)}
                className="absolute top-6 right-4 z-[110] w-10 h-10 bg-black/20 rounded-full flex items-center justify-center text-white backdrop-blur-md"
              >
                <X size={24} />
              </button>

              {/* Navigation Zones */}
              <div className="absolute inset-y-0 left-0 w-1/4 z-[105]" onClick={handlePrevStory} />
              <div className="absolute inset-y-0 right-0 w-1/4 z-[105]" onClick={handleNextStory} />
              
              <div className="absolute bottom-10 inset-x-0 flex flex-col items-center z-[110]">
                 <ChevronLeft size={32} className="text-white/20 absolute -bottom-4 animate-bounce" />
                 <p className="text-white font-medium text-xs">Reply to Story</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
