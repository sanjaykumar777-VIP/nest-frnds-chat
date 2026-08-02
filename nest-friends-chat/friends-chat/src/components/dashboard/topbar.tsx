"use client";

import { useState } from "react";
import { Search, Bell, Menu, Sun, Moon } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { initials } from "@/lib/utils";
import Sidebar from "@/components/dashboard/sidebar";

export default function Topbar() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(true);

  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-border bg-background/70 px-4 py-3 backdrop-blur-xl sm:px-6">
      <button
        className="rounded-lg p-2 text-muted hover:bg-white/5 hover:text-white lg:hidden"
        onClick={() => setMobileOpen(true)}
      >
        <Menu size={20} />
      </button>

      <div className="relative hidden max-w-sm flex-1 sm:block">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          placeholder="Search messages, people, groups..."
          className="w-full rounded-xl border border-border bg-white/5 py-2 pl-10 pr-4 text-sm placeholder:text-muted focus:border-primary/50 focus:outline-none"
        />
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <button
          onClick={() => setDark((d) => !d)}
          className="rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-white"
          aria-label="Toggle theme"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="relative rounded-lg p-2 text-muted transition-colors hover:bg-white/5 hover:text-white" aria-label="Notifications">
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
        </button>
        <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-primary text-xs font-bold">
          {user?.photoURL ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.photoURL} alt={user.displayName || "avatar"} className="h-full w-full object-cover" />
          ) : (
            initials(user?.displayName || user?.email || "U")
          )}
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="relative z-50 h-full">
            <Sidebar mobile onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </header>
  );
}
