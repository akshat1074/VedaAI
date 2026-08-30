'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ClipboardList,
  HelpCircle,
  Bell,
  Sparkles,
  ChevronDown,
  Menu,
  X,
  LayoutGrid,
  Presentation,
  FileText,
  Clock,
  Settings
} from 'lucide-react';

interface HeaderProps {
  onBack?: () => void;
  showBack?: boolean;
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onBack,
  showBack = false,
  title = 'Exams'
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Top Bar (Floating rounded card matching UI screenshots) */}
      <div className="md:hidden w-full px-3.5 pt-3 pb-1 shrink-0 select-none z-30">
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs px-3.5 py-2.5 flex items-center justify-between">
          {/* Left: Back button + Brand logo + VedaAI text */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onBack}
              className="p-1 -ml-1 text-slate-700 hover:text-slate-900 transition-colors"
              title="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-lg bg-[#1e232a] flex items-center justify-center text-white font-extrabold text-xs shadow-2xs">
                V
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900">
                VedaAI
              </span>
            </div>
          </div>

          {/* Right: Bell + Avatar + Hamburger */}
          <div className="flex items-center gap-2">
            {/* Bell with orange dot */}
            <button
              title="Notifications"
              className="relative w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-700"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff5722] rounded-full ring-1.5 ring-white" />
            </button>

            {/* Profile Avatar */}
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-orange-400 to-amber-500 flex items-center justify-center text-white text-[10px] font-bold ring-1.5 ring-slate-100 shadow-2xs">
              MR
            </div>

            {/* Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-1 text-slate-700 hover:text-slate-900 transition-colors"
              title="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Header Bar (Standard desktop header) */}
      <header className="hidden md:flex w-full h-14 lg:h-16 bg-white border-b border-slate-200 px-6 items-center justify-between shrink-0 select-none z-20">
        {/* Left: Back button & Breadcrumb / Title */}
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={onBack}
              className="p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              title="Go back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          <div className="flex items-center gap-2 text-slate-800 font-semibold text-base">
            <ClipboardList className="w-5 h-5 text-slate-500" />
            <span>{title}</span>
          </div>
        </div>

        {/* Right: Help, Bell, AI Star, User Profile */}
        <div className="flex items-center gap-3.5">
          <button
            title="Help & Support"
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          <button
            title="Notifications"
            className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ff5722] rounded-full ring-2 ring-white" />
          </button>

          <button
            title="AI Assistant"
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
          >
            <Sparkles className="w-5 h-5 text-[#ff6b4a]" />
          </button>

          <div className="h-5 w-px bg-slate-200" />

          <div className="flex items-center gap-2.5 cursor-pointer p-1 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-400 to-amber-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-white shadow-2xs">
              MR
            </div>
            <span className="text-sm font-semibold text-slate-800">
              Madhur Rastogi
            </span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
          />

          {/* Drawer Panel */}
          <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col p-5 z-10 animate-in slide-in-from-left duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#1e232a] flex items-center justify-center text-white font-extrabold text-sm">
                  V
                </div>
                <span className="text-lg font-bold text-slate-900">
                  Veda<span className="text-[#ff5722]">AI</span>
                </span>
              </div>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* AI Teacher's Toolkit */}
            <div className="mb-4">
              <button className="w-full py-2.5 px-3.5 rounded-full bg-[#1e232a] text-white border border-[#ff5722]/50 flex items-center justify-center gap-2 shadow-xs text-xs font-medium">
                <Sparkles className="w-4 h-4 text-[#ff7043]" />
                <span>AI Teacher&apos;s Toolkit</span>
              </button>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 space-y-1">
              {[
                { label: 'Home', icon: LayoutGrid, active: false },
                { label: 'My Classroom', icon: Presentation, active: false },
                { label: 'Assignments', icon: FileText, active: false },
                { label: 'Exams', icon: ClipboardList, active: true },
                { label: 'My Library', icon: Clock, active: false }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      item.active
                        ? 'bg-slate-100 text-slate-900 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${item.active ? 'text-slate-900' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Bottom: Settings & School */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl">
                <Settings className="w-4 h-4 text-slate-400" />
                <span>Settings</span>
              </button>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-[10px] flex items-center justify-center shrink-0">
                  DPS
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">Delhi Public School</p>
                  <p className="text-[10px] text-slate-500 truncate">Bokaro Steel City</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
