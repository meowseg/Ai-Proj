"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Rocket, GraduationCap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 blur-[100px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-secondary/20 blur-[100px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <motion.div 
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-sm font-medium text-accent mb-6"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Empowering the next generation of tech leaders</span>
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-outfit leading-tight mb-6">
            Meet <span className="gradient-text">Buddy</span>, Your AI Study Partner
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
            The personalized AI mentor, study coach, and career guide that helps you 
            build a roadmap, prep for interviews, and master any skill. 24/7.
          </p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <Button size="lg" className="rounded-full px-8 py-6 text-lg h-auto shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
              Get Started Free <Rocket className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg h-auto glass hover:bg-white/5 transition-colors">
              Explore Features
            </Button>
          </div>
        </motion.div>

        <motion.div 
          className="flex-1 relative w-full max-w-[500px]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, type: "spring", stiffness: 100 }}
        >
          {/* Decorative Ring */}
          <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-pulse scale-110" />
          
          <div className="relative z-10 drop-shadow-[0_0_50px_rgba(99,102,241,0.3)]">
            <Image 
              src="/buddy.png" 
              alt="Buddy the AI Mascot" 
              width={500} 
              height={500} 
              className="w-full h-auto animate-float"
              priority
            />
          </div>
          
          {/* Feature floating badges */}
          <motion.div 
            className="absolute -top-4 -right-4 glass p-4 rounded-2xl shadow-xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-sm font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              AI Roadmaps
            </p>
          </motion.div>
          
          <motion.div 
            className="absolute bottom-4 -left-8 glass p-4 rounded-2xl shadow-xl"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-sm font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse" />
              Mock Interviews
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
