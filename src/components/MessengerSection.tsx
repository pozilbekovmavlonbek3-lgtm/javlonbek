import React, { useState, useEffect, useRef } from "react";
import { Send, Search, MoreVertical, Paperclip } from "lucide-react";
import { Socket } from "socket.io-client";
import { cn } from "../lib/utils";
import { Message, Chat } from "../types";

export const MessengerSection = ({ socket, userName }: { socket: Socket | null, userName: string }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [activeChat, setActiveChat] = useState<Chat>({ id: "Elementary Guruhi", name: "Elementary Guruhi", type: "group" });
  const [chats, setChats] = useState<Chat[]>([
    { id: "Elementary Guruhi", name: "Elementary Guruhi", type: "group", lastMessage: "Xush kelibsiz!" },
    { id: "Intermediate Guruhi", name: "Intermediate Guruhi", type: "group" },
    { id: "Advanced Guruhi", name: "Advanced Guruhi", type: "group" },
  ]);
  const [onlineUsers, setOnlineUsers] = useState<{ id: string, name: string }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!socket) return;
    
    socket.emit("register_user", userName);
    socket.on("update_user_list", (users: { id: string, name: string }[]) => {
      setOnlineUsers(users.filter(u => u.name !== userName));
    });

    const handleMessage = (msg: Message) => {
      const isForActiveChat = 
        (activeChat.type === "group" && msg.room === activeChat.id) ||
        (activeChat.type === "private" && (msg.senderId === activeChat.recipientId || msg.senderId === socket.id));
      
      if (isForActiveChat) {
        setMessages(prev => [...prev, msg]);
      }
    };

    socket.on("receive_message", handleMessage);
    return () => {
      socket.off("receive_message", handleMessage);
      socket.off("update_user_list");
    };
  }, [socket, activeChat, userName]);

  useEffect(() => {
    if (activeChat.type === "group" && socket) {
      socket.emit("join_room", activeChat.id);
    }
    setMessages([]);
  }, [activeChat, socket]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !socket) return;
    const messageData: any = { senderId: socket.id, senderName: userName, text: input };
    if (activeChat.type === "group") messageData.room = activeChat.id;
    else messageData.recipientId = activeChat.recipientId;

    socket.emit("send_message", messageData);
    setInput("");
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
      <div className="w-80 border-r border-slate-100 flex flex-col bg-slate-50/50">
        <div className="p-4 border-b bg-white"><h3 className="font-bold text-slate-800">Chatlar</h3></div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Guruhlar</div>
          {chats.filter(c => c.type === "group").map(chat => (
            <div key={chat.id} onClick={() => setActiveChat(chat)} className={cn("flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all", activeChat.id === chat.id ? "bg-indigo-600 text-white shadow-md" : "hover:bg-white")}>
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold", activeChat.id === chat.id ? "bg-indigo-500" : "bg-indigo-100 text-indigo-600")}>{chat.name[0]}</div>
              <div className="flex-1 min-w-0"><div className="font-bold text-sm truncate">{chat.name}</div></div>
            </div>
          ))}
          <div className="px-3 py-2 mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Online Foydalanuvchilar</div>
          {onlineUsers.map(user => (
            <div key={user.id} onClick={() => setActiveChat({ id: user.id, name: user.name, type: "private", recipientId: user.id })} className={cn("flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all", activeChat.recipientId === user.id ? "bg-indigo-600 text-white shadow-md" : "hover:bg-white")}>
              <div className="relative"><div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold", activeChat.recipientId === user.id ? "bg-indigo-500" : "bg-slate-200 text-slate-600")}>{user.name[0]}</div><div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div></div>
              <div className="flex-1 min-w-0"><div className="font-bold text-sm truncate">{user.name}</div></div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 flex flex-col bg-white">
        <div className="p-4 border-b flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">{activeChat.name[0]}</div>
            <div>
              <h3 className="font-bold text-slate-800">{activeChat.name}</h3>
              <p className="text-xs text-green-600 font-medium">{activeChat.type === "group" ? "Guruh suhbati" : "Shaxsiy yozishma"}</p>
            </div>
          </div>
          <div className="flex gap-2 text-slate-400"><Search size={20} /><MoreVertical size={20} /></div>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
          {messages.map((msg) => (
            <div key={msg.id} className={cn("flex flex-col max-w-[70%]", msg.senderName === userName ? "ml-auto items-end" : "items-start")}>
              {activeChat.type === "group" && msg.senderName !== userName && <span className="text-[10px] font-bold text-slate-400 mb-1 px-2">{msg.senderName}</span>}
              <div className={cn("px-4 py-2.5 rounded-2xl text-sm shadow-sm relative", msg.senderName === userName ? "bg-indigo-600 text-white rounded-tr-none" : "bg-white text-slate-800 rounded-tl-none border border-slate-100")}>
                {msg.text}
                <div className={cn("text-[9px] mt-1 text-right opacity-70", msg.senderName === userName ? "text-indigo-100" : "text-slate-400")}>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
              </div>
            </div>
          ))}
          <div ref={scrollRef} />
        </div>
        <div className="p-4 bg-white border-t flex gap-2 items-center">
          <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Paperclip size={20} /></button>
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === "Enter" && sendMessage()} placeholder="Xabar yozing..." className="flex-1 bg-slate-100 border-none rounded-2xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all" />
          <button onClick={sendMessage} disabled={!input.trim()} className={cn("p-2.5 rounded-2xl transition-all shadow-md", input.trim() ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-slate-200 text-slate-400")}><Send size={20} /></button>
        </div>
      </div>
    </div>
  );
};
