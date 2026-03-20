import { Moon, Sun, ShieldPlus } from "lucide-react";
import { useTheme } from "../ThemeProvider";

export default function Header() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="h-16 w-full border-b border-blue-100 dark:border-blue-900/40 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl flex items-center justify-between px-6 shrink-0 z-50 sticky top-0 shadow-sm transition-colors duration-300">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 shadow-md shadow-blue-600/20 text-white">
          <ShieldPlus size={22} strokeWidth={2.5} />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">MedBot</h1>
          <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">AI Health Assistant</span>
        </div>
      </div>
      
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="p-2.5 rounded-full bg-slate-100/80 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
        aria-label="Toggle dark mode"
      >
        {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  );
}
