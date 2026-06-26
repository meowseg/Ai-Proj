"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Target, 
  BookOpen, 
  CalendarCheck,
  ChevronRight,
  Plus
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function StudyPlannerPage() {
  const [loading, setLoading] = useState(false);
  const [showPlan, setShowPlan] = useState(false);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setShowPlan(true);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="space-y-2">
        <h1 className="text-4xl md:text-5xl font-bold font-outfit">AI Study <span className="gradient-text">Planner</span></h1>
        <p className="text-muted-foreground text-lg">Tell Buddy your schedule, and get a personalized, high-retention study plan.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings Side */}
        <div className="space-y-6">
          <Card className="glass border-white/5">
            <CardHeader>
              <CardTitle className="font-outfit text-xl">Planner Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Available Hours/Day</label>
                <div className="relative">
                   <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                   <Input placeholder="e.g. 4" type="number" className="pl-10 glass border-white/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Main Goal</label>
                <div className="relative">
                   <Target className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                   <Input placeholder="e.g. Placement Prep" className="pl-10 glass border-white/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Semester/Year</label>
                <div className="relative">
                   <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                   <Input placeholder="e.g. 3rd Year" className="pl-10 glass border-white/10" />
                </div>
              </div>
              <Button 
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-6 rounded-xl font-bold text-lg shadow-lg shadow-primary/20"
              >
                {loading ? "Calculating..." : "Generate My Plan"}
              </Button>
            </CardContent>
          </Card>

          <div className="p-6 rounded-[2rem] bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10">
             <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-primary">
                  🤖
                </div>
                <div>
                   <p className="text-xs font-bold text-primary uppercase tracking-widest">Buddy's Tip</p>
                   <p className="text-xs text-muted-foreground mt-1 italic">
                     "Break your sessions into 50-minute blocks with 10-minute breaks for maximum focus."
                   </p>
                </div>
             </div>
          </div>
        </div>

        {/* Plan Side */}
        <div className="lg:col-span-2">
           {!showPlan ? (
             <div className="h-full flex flex-col items-center justify-center text-center p-12 glass border-white/5 rounded-[2.5rem] border-dashed border-2 opacity-50">
               <CalendarIcon className="w-16 h-16 text-muted-foreground/20 mb-6" />
               <p className="text-muted-foreground">Your dynamic plan will appear here.</p>
             </div>
           ) : (
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="space-y-6"
             >
                <div className="flex items-center justify-between">
                   <h2 className="text-2xl font-bold font-outfit">Your Personalized Plan</h2>
                   <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="rounded-full glass border-white/10">Weekly</Button>
                      <Button variant="secondary" size="sm" className="rounded-full">Daily</Button>
                   </div>
                </div>

                <div className="space-y-4">
                   <PlanItem 
                      time="09:00 AM - 11:00 AM" 
                      title="Deep Work: Data Structures" 
                      category="Core Skill" 
                      color="border-primary"
                   />
                   <PlanItem 
                      time="11:15 AM - 12:15 PM" 
                      title="Revision: React Hooks" 
                      category="Review" 
                      color="border-emerald-500"
                   />
                   <PlanItem 
                      time="02:00 PM - 03:30 PM" 
                      title="Project: Study Buddy UI" 
                      category="Application" 
                      color="border-cyan-500"
                   />
                   <PlanItem 
                      time="04:00 PM - 05:00 PM" 
                      title="Mock Interview: Logic Basics" 
                      category="Confidence" 
                      color="border-rose-500"
                   />
                </div>

                <Button className="w-full glass border-white/10 hover:bg-white/10 text-muted-foreground py-8 rounded-2xl border-dashed">
                   <Plus className="w-4 h-4 mr-2" /> Add Custom Slot
                </Button>
             </motion.div>
           )}
        </div>
      </div>
    </div>
  );
}

function PlanItem({ time, title, category, color }: { time: string, title: string, category: string, color: string }) {
  return (
    <div className={`p-6 rounded-2xl glass border-l-4 ${color} flex items-center justify-between group hover:bg-white/5 transition-all cursor-pointer`}>
       <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary">
            <CalendarCheck className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">{time}</span>
          </div>
          <h3 className="font-bold text-lg font-outfit">{title}</h3>
          <p className="text-xs text-muted-foreground">{category}</p>
       </div>
       <ChevronRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
