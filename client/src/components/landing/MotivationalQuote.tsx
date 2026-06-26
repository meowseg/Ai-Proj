"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

const quotes = [
  "Discipline beats motivation.",
  "Small progress is still progress.",
  "Consistency compounds.",
  "The future depends on what you do today.",
  "Don't stop until you're proud.",
  "Success is the sum of small efforts, repeated day in and day out.",
  "Your only limit is your mind.",
  "Focus on being productive instead of busy."
];

export default function MotivationalQuote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <section className="py-12 border-y border-white/5 bg-[#0F172A]">
      <div className="container mx-auto px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={quote}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center gap-4"
          >
            <Quote className="w-8 h-8 text-primary/40 animate-pulse" />
            <blockquote className="text-2xl md:text-3xl font-outfit font-medium text-slate-200 italic">
              "{quote}"
            </blockquote>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
