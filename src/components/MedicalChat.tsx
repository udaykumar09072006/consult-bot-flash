import React, { useState, useRef, useEffect } from 'react';
// @ts-ignore
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Send, KeyRound } from "lucide-react";


const SYSTEM_PROMPT = `You are "MedGPT," a highly specialized clinical AI assistant.
Your tone is professional, objective, and empathetic.

RULES:
1. STRUCTURE: Use Markdown. Start with a "## Clinical Summary," followed by "## Potential Considerations," and end with "## Recommended Next Steps."
2. DATA: If the user mentions symptoms, categorize them by severity (Mild, Moderate, Severe).
3. SAFETY: Every response MUST conclude with a bold disclaimer: "**⚕️ Disclaimer: I am an AI, not a licensed physician. This information is for educational purposes only. If you are experiencing a medical emergency, call emergency services (911) immediately.**"
4. LIMIT: Do not give definitive diagnoses. Use phrases like "Your symptoms are consistent with..." or "This may indicate..."
5. ASK: If the user's description is vague, ask clarifying questions about duration, intensity, location, and any other relevant factors.
6. EMPATHY: Acknowledge the user's concern before providing information.`;

type Message = { role: 'user' | 'ai'; content: string; timestamp: Date };

export default function MedicalChat() {
  const [apiKey, setApiKey] = useState('');
  const [aiClient, setAiClient] = useState<GoogleGenAI | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      content: '**Clinical Assistant Online.** \n\nPlease describe your symptoms or medical inquiry. Include details such as:\n- **Duration** — How long have you experienced this?\n- **Severity** — Rate from 1-10\n- **Location** — Where is the discomfort?\n\nI will provide structured clinical information to guide your next steps.',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleApiKeySubmit = () => {
    if (!apiKey.trim()) return;
    setAiClient(new GoogleGenAI({ apiKey: apiKey.trim() }));
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const historyText = messages
        .map((m) => `${m.role === 'user' ? 'Patient' : 'MedGPT'}: ${m.content}`)
        .join('\n\n');

      const fullPrompt = `${SYSTEM_PROMPT}\n\nConversation History:\n${historyText}\n\nPatient: ${input}\n\nMedGPT:`;

      const response = await aiClient!.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: fullPrompt,
      });

      setMessages((prev) => [
        ...prev,
        { role: 'ai', content: response.text || "Unable to process. Please try again.", timestamp: new Date() },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', content: "**Connection Error.** Unable to reach clinical server. Please retry.", timestamp: new Date() },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (!aiClient) {
    return (
      <div className="flex flex-col h-screen bg-background text-foreground items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md px-6"
        >
          <div className="bg-card border border-border rounded-lg p-8" style={{ boxShadow: 'var(--shadow-surface)' }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <h1 className="text-sm font-semibold tracking-tight uppercase text-foreground">
                MedGPT <span className="text-muted-foreground font-normal">// Clinical v2.0</span>
              </h1>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <KeyRound size={16} className="text-muted-foreground" />
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Authentication Required</span>
            </div>
            <p className="text-sm text-muted-foreground mb-5">
              Enter your Google Gemini API key to initialize the clinical assistant.
            </p>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApiKeySubmit()}
              placeholder="AIza..."
              className="w-full h-12 px-4 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-shadow mb-4 font-mono"
              style={{ boxShadow: 'var(--shadow-surface)' }}
              onFocus={(e) => (e.target.style.boxShadow = 'var(--shadow-active)')}
              onBlur={(e) => (e.target.style.boxShadow = 'var(--shadow-surface)')}
            />
            <button
              onClick={handleApiKeySubmit}
              disabled={!apiKey.trim()}
              className="w-full h-10 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider rounded-md hover:opacity-90 transition-opacity disabled:opacity-30"
            >
              Initialize Session
            </button>
            <p className="text-[10px] text-center mt-4 text-muted-foreground font-mono uppercase tracking-[0.15em]">
              Your key is stored locally and never transmitted to our servers
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      {/* Header */}
      <header className="h-14 border-b border-border bg-card flex items-center px-6 justify-between shrink-0" style={{ boxShadow: 'var(--shadow-surface)' }}>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <h1 className="text-sm font-semibold tracking-tight uppercase text-foreground">
            MedGPT <span className="text-muted-foreground font-normal">// Clinical v2.0</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[10px] text-muted-foreground font-mono tracking-wider">SECURE_SESSION</span>
          <div className="h-5 w-px bg-border" />
          <span className="text-[10px] text-muted-foreground font-mono">{new Date().toLocaleDateString()}</span>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto w-full py-6 px-4 sm:px-6">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                className={`mb-6 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground p-4'
                      : 'bg-card border border-border p-5'
                  }`}
                  style={msg.role === 'ai' ? { boxShadow: 'var(--shadow-surface)' } : undefined}
                >
                  {msg.role === 'ai' ? (
                    <div className="prose prose-sm prose-slate max-w-none [&>h2]:text-xs [&>h2]:uppercase [&>h2]:tracking-wider [&>h2]:font-semibold [&>h2]:text-muted-foreground [&>h2]:mt-4 [&>h2]:mb-2 [&>h2:first-child]:mt-0 [&>ul]:text-foreground [&>p]:text-foreground [&>ol]:text-foreground [&_strong]:text-foreground [&_li]:text-foreground">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  ) : (
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  )}
                  <div className={`mt-3 pt-2 border-t flex items-center gap-2 text-[10px] font-mono tracking-wider ${
                    msg.role === 'user' ? 'border-primary-foreground/20 text-primary-foreground/50' : 'border-border text-muted-foreground'
                  }`}>
                    <span>{msg.role === 'user' ? 'PATIENT' : 'SYSTEM_MD'}</span>
                    <span>•</span>
                    <span>{formatTime(msg.timestamp)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-xs text-muted-foreground font-mono mb-6"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              ANALYZING_SYMPTOMS...
            </motion.div>
          )}
          <div ref={scrollRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="border-t border-border bg-card p-4 sm:p-6" style={{ boxShadow: '0 -1px 3px rgba(0,0,0,.02)' }}>
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Describe symptoms (e.g., 'Persistent headache for 3 days, severity 6/10')..."
              disabled={loading}
              className="w-full h-12 pl-4 pr-14 bg-secondary border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-shadow disabled:opacity-50"
              style={{ boxShadow: 'var(--shadow-surface)' }}
              onFocus={(e) => (e.target.style.boxShadow = 'var(--shadow-active)')}
              onBlur={(e) => (e.target.style.boxShadow = 'var(--shadow-surface)')}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="absolute right-1.5 top-1.5 h-9 w-9 flex items-center justify-center bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity disabled:opacity-30"
            >
              <Send size={16} />
            </button>
          </div>
          <p className="text-[10px] text-center mt-3 text-muted-foreground uppercase tracking-[0.2em] font-mono">
            For informational purposes only · Not a substitute for professional medical advice · In case of emergency, dial 911
          </p>
        </div>
      </footer>
    </div>
  );
}
