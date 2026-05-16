import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Paperclip, MoreHorizontal, Search, 
  User, Check, CheckCheck, Smile, Phone, Video
} from 'lucide-react';
import { motion } from 'motion/react';
import { auth, db } from '../lib/firebase.ts';
import { 
  collection, query, where, getDocs, 
  addDoc, serverTimestamp, onSnapshot, 
  orderBy, doc, setDoc 
} from 'firebase/firestore';

export default function Messages() {
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState<any[]>([]);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auth.currentUser) return;

    // Fetch or create user's main chat with Akrit Support
    async function initChat() {
      const q = query(collection(db, 'chats'), where('participants', 'array-contains', auth.currentUser!.uid));
      const querySnapshot = await getDocs(q);
      
      let userChats = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      if (userChats.length === 0) {
        // Create initial support chat
        const newChatRef = await addDoc(collection(db, 'chats'), {
          participants: [auth.currentUser!.uid, 'akrit-support-id'],
          lastMessage: 'Channel initialized. Waiting for operator...',
          updatedAt: serverTimestamp(),
          name: 'Akrit Support Team'
        });
        // Let the user send their first message instead of support sending one
        setActiveChat({ id: newChatRef.id, name: 'Akrit Support Team' });
      } else {
        setChats(userChats);
        setActiveChat(userChats[0]);
      }
    }

    initChat();
  }, []);

  useEffect(() => {
    if (!activeChat) return;

    const q = query(
      collection(db, `chats/${activeChat.id}/messages`),
      orderBy('createdAt', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(msgs);
      scrollToBottom();
    }, (error) => {
      console.error("Chat sync error:", error);
    });

    return () => unsubscribe();
  }, [activeChat]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !activeChat || !auth.currentUser) return;

    try {
      const msgData = {
        chatId: activeChat.id,
        senderId: auth.currentUser.uid,
        text: message,
        createdAt: serverTimestamp(),
        isRead: false
      };

      await addDoc(collection(db, `chats/${activeChat.id}/messages`), msgData);
      
      // Update chat's last message
      await setDoc(doc(db, 'chats', activeChat.id), {
        lastMessage: message,
        updatedAt: serverTimestamp()
      }, { merge: true });

      setMessage('');
    } catch (err) {
      console.error("Send message error:", err);
    }
  };

  return (
    <div className="h-full flex space-x-8">
      {/* Search & Chat List */}
      <div className="w-96 flex flex-col space-y-6">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-neon-green transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search Communications..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-xs font-bold uppercase tracking-widest outline-none focus:border-neon-green/50"
          />
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
          {chats.map((chat) => (
            <button 
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`w-full p-6 rounded-[2rem] border transition-all text-left flex items-start space-x-4 group ${activeChat?.id === chat.id ? 'bg-white/10 border-white/10' : 'bg-transparent border-transparent hover:bg-white/5'}`}
            >
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center font-display font-bold text-neon-green">
                   {(chat.name || 'S').charAt(0)}
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-neon-green rounded-full border-2 border-premium-black shadow-[0_0_10px_#39FF14]" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="flex justify-between items-center mb-1">
                  <h4 className="text-sm font-bold uppercase tracking-tighter italic truncate">{chat.name || 'Akrit Support'}</h4>
                  <span className="text-[9px] font-bold text-white/20 uppercase">
                    {chat.updatedAt?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-white/40 truncate italic">{chat.lastMessage}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Chat */}
      <div className="flex-1 glass-card rounded-[3rem] flex flex-col overflow-hidden border border-white/5">
        {/* Chat Header */}
        <div className="p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
          <div className="flex items-center space-x-4">
             <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                <User size={24} className="text-white/20" />
             </div>
             <div>
                <h3 className="font-display text-xl font-bold uppercase italic tracking-tighter">{activeChat?.name || 'Support Sector'}</h3>
                <div className="flex items-center space-x-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                   <span className="text-[9px] font-bold uppercase tracking-widest text-neon-green">Protocol Active</span>
                </div>
             </div>
          </div>
          <div className="flex items-center space-x-4">
             <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-white/40 hover:text-white"><Phone size={18} /></button>
             <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-white/40 hover:text-white"><Video size={18} /></button>
             <button className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-white/40 hover:text-white"><MoreHorizontal size={18} /></button>
          </div>
        </div>

        {/* Message View */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
           {messages.map((msg) => {
             const isMe = msg.senderId === auth.currentUser?.uid;
             return (
               <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                 <div className={`max-w-md ${isMe ? 'items-end' : 'items-start'} flex flex-col space-y-2`}>
                   <div className={`p-6 rounded-[2.5rem] text-sm leading-relaxed ${isMe ? 'bg-neon-green text-black font-medium rounded-tr-none' : 'bg-white/5 text-white/80 rounded-tl-none border border-white/5 italic'}`}>
                      {msg.text}
                   </div>
                   <div className="flex items-center space-x-2 px-2">
                      <span className="text-[9px] font-bold text-white/20 uppercase">
                        {msg.createdAt?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {isMe && <CheckCheck size={12} className="text-neon-green" />}
                   </div>
                 </div>
               </div>
             );
           })}
           <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-8 border-t border-white/5 bg-white/[0.01]">
          <form onSubmit={handleSendMessage} className="relative group">
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Transmit message to sector command..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-5 pl-8 pr-32 text-sm outline-none focus:border-neon-green/50 transition-all font-bold placeholder:text-white/10"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-3">
               <button type="button" className="p-2 text-white/20 hover:text-white transition-colors"><Smile size={20} /></button>
               <button type="button" className="p-2 text-white/20 hover:text-white transition-colors"><Paperclip size={20} /></button>
               <button type="submit" className="p-3 bg-neon-green text-black rounded-full shadow-[0_0_15px_rgba(57,255,20,0.4)] hover:scale-105 transition-transform">
                  <Send size={18} />
               </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
