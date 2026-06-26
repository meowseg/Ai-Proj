"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Map, 
  Calendar, 
  BookOpen, 
  Zap, 
  Speech, 
  Target, 
  BarChart3, 
  MessageSquare, 
  Settings,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Roadmaps", icon: Map, href: "/dashboard/roadmaps" },
  { name: "Study Planner", icon: Calendar, href: "/dashboard/planner" },
  { name: "Resources", icon: BookOpen, href: "/dashboard/resources" },
  { name: "Flashcards", icon: Zap, href: "/dashboard/flashcards" },
  { name: "Mock Interview", icon: Speech, href: "/dashboard/interview" },
  { name: "Develop Skills", icon: Target, href: "/dashboard/skills" },
  { name: "Progress", icon: BarChart3, href: "/dashboard/progress" },
  { name: "AI Mentor", icon: MessageSquare, href: "/dashboard/mentor" },
  { name: "Settings", icon: Settings, href: "/dashboard/settings" },
];

export default function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside className={cn(
        "fixed top-0 left-0 h-full w-64 bg-[#0F172A] border-r border-white/5 z-50 transition-transform duration-300 md:translate-x-0 flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold">
              B
            </div>
            <span className="font-bold font-outfit text-lg">AI Study Buddy</span>
          </div>
          <button onClick={onClose} className="md:hidden">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                pathname === item.href 
                  ? "bg-primary/20 text-primary border border-primary/20" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Mascot Tip Box */}
        <div className="m-4 p-4 rounded-2xl glass border-primary/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-12 h-12 bg-primary/10 blur-xl rounded-full" />
          <p className="text-xs text-muted-foreground mb-2">Mentor Tip:</p>
          <p className="text-xs font-medium leading-relaxed italic">
            "Focus on high-impact tasks first today. Consistency is key!"
          </p>
          <div className="mt-3 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px]">🤖</div>
            <span className="text-[10px] font-bold text-primary">Buddy</span>
          </div>
        </div>

        {/* Floating Buddy Support */}
        <div className="px-4 pb-6 mt-auto">
           <button className="w-full flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
             <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-lg animate-float">🤖</div>
             <div className="text-left">
                <p className="text-[10px] font-bold uppercase opacity-80">Need help?</p>
                <p className="text-xs font-bold">Ask AI Buddy</p>
             </div>
           </button>
        </div>
      </aside>
    </>
  );
}
