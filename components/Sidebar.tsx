'use client';

import React from 'react';
import {
  LayoutGrid,
  Presentation,
  FileText,
  ClipboardList,
  Clock,
  Settings,
  Sparkles,
  ChevronRight,
  PanelLeftClose,
  PanelLeft
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  currentNav?: string;
  onNavClick?: (nav: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
  currentNav = 'Exams',
  onNavClick
}) => {
  const navItems = [
    { id: 'Home', label: 'Home', icon: LayoutGrid },
    { id: 'My Classroom', label: 'My Classroom', icon: Presentation },
    { id: 'Assignments', label: 'Assignments', icon: FileText },
    { id: 'Exams', label: 'Exams', icon: ClipboardList, active: true },
    { id: 'My Library', label: 'My Library', icon: Clock }
  ];

  return (
    <aside
      className={`hidden md:flex flex-col bg-white border-r border-slate-200 h-screen transition-all duration-300 select-none z-30 shrink-0 ${
        isCollapsed ? 'w-[72px] items-center py-5 px-2' : 'w-[260px] py-6 px-4'
      }`}
    >
      {/* Top Brand Logo */}
      <div className={`flex items-center w-full mb-6 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-2.5">
          {/* VedaAI Icon */}
          <div className="w-10 h-10 rounded-xl bg-[#1e232a] flex items-center justify-center text-white shadow-sm shrink-0">
            <span className="font-extrabold text-xl tracking-tighter">V</span>
          </div>
          {!isCollapsed && (
            <span className="text-[22px] font-bold tracking-tight text-slate-800">
              Veda<span className="text-[#ff5722]">AI</span>
            </span>
          )}
        </div>

        {!isCollapsed && (
          <button
            onClick={onToggleCollapse}
            title="Collapse Sidebar"
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <PanelLeftClose className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* AI Teacher's Toolkit Pill Button */}
      <div className="w-full mb-6">
        {isCollapsed ? (
          <button
            onClick={onToggleCollapse}
            title="AI Teacher's Toolkit"
            className="w-11 h-11 mx-auto rounded-full bg-[#1e232a] text-[#ff6b4a] border-2 border-[#ff5722]/60 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
          >
            <Sparkles className="w-5 h-5" />
          </button>
        ) : (
          <button className="w-full py-2.5 px-4 rounded-full bg-[#1e232a] text-white border border-[#ff5722]/50 hover:border-[#ff5722] flex items-center justify-center gap-2 shadow-sm text-sm font-medium transition-all group">
            <Sparkles className="w-4 h-4 text-[#ff7043] group-hover:rotate-12 transition-transform" />
            <span>AI Teacher&apos;s Toolkit</span>
          </button>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 w-full space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentNav === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavClick?.(item.id)}
              title={isCollapsed ? item.label : undefined}
              className={`w-full flex items-center rounded-xl font-medium transition-all ${
                isCollapsed
                  ? 'h-11 justify-center'
                  : 'h-11 px-3.5 gap-3.5 text-sm'
              } ${
                isActive
                  ? 'bg-slate-100 text-slate-900 font-semibold shadow-xs'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-slate-900' : 'text-slate-400'}`} />
              {!isCollapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="w-full pt-4 border-t border-slate-100 space-y-3">
        {/* Settings */}
        <button
          title={isCollapsed ? 'Settings' : undefined}
          className={`w-full flex items-center rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors ${
            isCollapsed ? 'h-10 justify-center' : 'h-10 px-3.5 gap-3.5 text-sm'
          }`}
        >
          <Settings className="w-5 h-5 text-slate-400" />
          {!isCollapsed && <span>Settings</span>}
        </button>

        {/* School Info Badge */}
        {isCollapsed ? (
          <div
            title="Delhi Public School, Bokaro Steel City"
            className="w-10 h-10 mx-auto rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-800 font-bold text-xs shadow-xs"
          >
            DPS
          </div>
        ) : (
          <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 font-bold text-xs shrink-0">
              DPS
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 truncate">Delhi Public School</p>
              <p className="text-[11px] text-slate-500 truncate">Bokaro Steel City</p>
            </div>
          </div>
        )}

        {/* Expand button when collapsed (matching UI screenshot >>) */}
        {isCollapsed && (
          <button
            onClick={onToggleCollapse}
            title="Expand Sidebar"
            className="w-8 h-8 mx-auto mt-2 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </aside>
  );
};
