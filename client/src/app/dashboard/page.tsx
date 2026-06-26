"use client";

import { motion } from "framer-motion";
import { 
  Flame, 
  CheckCircle2, 
  BookOpen, 
  Mic, 
  ArrowUpRight,
  Plus,
  Play
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Image from "next/image";

export default function Dashboard() {
  return (
    <div className="space-y-10">
      {/* Welcome Banner */}
      <section className="flex flex-col lg:flex-row gap-8 items-center justify-between">
        <div className="flex-1 space-y-2">
          <motion.h1 
            className="text-4xl font-bold font-outfit"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Hello, Aryan! 👋
          </motion.h1>
          <p className="text-muted-foreground text-lg">Let's learn, grow and achieve your dreams.</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <StatCard icon={<Flame className="text-orange-500" />} label="Current Streak" value="12 days" />
          <StatCard icon={<CheckCircle2 className="text-emerald-500" />} label="Topics Completed" value="37" />
          <StatCard icon={<BookOpen className="text-indigo-500" />} label="Quizzes Taken" value="18" />
          <StatCard icon={<Mic className="text-cyan-500" />} label="Interviews Done" value="5" />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Progress Tracker */}
          <Card className="glass border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-outfit text-xl">Your Roadmap Progress</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">Full Stack Developer Roadmap</p>
              </div>
              <span className="text-2xl font-bold text-primary">48%</span>
            </CardHeader>
            <CardContent className="space-y-6">
              <Progress value={48} className="h-3 bg-white/5" />
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Phase 1</p>
                  <p className="text-sm font-bold text-emerald-500">Completed</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Phase 2</p>
                  <p className="text-sm font-bold text-primary italic">In Progress</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Phase 3</p>
                  <p className="text-sm font-bold text-muted-foreground">Locked</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Today's Tasks */}
            <Card className="glass border-white/5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-outfit text-lg">Today's Plan</CardTitle>
                <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0">
                  <Plus className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <TaskItem label="Arrays & Strings" time="2h" completed={true} />
                <TaskItem label="React Basics" time="1.5h" completed={false} />
                <TaskItem label="Solve 3 LeetCode Problems" time="1h" completed={false} />
                <TaskItem label="System Design Basics" time="1h" completed={false} />
                <Button variant="link" className="p-0 text-xs text-primary h-auto">View Full Plan →</Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="glass border-white/5 bg-gradient-to-br from-white/[0.02] to-transparent">
              <CardHeader>
                <CardTitle className="font-outfit text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-3">
                <ActionButton label="Ask AI Buddy" icon={<MessageSquare className="w-4 h-4" />} color="bg-indigo-500" />
                <ActionButton label="Summarize Notes" icon={<ArrowUpRight className="w-4 h-4" />} color="bg-purple-500" />
                <ActionButton label="Generate Flashcards" icon={<Zap className="w-4 h-4" />} color="bg-rose-500" />
                <ActionButton label="Start Mock Interview" icon={<Play className="w-4 h-4" />} color="bg-emerald-500" />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sidebar Areas */}
        <div className="space-y-8">
          {/* AI Mascot Greeting */}
          <Card className="glass border-white/5 overflow-hidden relative group pt-8">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
             <div className="flex flex-col items-center text-center p-6 space-y-4">
               <Image 
                src="/buddy.png" 
                alt="Buddy" 
                width={120} 
                height={120} 
                className="animate-float"
               />
               <div className="glass p-4 rounded-2xl relative">
                 <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#1E293B] rotate-45 border-t border-l border-white/5" />
                 <p className="text-sm font-medium leading-relaxed italic">
                   "Discipline beats motivation. You're Doing great, Aryan! 🚀 Only 3 more topics to finish Phase 2!"
                 </p>
               </div>
             </div>
          </Card>

          {/* Recommended For You */}
          <Card className="glass border-white/5">
            <CardHeader>
              <CardTitle className="font-outfit text-lg font-bold">Recommended For You</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <RecommendationItem title="System Design Roadmap" type="YouTube" />
               <RecommendationItem title="Clean Code Book" type="Book" />
               <RecommendationItem title="JavaScript Mastery" type="Course" />
               <RecommendationItem title="LeetCode 150" type="Practice" />
               <Button variant="outline" className="w-full rounded-xl glass border-white/10 hover:bg-white/5">Explore More</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <Card className="glass border-white/5 min-w-[140px] hover:border-white/20 transition-colors">
      <CardContent className="p-4 flex flex-col items-center gap-2">
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
          {icon}
        </div>
        <div className="text-center">
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{label}</p>
          <p className="text-lg font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function TaskItem({ label, time, completed }: { label: string, time: string, completed: boolean }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-transparent hover:border-white/10 transition-all cursor-pointer group">
      <div className="flex items-center gap-3">
        <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${completed ? "bg-emerald-500 border-emerald-500" : "border-white/20 group-hover:border-primary"}`}>
          {completed && <CheckCircle2 className="w-3 h-3 text-white" />}
        </div>
        <span className={cn("text-sm font-medium", completed ? "text-muted-foreground line-through" : "")}>{label}</span>
      </div>
      <span className="text-[10px] font-bold text-muted-foreground">{time}</span>
    </div>
  );
}

function ActionButton({ label, icon, color }: { label: string, icon: any, color: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl glass border-white/5 hover:bg-white/10 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]">
      <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center text-white p-2`}>
        {icon}
      </div>
      <span className="text-sm font-bold">{label}</span>
    </div>
  );
}

function RecommendationItem({ title, type }: { title: string, type: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-all border border-transparent hover:border-white/10">
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-primary">
        <BookOpen className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold truncate">{title}</p>
        <p className="text-[10px] text-muted-foreground">{type}</p>
      </div>
      <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
    </div>
  );
}

function MessageSquare({ className }: { className?: string }) { return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>; }
function cn(...inputs: any[]) { return inputs.filter(Boolean).join(" "); }
