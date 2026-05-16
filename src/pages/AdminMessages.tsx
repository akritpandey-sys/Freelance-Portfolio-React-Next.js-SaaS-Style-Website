import React, { useState, useEffect } from 'react';
import { 
  Search, User, Send, Paperclip, 
  MoreHorizontal, CheckCheck, Smile,
  ChevronRight, MessageSquare
} from 'lucide-react';
import { db, auth } from '../lib/firebase.ts';
import { 
  collection, query, onSnapshot, orderBy, 
  doc, setDoc, addDoc, serverTimestamp 
} from 'firebase/firestore';

export default function AdminMessages() {
  const [chats, setChats] = useState<any[]>([]);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Listen to all chats
    const q = query(collection(db, 'chats'), orderBy('updatedAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setChats(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!activeChat) return;

    const q = query(
      collection(db, `chats/${activeChat.id}/messages`),
      orderBy('createdAt', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [activeChat]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !activeChat || !auth.currentUser) return;

    try {
      const msgData = {
        chatId: activeChat.id,
        senderId: 'akrit-support-id', // Use support ID for admin
        text: message,
        createdAt: serverTimestamp(),
        isRead: false
      };

      await addDoc(collection(db, `chats/${activeChat.id}/messages`), msgData);
      
      await setDoc(doc(db, 'chats', activeChat.id), {
        lastMessage: message,
        updatedAt: serverTimestamp()
      }, { merge: true });

      setMessage('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="h-[calc(100vh-160px)] flex space-x-8">
      {/* Sessions List */}
      <div className="w-96 flex flex-col space-y-6">
        <div>
          <h2 className="font-display text-4xl font-bold uppercase italic tracking-tighter mb-2">Comms Hub</h2>
          <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest italic">All active operator signals</p>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
          <input 
            type="text" 
            placeholder="Search signals..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-neon-green/50"
          />
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
          {isLoading ? (
            <div className="p-10 text-center opacity-20 animate-pulse font-bold uppercase italic tracking-widest">Scanning Comms...</div>
          ) : chats.map((chat) => (
            <button 
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`w-full p-6 bg-[#0c0c0c] rounded-[2rem] border transition-all text-left flex items-start space-x-4 group ${activeChat?.id === chat.id ? 'border-white/20 ring-1 ring-white/20 bg-white/5' : 'border-white/5 opacity-60 hover:opacity-100 hover:border-white/10'}`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center font-display font-bold text-white/20">
                 {chat.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 overflow-hidden">
                <h4 className="text-xs font-bold uppercase tracking-tighter italic mb-1 truncate">{chat.name || 'Anonymous User'}</h4>
                <p className="text-[10px] text-white/30 truncate italic tracking-tight">{chat.lastMessage}</p>
              </div>
              <ChevronRight size={14} className="text-white/10 group-hover:text-white transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Terminal View */}
      <div className="flex-1 bg-[#0c0c0c] border border-white/5 rounded-[3rem] flex flex-col overflow-hidden relative shadow-2xl">
        {activeChat ? (
          <>
            <div className="p-10 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                 <div className="w-14 h-14 rounded-[1.5rem] bg-white text-black flex items-center justify-center font-display font-bold text-xl">
                    {activeChat.name?.charAt(0) || 'U'}
                 </div>
                 <div>
                    <h3 className="font-display text-3xl font-bold uppercase italic tracking-tighter leading-none mb-2">{activeChat.name || 'User Instance'}</h3>
                    <div className="flex items-center space-x-2">
                       <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                       <p className="text-[10px] font-bold text-neon-green uppercase tracking-widest italic">Signal Established</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-12 space-y-8 custom-scrollbar">
               {messages.map((msg) => {
                 const isSupport = msg.senderId === 'akrit-support-id';
                 return (
                   <div key={msg.id} className={`flex ${isSupport ? 'justify-end' : 'justify-start'}`}>
                     <div className={`max-w-lg ${isSupport ? 'bg-white text-black font-medium border-transparent rounded-tr-none shadow-xl' : 'bg-white/5 text-white/60 rounded-tl-none border border-white/10 italic'} p-6 rounded-[2.5rem] text-sm leading-relaxed relative`}>
                        {msg.text}
                        <div className={`absolute bottom-full mb-2 ${isSupport ? 'right-0' : 'left-0'} text-[9px] font-bold uppercase tracking-widest opacity-20`}>
                           {isSupport ? 'Operator Response' : 'Incoming Signal'}
                        </div>
                     </div>
                   </div>
                 );
               })}
            </div>

            <div className="p-10 border-t border-white/5 bg-white/[0.01]">
              <form onSubmit={handleSendMessage} className="relative">
                <input 
                  type="text" 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Transmit operator payload..." 
                  className="w-full bg-[#111] border border-white/10 rounded-full py-6 pl-10 pr-20 text-xs font-bold uppercase tracking-[0.2em] outline-none focus:border-white/30 transition-all placeholder:opacity-10"
                />
                <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform active:scale-95 shadow-xl">
                   <Send size={18} />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-20 opacity-10">
             <MessageSquare size={120} className="mb-10" strokeWidth={0.5} />
             <h2 className="font-display text-4xl font-bold uppercase italic tracking-tighter">Communication Terminal</h2>
             <p className="text-[10px] font-bold uppercase tracking-[0.5em] mt-4">Awaiting Signal Selection</p>
          </div>
        )}
      </div>
    </div>
  )
}
