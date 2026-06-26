import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import MotivationalQuote from "@/components/landing/MotivationalQuote";
import { Button } from "@/components/ui/button";
import { Github, Twitter, Linkedin } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="fixed top-0 w-full z-50 glass border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-xl">
              B
            </div>
            <span className="text-xl font-bold font-outfit tracking-tight">AI Study Buddy</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Features</a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Success Stories</a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">Resources</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-sm">Log in</Button>
            <Button className="rounded-full px-6">Sign up</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Hero />
        <MotivationalQuote />
        <div id="features">
          <Features />
        </div>
        
        {/* Call to Action Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10 blur-[120px] rounded-full translate-y-1/2" />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-bold font-outfit mb-8 max-w-3xl mx-auto">
              Ready to meet your new <span className="gradient-text">Personal Mentor?</span>
            </h2>
            <Button size="lg" className="rounded-full px-12 py-8 text-xl h-auto shadow-2xl shadow-primary/40 hover:scale-105 transition-transform">
              Join AI Study Buddy Today
            </Button>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 bg-[#080E1C]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-lg">
                  B
                </div>
                <span className="text-lg font-bold font-outfit">AI Study Buddy</span>
              </div>
              <p className="text-muted-foreground max-w-sm">
                The ultimate AI companion for students and tech professionals. 
                Bridging the gap between learning and career success.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Roadmaps</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Mock Interviews</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2024 AI Study Buddy. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
