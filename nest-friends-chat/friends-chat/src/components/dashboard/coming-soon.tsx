"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

export default function ComingSoon({
  icon: Icon,
  title,
  description,
  bullets,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-10 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary shadow-glow">
          <Icon size={24} />
        </div>
        <h1 className="font-display text-2xl font-bold">{title}</h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">{description}</p>
        <div className="mx-auto mt-8 grid max-w-sm gap-2 text-left text-sm text-muted">
          {bullets.map((b) => (
            <div key={b} className="flex items-center gap-2 rounded-lg border border-border bg-white/5 px-3 py-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {b}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
