import { ShieldPlus, Thermometer, Brain, Stethoscope, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Landing({ onSuggestionClick }: { onSuggestionClick: (text: string) => void }) {
  const suggestions = [
    { text: "I have a high fever and chills", icon: <Thermometer size={18} className="text-orange-500" /> },
    { text: "I've been having severe headaches", icon: <Brain size={18} className="text-purple-500" /> },
    { text: "What to do for a mild cold?", icon: <Stethoscope size={18} className="text-teal-500" /> },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-3xl mx-auto h-full overflow-y-auto">
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col items-center text-center w-full">
        <motion.div variants={item} className="mb-6 relative">
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl shadow-xl flex items-center justify-center text-white relative z-10 mx-auto">
            <ShieldPlus size={40} strokeWidth={2} />
          </div>
        </motion.div>
        
        <motion.h2 variants={item} className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
          How can I help you <span className="text-blue-600">today?</span>
        </motion.h2>
        
        <motion.p variants={item} className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl leading-relaxed">
          I'm MedBot, your intelligent health assistant. Describe your symptoms naturally, and I'll provide guidance and structure your clinical information.
        </motion.p>
        
        <motion.div variants={item} className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {suggestions.map((suggestion, idx) => (
            <button 
              key={idx}
              onClick={() => onSuggestionClick(suggestion.text)}
              className="group flex flex-col items-start p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-lg hover:shadow-blue-500/10 transition-all text-left relative overflow-hidden active:scale-[0.98]"
            >
              <div className="mb-3 p-2 bg-slate-50 dark:bg-slate-800 rounded-lg group-hover:scale-110 transition-transform">
                {suggestion.icon}
              </div>
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {suggestion.text}
              </span>
              <ArrowRight size={14} className="absolute bottom-5 right-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-blue-500" />
            </button>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
