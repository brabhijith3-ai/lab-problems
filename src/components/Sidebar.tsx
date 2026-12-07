import React from "react";
import { 
  LayoutDashboard, 
  Terminal, 
  Cpu, 
  Layers, 
  BookOpen, 
  GraduationCap, 
  BarChart3, 
  FileText, 
  Info,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function Sidebar({ currentTab, setCurrentTab, isOpen, setIsOpen }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "programs", label: "Visual Lab", icon: Terminal },
    { id: "practice", label: "Dry Run Sandbox", icon: Cpu },
    { id: "comparison", label: "Compare Algos", icon: Layers },
    { id: "flashcards", label: "Flashcards", icon: BookOpen },
    { id: "viva", label: "Viva Coach", icon: GraduationCap },
    { id: "progress", label: "My Progress", icon: BarChart3 },
    { id: "notes", label: "Interactive Notes", icon: FileText }
  ];

  return (
    <aside 
      className={`relative h-screen bg-zinc-900/50 border-r border-white/5 transition-all duration-300 flex flex-col z-30 ${
        isOpen ? "w-64" : "w-16"
      }`}
    >
      {/* Brand Header */}
      <div className="p-6 flex items-center gap-3 shrink-0">
        <div className="w-8 h-8 bg-zinc-100 rounded-lg flex items-center justify-center shrink-0">
          <div className="w-4 h-4 bg-zinc-900 rotate-45"></div>
        </div>
        {isOpen && (
          <h1 className="text-lg font-semibold tracking-tight uppercase text-zinc-100">
            ADA Lab
          </h1>
        )}
      </div>

      {isOpen && (
        <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-4 ml-6 shrink-0">
          Learning Console
        </div>
      )}

      {/* Navigation List */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-none">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors group relative ${
                isActive 
                  ? "bg-zinc-800 text-white" 
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {isOpen && <span className="truncate">{item.label}</span>}
              {!isOpen && (
                <div className="absolute left-16 bg-zinc-900 text-zinc-100 px-2.5 py-1.5 rounded-md text-xs font-semibold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-white/5 whitespace-nowrap shadow-xl z-50">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Info and Student Profile */}
      <div className="p-4 mt-auto border-t border-white/5 bg-zinc-900/30 flex flex-col gap-3 shrink-0">
        <button
          onClick={() => setCurrentTab("about")}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            currentTab === "about" 
              ? "bg-zinc-850 text-white" 
              : "text-zinc-400 hover:text-white hover:bg-zinc-800/30"
          }`}
        >
          <Info className="w-4 h-4 shrink-0" />
          {isOpen && <span className="truncate">About</span>}
        </button>

        <div className="flex items-center gap-3 py-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-zinc-500 to-zinc-800 border border-white/10 shrink-0"></div>
          {isOpen && (
            <div className="min-w-0">
              <div className="text-xs font-semibold text-zinc-200 truncate">Student Alpha</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-tighter truncate">Engineering L3</div>
            </div>
          )}
        </div>

        {isOpen && (
          <div className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 px-2 py-1.5 rounded-lg font-bold text-center uppercase tracking-wider">
            FREE ACADEMIC LICENSE
          </div>
        )}
      </div>

      {/* Sidebar Toggle Handle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors cursor-pointer z-40 shadow-md"
      >
        {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>
    </aside>
  );
}
