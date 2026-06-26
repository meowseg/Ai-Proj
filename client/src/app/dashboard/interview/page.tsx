"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, 
  Square, 
  Mic, 
  ShieldAlert, 
  CheckCircle2, 
  TrendingUp, 
  Award,
  ChevronRight,
  MessageCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const questions = [
  "Can you explain the difference between virtual DOM and real DOM in React?",
  "What is the use of the useEffect hook?",
  "How do you optimize performance in a large-scale React application?",
  "Explain the event loop in Node.js.",
  "What is the purpose of middleware in Express?"
];

export default function MockInterviewPage() {
  const [stage, setStage] = useState<"idle" | "interviewing" | "result">("idle");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);

  const startInterview = () => {
    setStage("interviewing");
    setCurrentQuestion(0);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setTranscript("");
    } else {
      setStage("result");
    }
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold font-outfit">Mock <span className="gradient-text">Interview</span></h1>
          <p className="text-muted-foreground text-lg">Sharpen your skills with AI-driven technical and HR simulations.</p>
        </div>
        <div className="flex gap-4">
          <Badge variant="outline" className="px-4 py-2 bg-emerald-500/5 text-emerald-500 border-emerald-500/20">SDE Ready</Badge>
          <Badge variant="outline" className="px-4 py-2 bg-primary/5 text-primary border-primary/20">5 High Scores</Badge>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {stage === "idle" && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <Card className="glass border-white/5 overflow-hidden">
              <CardContent className="p-12 text-center space-y-8">
                <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto text-primary animate-pulse">
                  <Play className="w-12 h-12 fill-current" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold font-outfit">Ready to ace that interview?</h2>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Buddy will ask you 5 technical questions based on your "Full Stack Developer" roadmap. 
                    Speak clearly or type your answers.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left max-w-2xl mx-auto">
                    <FeatureBox icon={<Mic className="w-4 h-4" />} title="Voice AI" desc="Speech-to-text enabled" />
                    <FeatureBox icon={<TrendingUp className="w-4 h-4" />} title="Instant Feedback" desc="Score after every answer" />
                    <FeatureBox icon={<ShieldAlert className="w-4 h-4" />} title="HR Logic" desc="Body language & confidence tips" />
                </div>
                <Button 
                  size="lg" 
                  onClick={startInterview}
                  className="rounded-full px-12 py-8 text-xl shadow-2xl shadow-primary/20 hover:scale-105 transition-all"
                >
                  Start Simulation
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {stage === "interviewing" && (
          <motion.div 
            key="interview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</span>
              <Progress value={((currentQuestion + 1) / questions.length) * 100} className="w-48 h-2" />
            </div>

            <Card className="glass border-primary/20 shadow-primary/10 shadow-2xl">
              <CardContent className="p-10 space-y-10">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary shrink-0 flex items-center justify-center text-white">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-medium leading-relaxed font-outfit italic">
                    "{questions[currentQuestion]}"
                  </h3>
                </div>

                <div className="border-t border-white/5 pt-10">
                  <textarea 
                    className="w-full bg-white/5 rounded-2xl p-6 border border-white/10 focus:border-primary/50 transition-all outline-none min-h-[150px] resize-none text-lg"
                    placeholder="Type your answer here or click the mic to speak..."
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                   <div className="flex gap-4">
                      <Button 
                        variant={isListening ? "destructive" : "outline"}
                        className="rounded-full w-14 h-14 p-0 shadow-lg"
                        onClick={() => setIsListening(!isListening)}
                      >
                         {isListening ? <Square className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
                      </Button>
                      <p className="text-sm text-muted-foreground flex items-center">
                        {isListening ? "Listening..." : "Click mic to speak"}
                      </p>
                   </div>
                   <Button 
                    onClick={nextQuestion}
                    disabled={!transcript.trim()}
                    className="rounded-full px-8 h-14 text-lg group"
                   >
                     Submit Answer <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                   </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {stage === "result" && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto text-emerald-500 mb-6">
                <Award className="w-10 h-10" />
              </div>
              <h2 className="text-4xl font-bold font-outfit">Interview Complete!</h2>
              <p className="text-muted-foreground">You did a great job. Here is your AI evaluation.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ResultCard label="Technical Score" value="85%" color="text-emerald-500" />
              <ResultCard label="Communication" value="92%" color="text-primary" />
              <ResultCard label="Confidence" value="78%" color="text-cyan-500" />
            </div>

            <Card className="glass border-white/5">
              <CardHeader>
                <CardTitle className="font-outfit">Strengths & Improvements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h4 className="text-sm font-bold flex items-center gap-2 text-emerald-500">
                    <CheckCircle2 className="w-4 h-4" /> Strong Concepts
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-2 pl-6 list-disc">
                    <li>Clear understanding of React Virtual DOM.</li>
                    <li>Accurate explanation of the Node.js Event Loop.</li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-sm font-bold flex items-center gap-2 text-primary">
                    <TrendingUp className="w-4 h-4" /> Recommended Practice
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-2 pl-6 list-disc">
                    <li>Try to give more real-world examples for System Design.</li>
                    <li>Decrease "uhm" and fillers in your verbal answers.</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center gap-4">
               <Button onClick={() => setStage("idle")} variant="outline" className="rounded-full px-8 py-6 h-auto">Retake Interview</Button>
               <Button className="rounded-full px-8 py-6 h-auto">View Detailed Analytics</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FeatureBox({ icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex gap-3 items-start">
      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold">{title}</p>
        <p className="text-[10px] text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

function ResultCard({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <Card className="glass border-white/5 text-center p-6">
      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-2">{label}</p>
      <p className={`text-4xl font-black ${color}`}>{value}</p>
    </Card>
  );
}
