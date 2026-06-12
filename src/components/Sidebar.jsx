"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Info, 
  Users, 
  LayoutList, 
  Mic, 
  Menu, 
  X,
  Radio,
  UsersRound,
  UserCircle,
  Settings,
  Sparkles,
  LogOut
} from 'lucide-react';

const MENU_ITEMS = [
  { id: 'tentang', label: 'Tentang', icon: Info },
  { id: 'host', label: 'Host', icon: Users },
  { id: 'bahasan', label: 'Bahasan', icon: LayoutList },
  { id: 'episode', label: 'Episode', icon: Mic },
];

const OTHER_ITEMS = [
  { id: 'live', label: 'Live Stream', icon: Radio },
  { id: 'komunitas', label: 'Komunitas', icon: UsersRound },
  { id: 'akun', label: 'Akun', icon: UserCircle },
  { id: 'setting', label: 'Setting', icon: Settings },
  { id: 'premium', label: 'Premium', icon: Sparkles },
];

export default function Sidebar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('tentang');

  const closeMobile = () => setIsMobileOpen(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-deep-night/95 backdrop-blur-xl border-r border-white/5 pt-6 pb-8 overflow-y-auto scrollbar-hide">
      {/* Brand */}
      <div className="px-8 mb-12 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-signal-amber flex items-center justify-center">
          <Mic className="w-4 h-4 text-deep-night" />
        </div>
        <a href="#" className="font-display text-2xl font-bold tracking-widest text-tower-ivory">
          MENARA
        </a>
      </div>

      <div className="flex-1 px-4">
        {/* MENU */}
        <div className="mb-10">
          <p className="px-4 text-[10px] font-bold text-static-gray uppercase tracking-widest mb-4">MENU</p>
          <div className="space-y-1">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => { setActiveItem(item.id); closeMobile(); }}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-signal-amber text-deep-night font-bold shadow-[0_0_15px_rgba(255,42,42,0.3)]' 
                      : 'text-static-gray hover:text-tower-ivory hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* OTHER */}
        <div>
          <p className="px-4 text-[10px] font-bold text-static-gray uppercase tracking-widest mb-4">OTHER</p>
          <div className="space-y-1">
            {OTHER_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-static-gray hover:text-tower-ivory hover:bg-white/5 transition-all text-left"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                  {item.id === 'premium' && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-signal-amber shadow-[0_0_8px_#ff2a2a]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer / Logout */}
      <div className="px-4 mt-auto pt-8">
        <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-static-gray hover:text-signal-amber hover:bg-white/5 transition-all text-left">
          <LogOut className="w-5 h-5" />
          <span className="text-sm">Log out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Hamburger Button */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-deep-night/80 backdrop-blur-md z-40 px-6 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-signal-amber flex items-center justify-center">
            <Mic className="w-3 h-3 text-deep-night" />
          </div>
          <span className="font-display font-bold tracking-widest text-tower-ivory">MENARA</span>
        </div>
        <button onClick={() => setIsMobileOpen(true)} className="text-tower-ivory p-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Desktop Sidebar (Fixed) */}
      <div className="hidden md:block fixed inset-y-0 left-0 w-64 z-50">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar (Drawer) */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobile}
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="md:hidden fixed inset-y-0 left-0 w-64 z-50"
            >
              <button 
                onClick={closeMobile}
                className="absolute top-4 right-4 p-2 text-static-gray hover:text-tower-ivory"
              >
                <X className="w-6 h-6" />
              </button>
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
