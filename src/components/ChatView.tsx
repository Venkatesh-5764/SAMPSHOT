import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Camera, MessageSquare, Plus, ChevronRight, X, Send } from 'lucide-react';
import { Friend, Message } from '../types';

export default function ChatView() {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);
  const [chatText, setChatText] = useState('');

  useEffect(() => {
    fetchFriends();
    fetchMessages();
  }, []);

  const fetchFriends = async () => {
    const res = await fetch('/api/friends');
    const data = await res.json();
    setFriends(data);
  };

  const fetchMessages = async () => {
    const res = await fetch('/api/messages');
    const data = await res.json();
    setMessages(data);
  };

  const sendMessage = async () => {
    if (!chatText || !selectedFriend) return;
    
    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: selectedFriend.username, text: chatText })
    });

    if (res.ok) {
      setChatText('');
      fetchMessages();
    }
  };

  return (
    <div className="h-full bg-white text-black flex flex-col">
      <div className="pt-16 px-4 pb-4 border-b border-gray-100 flex justify-between items-center bg-white z-10 sticky top-0">
        <h1 className="text-2xl font-black">Chat</h1>
        <div className="flex space-x-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <Plus size={20} />
          </div>
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
             <MessageSquare size={20} />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-1">
        {friends.map((friend) => {
          const lastMsg = messages.filter(m => m.from === friend.username || m.to === friend.username).slice(-1)[0];
          
          return (
            <button 
              key={friend.username}
              onClick={() => setSelectedFriend(friend)}
              className="w-full flex items-center p-3 hover:bg-gray-50 active:scale-[0.98] transition-all border-b border-gray-50 last:border-0"
            >
              <div className="relative">
                <img 
                  src={friend.avatar} 
                  className="w-14 h-14 rounded-full border-2 border-blue-400 p-0.5" 
                  alt={friend.name}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="ml-3 flex-1 text-left">
                <h3 className="font-bold text-lg leading-tight">{friend.name}</h3>
                <div className="flex items-center space-x-2">
                   <p className="text-sm text-gray-500 font-medium truncate max-w-[200px]">
                     {lastMsg ? lastMsg.text : 'New Snap • 2m'}
                   </p>
                </div>
              </div>
              <div className="flex items-center space-x-3 pr-2">
                <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center">
                   <ChevronRight size={18} className="text-gray-300" />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Chat Detail Overlay */}
      <AnimatePresence>
        {selectedFriend && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute inset-0 bg-white z-[60] flex flex-col"
          >
            <div className="pt-16 px-4 pb-4 flex items-center border-b border-gray-100">
              <button onClick={() => setSelectedFriend(null)} className="mr-4">
                <ChevronRight size={28} className="rotate-180" />
              </button>
              <img 
                src={selectedFriend.avatar} 
                className="w-10 h-10 rounded-full mr-3" 
                alt={selectedFriend.name}
                referrerPolicy="no-referrer"
              />
              <h2 className="text-xl font-bold">{selectedFriend.name}</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col space-y-4">
              {messages
                .filter(m => m.from === selectedFriend.username || m.to === selectedFriend.username)
                .map((msg, idx) => (
                  <div 
                    key={idx}
                    className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] p-3 rounded-2xl ${
                      msg.from === 'me' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-black'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
            </div>

            <div className="p-4 border-t border-gray-100 pb-8 flex items-center space-x-3">
              <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                <Camera size={20} />
              </div>
              <div className="flex-1 bg-gray-100 rounded-full px-4 py-2 flex items-center">
                <input 
                  type="text" 
                  placeholder="Send a Chat"
                  className="bg-transparent w-full outline-none"
                  value={chatText}
                  onChange={(e) => setChatText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                />
                <button onClick={sendMessage}>
                   <Send size={18} className="text-blue-500" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
