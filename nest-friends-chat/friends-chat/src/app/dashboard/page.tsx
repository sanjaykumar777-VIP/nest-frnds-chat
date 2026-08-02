"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessagesSquare, Users, CalendarDays, TrendingUp } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

const quickLinks = [
  { href: "/dashboard/chat", label: "Community Chat", icon: MessagesSquare, desc: "Jump back into the conversation" },
  { href: "/dashboard/friends", label: "Friends", icon: Users, desc: "See who's online right now" },
  { href: "/dashboard/events", label: "Events", icon: CalendarDays, desc: "What's coming up this week" },
];

export default function DashboardHome() {
  const { user } = useAuth();
  const firstName = (user?.displayName || "there").split(" ")[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="font-display text-2xl font-bold sm:text-3xl">
          Welcome back, <span className="gradient-text">{firstName}</span>
        </h1>
        <p className="mt-1 text-muted">Here's what's happening in your community today.</p>
      </motion.div>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {[
          { label: "Unread messages", value: "12", icon: MessagesSquare },
          { label: "Online friends", value: "7", icon: Users },
          { label: "Weekly XP", value: "+340", icon: TrendingUp },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-2xl p-5"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary shadow-glow">
              <s.icon size={18} />
            </div>
            <p className="font-display text-2xl font-bold">{s.value}</p>
            <p className="text-sm text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <h2 className="mb-4 mt-10 font-display text-lg font-semibold">Quick links</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {quickLinks.map((q, i) => (
          <motion.div key={q.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }}>
            <Link href={q.href} className="glass glass-hover group block rounded-2xl p-5">
              <q.icon size={20} className="mb-3 text-primary-light transition-transform group-hover:scale-110" />
              <p className="font-semibold">{q.label}</p>
              <p className="mt-1 text-sm text-muted">{q.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
