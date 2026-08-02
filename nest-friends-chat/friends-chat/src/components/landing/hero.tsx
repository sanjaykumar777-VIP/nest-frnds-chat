"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pb-24 pt-24 text-center md:pt-36">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-md"
      >
        <Sparkles size={14} className="text-accent" />
        Private &amp; invite-only, built for real friends
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
      >
        Connect. Chat.
        <br />
        <span className="gradient-text">Grow Together.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-6 max-w-xl text-lg text-muted"
      >
        A premium private community for friends to chat, share ideas, memories,
        projects and have fun together.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-10 flex flex-col gap-4 sm:flex-row"
      >
        <Link href="/signup" className="btn-primary">
          Join Community <ArrowRight size={18} />
        </Link>
        <Link href="/login" className="btn-ghost">
          Login
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="glass mt-20 w-full max-w-3xl rounded-3xl p-3"
      >
        <div className="flex items-center gap-2 border-b border-border px-3 pb-3">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
          <span className="h-3 w-3 rounded-full bg-green-400/70" />
          <span className="ml-3 text-xs text-muted"># community-chat</span>
        </div>
        <div className="space-y-4 p-5 text-left">
          {[
            { name: "Mia", text: "just pushed the new landing page 👀🔥", color: "from-primary to-secondary" },
            { name: "Kabir", text: "looks incredible, that hero section 😍", color: "from-secondary to-accent" },
            { name: "Ava", text: "movie night this friday? 🎬", color: "from-accent to-primary" },
          ].map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + i * 0.15 }}
              className="flex items-start gap-3"
            >
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${m.color} text-xs font-bold`}>
                {m.name[0]}
              </div>
              <div>
                <p className="text-sm font-semibold">{m.name}</p>
                <p className="text-sm text-muted">{m.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
