import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "YOUR_KEY");

export class AIService {
  private static model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  static async generateRoadmap(goal: string) {
    // Fallback for demo if key is missing
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_gemini_api_key_here") {
      console.log("Using Mock Data: No Gemini API Key found.");
      return [
        {
          phase: 1,
          title: "Fundamentals (Demo Mode)",
          duration: "2 Weeks",
          topics: [
            { id: 1, name: "Introduction to " + goal, resource_link: "https://google.com" },
            { id: 2, name: "Core Concepts of " + goal, resource_link: "https://google.com" }
          ]
        }
      ];
    }

    const prompt = `You are an expert career mentor. Create a detailed career roadmap for a student who wants to become a ${goal}.
    Format the response as a valid JSON array of objects, where each object is a "Phase".
    Each phase should have:
    - phase (number)
    - title (string)
    - duration (string, e.g. "4 Weeks")
    - topics (array of objects with id, name, and resource_link)
    
    Ensure the roadmap covers Fundamentals, Core Skills, Projects, and Interview Prep.
    Return ONLY the JSON array.`;

    const result = await this.model.generateContent(prompt);
    const text = result.response.text();
    
    try {
      // Extract JSON if there's markdown formatting
      const jsonStr = text.match(/\[[\s\S]*\]/)?.[0] || text;
      return JSON.parse(jsonStr);
    } catch (error) {
      console.error("Failed to parse AI response:", text);
      throw new Error("Failed to generate roadmap structure.");
    }
  }

  static async mentorChat(message: string, history: { role: "user" | "model", parts: string }[]) {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_gemini_api_key_here") {
       return "I'm currently in Demo Mode because no API Key was found. Once you add your Gemini API Key to the .env file, I'll be able to give you full AI-powered mentorship!";
    }
    const chat = this.model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: "You are Buddy, a friendly, motivating, and intelligent personal AI mentor for college students. Your goal is to help them with career guidance, study tips, and motivation. Keep your tone encouraging and professional." }]
        },
        {
          role: "model",
          parts: [{ text: "Understood. I am Buddy, your personal AI mentor. I'm ready to help students succeed in their tech careers!" }]
        },
        ...history.map(h => ({ role: h.role, parts: [{ text: h.parts }] }))
      ]
    });

    const result = await chat.sendMessage(message);
    return result.response.text();
  }
}
