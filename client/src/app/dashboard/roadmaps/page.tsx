"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Rocket, 
  Search, 
  ChevronRight, 
  CheckCircle2, 
  Lock, 
  MapPin,
  Clock,
  ExternalLink,
  Sparkles
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const mockRoadmap = [
  {
    phase: 1,
    title: "Fundamentals & Logic",
    duration: "4 Weeks",
    status: "completed",
    topics: [
      { id: 1, name: "Programming Basics (Python/JS)", completed: true, resource: "https://www.freecodecamp.org/" },
      { id: 2, name: "Data Structures - Part 1", completed: true, resource: "https://visualgo.net/" },
      { id: 3, name: "Algorithms Analysis", completed: true, resource: "https://leetcode.com/" }
    ]
  },
  {
    phase: 2,
    title: "Core Development Skills",
    duration: "6 Weeks",
    status: "in-progress",
    topics: [
      { id: 4, name: "Advanced React & Next.js", completed: true, resource: "https://nextjs.org/docs" },
      { id: 5, name: "Tailwind CSS & Animations", completed: false, resource: "https://tailwindcss.com/" },
      { id: 6, name: "Backend with Node/Express", completed: false, resource: "https://expressjs.com/" }
    ]
  },
  {
    phase: 3,
    title: "Advanced Systems & Projects",
    duration: "8 Weeks",
    status: "locked",
    topics: [
      { id: 7, name: "System Design Patterns", completed: false, resource: "https://github.com/donnemartin/system-design-primer" },
      { id: 8, name: "Database Optimization", completed: false, resource: "https://www.prisma.io/docs" },
      { id: 9, name: "CI/CD & DevOps Basics", completed: false, resource: "https://docs.github.com/en/actions" }
    ]
  }
];

export default function RoadmapPage() {
  const [loading, setLoading] = useState(false);
  const [goal, setGoal] = useState("");
  const [roadmap, setRoadmap] = useState<any[] | null>(null);

  const generateRoadmap = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setRoadmap(mockRoadmap);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center gap-8 justify-between">
        <div className="space-y-4 text-center md:text-left">
          <Badge className="bg-primary/20 text-primary border-primary/20 px-4 py-1">AI-Powered Roadmap</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-outfit">Your Career <span className="gradient-text">Trajectory</span></h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Input your dream role and our AI will architect a step-by-step learning path specifically for you.
          </p>
        </div>
        
        <div className="relative group">
           <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-75 group-hover:scale-100 transition-transform duration-500" />
           <div className="relative glass p-6 rounded-[2.5rem] border-white/10 shadow-2xl">
              <Rocket className="w-20 h-20 text-primary animate-float" />
           </div>
        </div>
      </div>

      {/* Search/Input */}
      <div className="max-w-3xl mx-auto glass p-8 rounded-3xl border-white/5 shadow-2xl">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="e.g. Full Stack Developer, AI Engineer, Cybersecurity Expert..." 
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="pl-12 py-7 rounded-2xl glass border-white/10 text-lg focus:ring-primary/50"
            />
          </div>
          <Button 
            onClick={generateRoadmap}
            disabled={loading || !goal}
            className="py-7 px-8 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform shrink-0"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Generating...</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span>Plan My Future</span>
              </div>
            )}
          </Button>
        </div>
      </div>

      {/* Roadmap Visualization */}
      <AnimatePresence>
        {roadmap && (
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10 relative"
          >
            {/* Legend line */}
            <div className="absolute left-[39px] top-10 bottom-10 w-px bg-gradient-to-b from-primary via-secondary to-muted hidden md:block" />

            {roadmap.map((phase, phaseIndex) => (
              <div key={phaseIndex} className="relative pl-0 md:pl-20">
                {/* Node */}
                <div className={cn(
                  "absolute left-6 top-6 w-8 h-8 rounded-full z-10 hidden md:flex items-center justify-center border-4 border-[#020617]",
                  phase.status === 'completed' ? 'bg-emerald-500' : phase.status === 'in-progress' ? 'bg-primary' : 'bg-muted'
                )}>
                  {phase.status === 'completed' ? <CheckCircle2 className="w-4 h-4 text-white" /> : phase.phase}
                </div>

                <Card className="glass border-white/5 hover:border-white/10 transition-all overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <Badge variant="outline" className={cn(
                      "capitalize",
                      phase.status === 'completed' ? 'text-emerald-500 border-emerald-500/20 bg-emerald-500/5' : 
                      phase.status === 'in-progress' ? 'text-primary border-primary/20 bg-primary/5' : 
                      'text-muted-foreground'
                    )}>
                      {phase.status.replace('-', ' ')}
                    </Badge>
                  </div>

                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-1">
                      <Clock className="w-4 h-4" /> <span>{phase.duration}</span>
                      <MapPin className="w-4 h-4" /> <span>Phase {phase.phase}</span>
                    </div>
                    <CardTitle className="text-2xl font-outfit">{phase.title}</CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                      {phase.topics.map((topic: any) => (
                        <div 
                          key={topic.id}
                          className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all group flex flex-col justify-between gap-4"
                        >
                          <div className="flex items-start justify-between">
                            <h4 className={cn("text-sm font-bold leading-tight", topic.completed ? "text-muted-foreground" : "text-white")}>
                              {topic.name}
                            </h4>
                            {topic.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            ) : (
                              <Lock className="w-4 h-4 text-muted-foreground/30 shrink-0" />
                            )}
                          </div>
                          
                          <a 
                            href={topic.resource} 
                            target="_blank" 
                            className="text-[10px] uppercase font-black tracking-widest text-primary flex items-center gap-1 hover:gap-2 transition-all opacity-0 group-hover:opacity-100"
                          >
                            Explore Resource <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function cn(...inputs: any[]) { return inputs.filter(Boolean).join(" "); }
