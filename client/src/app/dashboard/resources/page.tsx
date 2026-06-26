"use client";

import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { 
  FileText, 
  Upload, 
  X, 
  CheckCircle2, 
  Copy, 
  Download, 
  Sparkles,
  Loader2,
  FileBox,
  FileJson
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SummarizerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFile(acceptedFiles[0]);
    setSummary(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    multiple: false
  });

  const handleSummarize = () => {
    setLoading(true);
    // Simulate AI processing
    setTimeout(() => {
      setSummary(`## Key Concepts Summary
      
1. **The Core Problem:** The student struggle to keep up with the vast amount of documentation in modern tech.
2. **AI Solution:** Using LLMs to condense thousands of lines of text into 10% of its original size while preserving critical logic.
3. **Implementation:** Integration of Gemini API via a Node.js middleware.

## Critical Takeaways
- Speed is key in learning.
- Focus on concepts, not just syntax.
- Use Buddy for 24/7 clarification on complex points.`);
      setLoading(false);
    }, 2500);
  };

  return (
    <div className="space-y-12 pb-20">
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold font-outfit">Smart Notes <span className="gradient-text">Summarizer</span></h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Upload your PDFs, class notes, or documentation and let Buddy extract the gold for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Upload Side */}
        <div className="space-y-6">
          <div 
            {...getRootProps()} 
            className={`cursor-pointer transition-all duration-300 relative group
              ${isDragActive ? 'scale-[1.02]' : ''}
            `}
          >
            <div className={`
              border-2 border-dashed rounded-[2.5rem] p-12 text-center flex flex-col items-center justify-center gap-6 glass
              transition-colors duration-300
              ${isDragActive ? 'border-primary bg-primary/5' : 'border-white/10 hover:border-primary/50 hover:bg-white/5'}
            `}>
              <input {...getInputProps()} />
              
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2 group-hover:scale-110 transition-transform">
                <Upload className="w-10 h-10" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-xl font-bold font-outfit">
                  {file ? file.name : "Drop your files here"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Support PDF, DOCX, and TXT files (Max 10MB)
                </p>
              </div>

              {file && (
                <Badge className="bg-emerald-500/20 text-emerald-500 border-emerald-500/20">
                  Ready to process
                </Badge>
              )}
            </div>
            
            {/* Background blur */}
            <div className="absolute inset-0 bg-primary/5 blur-3xl -z-10 rounded-full scale-75" />
          </div>

          <div className="flex gap-4">
            <Button 
              disabled={!file || loading} 
              onClick={handleSummarize}
              className="flex-1 rounded-2xl py-8 text-lg font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Buddy is reading...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Summary
                </>
              )}
            </Button>
            {file && !loading && (
              <Button 
                variant="outline" 
                onClick={() => {setFile(null); setSummary(null);}} 
                className="h-auto rounded-2xl p-4 aspect-square border-white/10"
              >
                <X className="w-6 h-6" />
              </Button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
             <InfoCard icon={<FileText className="w-4 h-4" />} title="PDF / DOCX" label="Supported" />
             <InfoCard icon={<FileJson className="w-4 h-4" />} title="Key Points" label="Extraction" />
          </div>
        </div>

        {/* Result Side */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {!summary && !loading && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 glass border-white/5 rounded-[2.5rem] border-dashed border-2"
              >
                <FileBox className="w-16 h-16 text-muted-foreground/20 mb-6" />
                <p className="text-muted-foreground">Upload a document to see the AI magic.</p>
              </motion.div>
            )}
            
            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center glass rounded-[2.5rem] border-white/5"
              >
                <div className="relative">
                  <div className="w-24 h-24 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    🤖
                  </div>
                </div>
                <p className="mt-6 font-medium animate-pulse">Extracting important concepts...</p>
              </motion.div>
            )}

            {summary && !loading && (
              <motion.div 
                key="summary"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="h-full"
              >
                <Card className="h-full glass border-white/10 shadow-2xl overflow-hidden flex flex-col">
                  <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 glass sticky top-0 z-10">
                    <CardTitle className="font-outfit text-xl flex items-center gap-2">
                       <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                       Summary Generated
                    </CardTitle>
                    <div className="flex gap-2">
                       <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full"><Copy className="w-4 h-4" /></Button>
                       <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full"><Download className="w-4 h-4" /></Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8 overflow-y-auto text-slate-300 space-y-4 prose prose-invert max-w-none">
                    <div className="whitespace-pre-line leading-relaxed">
                      {summary}
                    </div>
                    <div className="mt-10 p-6 rounded-2xl bg-primary/5 border border-primary/20">
                       <h4 className="flex items-center gap-2 text-primary font-bold mb-2">
                          <Sparkles className="w-4 h-4" /> Buddy's Suggestion
                       </h4>
                       <p className="text-sm text-slate-400">
                          "I've identified 3 key concepts that often appear in interviews. Would you like me to generate flashcards for them?"
                       </p>
                       <Button size="sm" className="mt-4 rounded-xl">Generate Flashcards</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, label }: { icon: any, title: string, label: string }) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex gap-3 items-center">
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-muted-foreground">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold">{title}</p>
        <p className="text-[10px] text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
