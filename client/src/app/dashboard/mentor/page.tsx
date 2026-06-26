"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Brain, 
  Lightbulb, 
  LifeBuoy,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

type Message = {
  id: string;
  role: "buddy" | "user";
  content: string;
  timestamp: Date;
};

export default function MentorChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "buddy",
      content: "Hello Aryan! I'm Buddy, your AI Mentor. I'm here to help you navigate your career, plan your studies, or just provide some motivation. What's on your mind today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate Buddy's response
    setTimeout(() => {
      const buddyMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "buddy",
        content: "That's a great question! Based on your current roadmap and your goal of becoming a Full Stack Developer, I recommend focusing on mastering asynchronous programming in JavaScript first before diving deep into Node.js. Would you like me to find some high-quality resources for that?",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, buddyMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-180px)] flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20">
            <Bot className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-outfit">Talk to Buddy</h1>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Online & Ready to Mentor
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <BadgeItem icon={<Brain className="w-3 h-3" />} label="Career Advice" />
          <BadgeItem icon={<Lightbulb className="w-3 h-3" />} label="Study Help" />
          <BadgeItem icon={<LifeBuoy className="w-3 h-3" />} label="Motivation" />
        </div>
      </div>

      <div className="flex-1 glass border-white/5 rounded-[2.5rem] flex flex-col overflow-hidden relative shadow-2xl">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2" />
        
        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 relative z-10 custom-scrollbar"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
                  msg.role === 'buddy' 
                    ? 'bg-gradient-to-br from-primary to-secondary text-white' 
                    : 'bg-white/10 text-white'
                }`}>
                  {msg.role === 'buddy' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>
                
                <div className={`max-w-[80%] space-y-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'buddy' 
                      ? 'bg-white/5 border border-white/5 rounded-tl-none' 
                      : 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20'
                  }`}>
                    {msg.content}
                  </div>
                  <p className="text-[10px] text-muted-foreground px-2">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isTyping && (
            <motion.div 
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               className="flex gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none flex gap-1 items-center">
                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 md:p-10 bg-white/5 border-t border-white/5 mt-auto relative z-10">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary opacity-50" />
              <Input 
                placeholder="Ask Buddy anything..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="pl-12 py-7 rounded-2xl glass border-white/10 focus:ring-primary/50 text-base"
              />
            </div>
            <Button 
              onClick={handleSend}
              disabled={!input.trim()}
              className="h-[58px] w-[58px] rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all p-0 flex items-center justify-center"
            >
              <Send className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Suggestions */}
      <div className="flex flex-wrap gap-3">
        <SuggestionBtn label="Can you review my study plan?" />
        <SuggestionBtn label="What are the top 5 skills for AI Eng?" />
        <SuggestionBtn label="Feeling unmotivated today..." />
      </div>
    </div>
  );
}

function BadgeItem({ icon, label }: { icon: any, label: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-tight text-muted-foreground">
      {icon}
      {label}
    </div>
  );
}

function SuggestionBtn({ label }: { label: string }) {
  return (
    <button className="px-4 py-2 rounded-xl text-xs font-medium border border-white/5 bg-white/5 hover:bg-primary/10 hover:border-primary/50 transition-all text-muted-foreground hover:text-primary active:scale-95">
      {label} <ChevronRight className="w-3 h-3 inline ml-1 opacity-50" />
    </button>
  );
}
