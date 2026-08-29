'use client';

import React from 'react';
import {
  ArrowLeft,
  ClipboardList,
  HelpCircle,
  Bell,
  Sparkles,
  ChevronDown,
  Menu
} from 'lucide-react';

interface HeaderProps {
  onBack?: () => void;
  showBack?: boolean;
  onMobileMenuToggle?: () => void;
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onBack,
  showBack = true,
  onMobileMenuToggle,
  title = 'Exams'
}) => {
  return (
    <header className="w-full h-16 bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between shrink-0 select-none z-20">
      {/* Left section: Back button & Breadcrumb / Title */}
      <div className="flex items-center gap-3">
        {onMobileMenuToggle && (
          <button
            onClick={onMobileMenuToggle}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        {showBack && (
          <button
            onClick={onBack}
            className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            title="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center gap-2 text-slate-800 font-semibold text-base md:text-lg">
          <ClipboardList className="w-5 h-5 text-slate-500" />
          <span>{title}</span>
        </div>
      </div>

      {/* Right section: Icons & Profile */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Help Circle */}
        <button
          title="Help & Support"
          className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
        >
          <HelpCircle className="w-5 h-5" />
        </button>

        {/* Notifications with orange dot */}
        <button
          title="Notifications"
          className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff5722] rounded-full ring-2 ring-white" />
        </button>

        {/* AI Sparkle */}
        <button
          title="AI Assistant"
          className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"
        >
          <Sparkles className="w-5 h-5 text-[#ff6b4a]" />
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-slate-200 hidden sm:block" />

        {/* User Profile */}
        <div className="flex items-center gap-2.5 cursor-pointer p-1.5 rounded-xl hover:bg-slate-50 transition-colors">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-400 to-amber-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-white shadow-xs">
            MR
          </div>
          <span className="hidden sm:inline-block text-sm font-semibold text-slate-800">
            Madhur Rastogi
          </span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </header>
  );
};
