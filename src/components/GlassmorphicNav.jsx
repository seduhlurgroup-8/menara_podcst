"use client";

import { Home, Compass, Heart, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function GlassmorphicNav() {
  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: "Home", href: "/home" },
    { icon: Compass, label: "Discover", href: "/discover" },
    { icon: Heart, label: "Favorites", href: "/favorites" },
    { icon: User, label: "Profile", href: "/profile" },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="glass px-6 py-3 rounded-full flex items-center gap-8 shadow-2xl">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link key={item.label} href={item.href} className="relative group">
              <div className="flex flex-col items-center justify-center">
                <Icon 
                  strokeWidth={isActive ? 2.5 : 1.5} 
                  className={`w-6 h-6 transition-all duration-300 ${
                    isActive ? "text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" : "text-brand-gray group-hover:text-white"
                  }`} 
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
