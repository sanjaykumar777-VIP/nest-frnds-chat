"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "2.4K+", label: "Messages sent daily" },
  { value: "180+", label: "Active members" },
  { value: "35", label: "Groups & projects" },
  { value: "99.9%", label: "Uptime" },
];

export default function Stats() {
  return (
    <section id="stats" className="mx-auto max-w-6xl px-6 py-16">
      <div className="glass gradient-border grid grid-cols-2 gap-8 rounded-3xl p-10 sm:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-center"
          >
            <p className="font-display text-3xl font-bold gradient-text sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
