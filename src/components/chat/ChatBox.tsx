import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Message, { MessageType } from "./Message";
import { ShieldPlus } from "lucide-react";

type ChatBoxProps = {
  messages: MessageType[];
  loading: boolean;
};

export default function ChatBox({ messages, loading }: ChatBoxProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex-1 w-full overflow-y-auto px-4 md:px-8 py-6 scroll-smooth bg-slate-50/30 dark:bg-slate-950/30">
      <div className="max-w-3xl mx-auto w-full">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <Message key={i} message={msg} />
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex w-full justify-start mb-6"
          >
            <div className="mr-3 mt-1 shrink-0">
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 shadow-sm border border-blue-200 dark:border-blue-800/50">
                <ShieldPlus size={16} strokeWidth={2.5} />
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl rounded-tl-sm px-5 py-5 shadow-sm flex items-center h-[52px]">
              <div className="flex space-x-1.5">
                <motion.div 
                  animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }} 
                  transition={{ duration: 0.8, repeat: Infinity, delay: 0 }} 
                  className="w-2 h-2 bg-blue-500 rounded-full" 
                />
                <motion.div 
                  animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }} 
                  transition={{ duration: 0.8, repeat: Infinity, delay: 0.15 }} 
                  className="w-2 h-2 bg-blue-500 rounded-full" 
                />
                <motion.div 
                  animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }} 
                  transition={{ duration: 0.8, repeat: Infinity, delay: 0.3 }} 
                  className="w-2 h-2 bg-blue-500 rounded-full" 
                />
              </div>
            </div>
          </motion.div>
        )}
        <div ref={scrollRef} className="h-2" />
      </div>
    </div>
  );
}
