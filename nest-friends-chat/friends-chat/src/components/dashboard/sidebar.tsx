"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  LayoutDashboard,
  MessagesSquare,
  Mail,
  Users,
  UsersRound,
  CalendarDays,
  Images,
  Bell,
  UserCircle,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/chat", label: "Community Chat", icon: MessagesSquare },
  { href: "/dashboard/messages", label: "Private Messages", icon: Mail },
  { href: "/dashboard/friends", label: "Friends", icon: Users },
  { href: "/dashboard/groups", label: "Groups", icon: UsersRound },
  { href: "/dashboard/events", label: "Events", icon: CalendarDays },
  { href: "/dashboard/media", label: "Media Gallery", icon: Images },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/profile", label: "Profile", icon: UserCircle },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ mobile, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out");
      router.push("/login");
    } catch {
      toast.error("Couldn't log out");
    }
  };

  return (
    <aside
      className={cn(
        "flex h-full w-64 shrink-0 flex-col border-r border-border bg-card/60 backdrop-blur-xl",
        mobile && "w-full border-none"
      )}
    >
      <div className="flex items-center gap-2 px-6 py-6 font-display text-lg font-bold">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
          <MessagesSquare size={18} />
        </span>
        Nest
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition-all duration-200 hover:bg-white/5 hover:text-white",
                active && "bg-gradient-primary text-white shadow-glow"
              )}
            >
              <l.icon size={18} />
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition-all duration-200 hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
