import { MessageSquarePlus, Clock, Settings, Search } from "lucide-react";
import { useState } from "react";
import { ChatSession } from "@/pages/Index";

type SidebarProps = {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
};

export default function Sidebar({ sessions, currentSessionId, onSelectSession, onNewSession }: SidebarProps) {
  const [search, setSearch] = useState("");

  const filteredSessions = sessions.filter(s => s.title.toLowerCase().includes(search.toLowerCase()));

  // Groups could be elaborated (Today vs Past), but for simplicity we just sort by newest
  const sortedSessions = [...filteredSessions].sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <aside className="hidden md:flex flex-col w-72 h-full border-r border-blue-100 dark:border-blue-900/40 bg-slate-50/50 dark:bg-slate-900/50 transition-colors shrink-0 overflow-hidden">
      <div className="p-4">
        <button 
          onClick={onNewSession}
          className="flex w-full items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white shadow-sm px-4 py-3 rounded-xl font-medium transition-all active:scale-[0.98]"
        >
          <MessageSquarePlus size={20} />
          New Consultation
        </button>
      </div>

      <div className="px-4 py-2">
        <div className="relative group">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search history..." 
            className="w-full text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg pl-9 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all dark:text-slate-200"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-4 space-y-6">
        <div>
          <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2 mb-2">Stored Consultations</h3>
          <ul className="space-y-1">
            {sortedSessions.length === 0 ? (
              <li className="px-3 py-4 text-xs text-center text-slate-400">No session history found.</li>
            ) : (
              sortedSessions.map((session) => {
                const isActive = session.id === currentSessionId;
                return (
                  <li key={session.id}>
                    <button 
                      onClick={() => onSelectSession(session.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left text-sm ${
                        isActive 
                          ? "bg-white/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 shadow-sm border border-slate-200/50 dark:border-slate-700/50" 
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 border border-transparent"
                      }`}
                    >
                      <Clock size={16} className={isActive ? "text-blue-500" : "text-slate-400"} />
                      <span className="truncate">{session.title}</span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      </div>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors text-sm">
          <Settings size={18} />
          Settings
        </button>
      </div>
    </aside>
  );
}
