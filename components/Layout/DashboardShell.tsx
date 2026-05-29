"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Network, 
  Archive, 
  Wand2, 
  Settings, 
  Menu,
  X
} from "lucide-react";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: "Tree View", icon: Network, id: "tree" },
    { name: "Historical Archives", icon: Archive, id: "archives" },
    { name: "AI Restoration", icon: Wand2, id: "ai" },
    { name: "Sharing/Settings", icon: Settings, id: "settings" },
  ];

  return (
    <div className="flex h-screen bg-[#FDFBF7] text-[#1D2125] font-sans overflow-hidden">
      {/* Desktop Sidebar (Collapsible) */}
      <motion.aside 
        initial={{ width: 260 }}
        animate={{ width: isSidebarOpen ? 260 : 72 }}
        className="hidden md:flex flex-col bg-[#F3EFE9] border-r border-[#E4DFD5] transition-all duration-300 z-20"
      >
        <div className="flex h-16 items-center justify-between px-4 border-b border-[#E4DFD5]">
          {isSidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lg font-medium tracking-wide text-[#2B3A4F]"
            >
              AetherLine
            </motion.span>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-md hover:bg-[#E4DFD5] text-[#4A5D75] transition-colors flex-shrink-0"
          >
            <Menu size={20} />
          </button>
        </div>
        
        <nav className="flex-1 py-4 flex flex-col gap-2 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                  hover:bg-[#E4DFD5] text-[#4A5D75] group relative`}
                title={!isSidebarOpen ? item.name : undefined}
              >
                <Icon size={20} className="flex-shrink-0" />
                {isSidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                )}
              </button>
            )
          })}
        </nav>
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="md:hidden h-16 border-b border-[#E4DFD5] bg-[#FDFBF7] flex items-center justify-between px-4 z-10 shrink-0">
          <span className="text-lg font-medium tracking-wide text-[#2B3A4F]">AetherLine</span>
          <button className="p-2 rounded-md hover:bg-[#E4DFD5] text-[#4A5D75]">
            <Menu size={20} />
          </button>
        </header>

        {/* Content Canvas */}
        <main className="flex-1 overflow-auto relative">
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden h-16 border-t border-[#E4DFD5] bg-[#F3EFE9] flex items-center justify-around px-2 pb-safe shrink-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className="flex flex-col items-center justify-center w-full h-full gap-1 text-[#4A5D75] hover:text-[#2B3A4F] transition-colors"
              >
                <Icon size={20} />
                <span className="text-[10px] font-medium leading-none">{item.name}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  );
}
