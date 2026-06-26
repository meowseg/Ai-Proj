import { motion } from "framer-motion";
import { 
  Route, 
  Calendar, 
  MessageSquare, 
  Zap, 
  FileText, 
  Target,
  BrainCircuit,
  Speech
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    title: "AI Career Roadmaps",
    description: "Custom learning paths for Software Engineering, AI, Cybersecurity, and more.",
    icon: Route,
    color: "text-indigo-400"
  },
  {
    title: "Study Planner",
    description: "Optimized schedules based on your hours, goals, and upcoming deadlines.",
    icon: Calendar,
    color: "text-purple-400"
  },
  {
    title: "Mock Interview System",
    description: "AI-driven technical and HR interviews with instant feedback and scoring.",
    icon: Speech,
    color: "text-cyan-400"
  },
  {
    title: "Smart Notes Summarizer",
    description: "Upload PDFs or notes and get concise summaries and key concepts instantly.",
    icon: FileText,
    color: "text-emerald-400"
  },
  {
    title: "Flashcard Generator",
    description: "Turn your study materials into interactive flashcards in one click.",
    icon: Zap,
    color: "text-yellow-400"
  },
  {
    title: "Develop Skills Hub",
    description: "Master both technical and soft skills with curated resources and tracking.",
    icon: Target,
    color: "text-rose-400"
  },
  {
    title: "AI Mentor Chat",
    description: "24/7 access to an industry-ready mentor for any guidance you need.",
    icon: MessageSquare,
    color: "text-blue-400"
  },
  {
    title: "Progress Analytics",
    description: "Track your streaks, completion rates, and interview performance visually.",
    icon: BrainCircuit,
    color: "text-orange-400"
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-[#0B1222]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4">
            Everything you need to <span className="gradient-text">succeed</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive suite of tools designed to take you from a student to an industry professional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full glass border-white/5 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white/5 mb-4 group-hover:scale-110 transition-transform ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-outfit mb-2">{feature.title}</CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
