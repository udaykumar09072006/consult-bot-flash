import ReactMarkdown from "react-markdown";
import { ShieldPlus, User } from "lucide-react";
import { motion } from "framer-motion";

export type MessageType = {
  role: "user" | "ai";
  content: string;
  timestamp: Date;
};

const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const bubbleSpring = {
  hidden: { opacity: 0, scale: 0.95, y: 15 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", bounce: 0.3 } }
};

export default function Message({ message }: { message: MessageType }) {
  const isAi = message.role === "ai";

  return (
    <motion.div
      variants={bubbleSpring}
      initial="hidden"
      animate="show"
      className={`flex w-full mb-6 ${isAi ? "justify-start" : "justify-end"}`}
    >
      {isAi && (
        <div className="mr-3 mt-1 shrink-0">
          <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 border border-blue-200 dark:border-blue-800/50 shadow-sm">
            <ShieldPlus size={16} strokeWidth={2.5} />
          </div>
        </div>
      )}

      <div
        className={`relative max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-4 text-[15px] leading-relaxed shadow-sm ${
          isAi
            ? "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-tl-sm text-slate-800 dark:text-slate-200"
            : "bg-blue-600 text-white rounded-tr-sm shadow-blue-600/20"
        }`}
      >
        {isAi ? (
          <div className="prose prose-sm prose-slate dark:prose-invert max-w-none 
            [&>h2]:text-xs [&>h2]:uppercase [&>h2]:tracking-wider [&>h2]:font-bold [&>h2]:text-blue-600 dark:[&>h2]:text-blue-400 [&>h2]:mt-5 [&>h2]:mb-2 [&>h2:first-child]:mt-0 
            [&>p]:text-slate-700 dark:[&>p]:text-slate-300 [&>ul]:text-slate-700 dark:[&>ul]:text-slate-300 
            [&_strong]:font-semibold [&>li]:text-slate-700 dark:[&>li]:text-slate-300">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        ) : (
          <div className="whitespace-pre-wrap">{message.content}</div>
        )}

        <div
          className={`mt-2 flex items-center justify-end text-[10px] uppercase font-medium tracking-wider ${
            isAi ? "text-slate-400" : "text-blue-200"
          }`}
        >
          {formatTime(message.timestamp)}
        </div>
      </div>

      {!isAi && (
        <div className="ml-3 mt-1 shrink-0">
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-500 shadow-sm">
            <User size={16} />
          </div>
        </div>
      )}
    </motion.div>
  );
}
