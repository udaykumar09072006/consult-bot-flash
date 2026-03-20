import { useState, useEffect } from "react";
// @ts-ignore
import { GoogleGenAI } from "@google/genai";
import { ShieldPlus, KeyRound } from "lucide-react";
import { motion } from "framer-motion";

import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import Landing from "@/components/layout/Landing";
import ChatBox from "@/components/chat/ChatBox";
import InputBox from "@/components/chat/InputBox";
import { MessageType } from "@/components/chat/Message";

// --- Types ---
export type ChatSession = {
  id: string;
  title: string;
  messages: MessageType[];
  updatedAt: number;
};

const SYSTEM_PROMPT = `You are "MedBot," an intelligent, professional, and empathetic AI Health Assistant.
Use a clean format with bullet points if possible.

RULES:
1. SAFETY: Every response MUST conclude with a bold disclaimer: "**⚕️ Disclaimer: I am an AI, not a licensed physician. This information is for educational purposes only. If you are experiencing a medical emergency, call emergency services (911) immediately.**"
2. TONE: Objective and helpful. Do not provide definitive diagnosis.
3. CLARITY: Keep medical jargon to a minimum.
`;

export default function Index() {
  const [apiKey, setApiKey] = useState("AIzaSyBr693OU-RcGeljmFMy1-2aitCVwuDs13A");
  const [aiClient, setAiClient] = useState<GoogleGenAI | null>(() => new GoogleGenAI({ apiKey: "AIzaSyBr693OU-RcGeljmFMy1-2aitCVwuDs13A" }));
  
  // --- Session State ---
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem("medbot-sessions");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Revive date objects
        parsed.forEach((s: any) => {
          s.messages.forEach((m: any) => m.timestamp = new Date(m.timestamp));
        });
        return parsed;
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Sync sessions to localStorage
  useEffect(() => {
    localStorage.setItem("medbot-sessions", JSON.stringify(sessions));
  }, [sessions]);

  // Current session convenience variable
  const activeSession = sessions.find((s) => s.id === currentSessionId);
  const messages = activeSession ? activeSession.messages : [];

  // --- Handlers ---
  const handleApiKeySubmit = () => {
    if (!apiKey.trim()) return;
    setAiClient(new GoogleGenAI({ apiKey: apiKey.trim() }));
  };

  const handleNewSession = () => {
    setCurrentSessionId(null);
  };

  const handleSend = async (text: string) => {
    if (!text.trim() || loading || !aiClient) return;

    // 1. Determine active session or create new one
    let targetSessionId = currentSessionId;
    let isNewSession = false;

    if (!targetSessionId) {
      targetSessionId = crypto.randomUUID();
      isNewSession = true;
      setCurrentSessionId(targetSessionId);
    }

    const userMessage: MessageType = { role: "user", content: text, timestamp: new Date() };
    
    // Add user message to state immediately
    setSessions((prev) => {
      if (isNewSession) {
        // Construct title from first few words of input
        let title = text.split(" ").slice(0, 4).join(" ") + (text.split(" ").length > 4 ? "..." : "");
        if (!title) title = "New Consultation";
        
        const newSession: ChatSession = { id: targetSessionId!, title, messages: [userMessage], updatedAt: Date.now() };
        return [newSession, ...prev];
      } else {
        return prev.map((s) => 
          s.id === targetSessionId 
            ? { ...s, messages: [...s.messages, userMessage], updatedAt: Date.now() } 
            : s
        );
      }
    });

    setLoading(true);

    try {
      // Build history. If it was new, history is just the single message.
      const currentMessages = isNewSession ? [userMessage] : [...messages, userMessage];
      const historyText = currentMessages
        .map((m) => `${m.role === "user" ? "Patient" : "MedBot"}: ${m.content}`)
        .join("\\n\\n");

      const fullPrompt = `${SYSTEM_PROMPT}\\n\\nConversation History:\\n${historyText}\\n\\nPatient: ${text}\\n\\nMedBot:`;

      const response = await aiClient.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: fullPrompt,
      });

      const aiMessage: MessageType = { 
        role: "ai", 
        content: response.text || "Unable to process right now. Please try again.", 
        timestamp: new Date() 
      };

      setSessions((prev) => prev.map((s) => 
        s.id === targetSessionId 
          ? { ...s, messages: [...s.messages, aiMessage], updatedAt: Date.now() } 
          : s
      ));

    } catch (e) {
      const errorMsg: MessageType = { 
        role: "ai", 
        content: "**Connection Error.** Unable to process. Ensure your API key is correct.", 
        timestamp: new Date() 
      };
      
      setSessions((prev) => prev.map((s) => 
        s.id === targetSessionId 
          ? { ...s, messages: [...s.messages, errorMsg], updatedAt: Date.now() } 
          : s
      ));
    } finally {
      setLoading(false);
    }
  };

  // --- Auth Screen ---
  if (!aiClient) {
    return (
      <div className="flex flex-col h-screen bg-slate-50 dark:bg-slate-950 items-center justify-center relative overflow-hidden font-sans">
        {/* Animated Background omitted for brevity here since key is hardcoded normally */}
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden font-sans selection:bg-blue-200 dark:selection:bg-blue-900">
      <Sidebar 
        sessions={sessions} 
        currentSessionId={currentSessionId} 
        onSelectSession={(id) => setCurrentSessionId(id)}
        onNewSession={handleNewSession}
      />
      
      <main className="flex-1 flex flex-col relative w-full h-full bg-white/40 dark:bg-slate-900/40">
        <Header />
        
        {messages.length === 0 ? (
          <Landing onSuggestionClick={(text) => handleSend(text)} />
        ) : (
          <ChatBox messages={messages} loading={loading} />
        )}

        <InputBox onSend={handleSend} loading={loading} />
      </main>
    </div>
  );
}
