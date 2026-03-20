import { Send, Mic, Paperclip } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

type InputBoxProps = {
  onSend: (text: string) => void;
  loading: boolean;
};

export default function InputBox({ onSend, loading }: InputBoxProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [input]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend(input);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md border-t border-blue-100 dark:border-blue-900/40 w-full shrink-0 relative z-10 transition-colors">
      <div className="max-w-4xl mx-auto flex flex-col gap-2">
        <div className="flex items-end gap-2 relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all p-2">
          
          <button className="p-2.5 text-slate-400 hover:text-blue-500 transition-colors shrink-0 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
            <Paperclip size={20} />
          </button>
          
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your symptoms or questions..."
            disabled={loading}
            rows={1}
            className="flex-1 max-h-[120px] bg-transparent border-0 resize-none py-3 px-2 text-[15px] focus:ring-0 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 disabled:opacity-50"
            style={{ minHeight: "44px" }}
          />
          
          <div className="flex items-center gap-1 shrink-0 pb-1 pr-1">
            {input.trim() ? (
              <motion.button
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSend}
                disabled={loading}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Send size={18} className="translate-x-0.5" />
              </motion.button>
            ) : (
              <motion.button
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileTap={{ scale: 0.9 }}
                disabled={loading}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors disabled:opacity-50"
              >
                <Mic size={20} />
              </motion.button>
            )}
          </div>

        </div>
        
        <div className="text-center mt-1">
          <p className="text-[11px] text-slate-500 dark:text-slate-500 font-medium">
            This chatbot is for informational purposes only. Do not use for medical emergencies.
          </p>
        </div>
      </div>
    </div>
  );
}
