import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MessageSquare, MapPin, Play, Search, User, Settings, Ghost, X, Send, Circle, RefreshCw, Download, Image as ImageIcon } from 'lucide-react';
import { ViewType, Story, Message, Friend } from './types';

// Components
import CameraView from './components/CameraView';
import ChatView from './components/ChatView';
import StoriesView from './components/StoriesView';
import MapView from './components/MapView';
import DiscoverView from './components/DiscoverView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('camera');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const renderView = () => {
    switch (currentView) {
      case 'map': return <MapView />;
      case 'chat': return <ChatView />;
      case 'camera': return <CameraView onCaptureSuccess={() => setCurrentView('stories')} />;
      case 'stories': return <StoriesView />;
      case 'discover': return <DiscoverView />;
      default: return <CameraView onCaptureSuccess={() => setCurrentView('stories')} />;
    }
  };

  const navItems = [
    { type: 'map' as ViewType, icon: MapPin, color: 'text-green-400' },
    { type: 'chat' as ViewType, icon: MessageSquare, color: 'text-blue-400' },
    { type: 'camera' as ViewType, icon: Camera, color: 'text-yellow-400' },
    { type: 'stories' as ViewType, icon: User, color: 'text-purple-400' },
    { type: 'discover' as ViewType, icon: Play, color: 'text-red-400' },
  ];

  return (
    <div className="h-screen w-full bg-black text-white overflow-hidden flex flex-col font-sans select-none">
      {/* Top Header */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 flex justify-between items-center pointer-events-none">
        <div className="flex space-x-4 pointer-events-auto">
          <button 
            onClick={() => setIsProfileOpen(true)}
            className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 active:scale-95 transition-transform"
          >
            <User size={20} className="text-yellow-400" />
          </button>
          <button className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
            <Search size={20} />
          </button>
        </div>
        
        <div className="flex space-x-4 pointer-events-auto">
          <button className="w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* Main Content View with Slide Transitions */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: currentView === 'camera' ? 0 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute inset-0"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <div className="h-20 bg-black/80 backdrop-blur-xl border-t border-white/10 flex justify-around items-center px-4 z-50">
        {navItems.map((item) => (
          <button
            key={item.type}
            onClick={() => setCurrentView(item.type)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ${
              currentView === item.type ? 'scale-110' : 'opacity-60 grayscale hover:opacity-100 hover:grayscale-0'
            }`}
          >
            <item.icon 
              size={28} 
              className={currentView === item.type ? item.color : 'text-white'} 
            />
            <motion.div 
              initial={false}
              animate={{ 
                width: currentView === item.type ? 4 : 0, 
                height: currentView === item.type ? 4 : 0,
                opacity: currentView === item.type ? 1 : 0
              }}
              className="mt-1 bg-white rounded-full"
            />
          </button>
        ))}
      </div>

      {/* Profile Overlay */}
      <AnimatePresence>
        {isProfileOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="absolute inset-0 bg-yellow-400 z-[100] p-6 flex flex-col"
          >
            <div className="flex justify-between items-start mb-8 text-black">
              <button 
                onClick={() => setIsProfileOpen(false)}
                className="w-10 h-10 bg-white/40 rounded-full flex items-center justify-center"
              >
                <X size={24} />
              </button>
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-white rounded-2xl mb-4 shadow-lg flex items-center justify-center">
                   <Ghost size={48} className="text-yellow-400" />
                </div>
                <h2 className="text-2xl font-bold">Snaply User</h2>
                <p className="text-black/60">snaply_2026 • 12,450</p>
              </div>
              <div className="w-10" />
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <h3 className="font-bold text-black mb-4">Stories</h3>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <Camera className="text-gray-400" />
                  </div>
                  <span className="text-black font-medium">Add to My Story</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <h3 className="font-bold text-black mb-4">Friends</h3>
                <p className="text-black/60">Manage your contacts and invites.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
